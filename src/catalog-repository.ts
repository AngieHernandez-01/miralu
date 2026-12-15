const STORAGE_KEY = "miralu.catalog.v1";

export type CatalogLicense =
  | "CC0"
  | "CC BY 4.0"
  | "CC BY-SA 4.0"
  | "Uso familiar privado";

export type CoverTheme = "nature" | "shapes" | "sky" | "story";

export interface CatalogItem {
  id: string;
  title: string;
  activityPrompt: string;
  videoUrl?: string;
  creator?: string;
  license?: CatalogLicense | string;
  sourceUrl?: string;
  origin?: "curated" | "adult-url";
  coverTheme?: CoverTheme;
  durationLabel?: string;
}

export interface AddVideoInput {
  title: string;
  videoUrl: string;
  creator: string;
  license: CatalogLicense;
  rightsConfirmed: boolean;
  activityPrompt: string;
  coverTheme?: CoverTheme;
}

export interface CatalogRepository {
  listCustomItems(): readonly CatalogItem[];
  addItem(input: AddVideoInput): CatalogItem;
}

export type CatalogStorage = Pick<Storage, "getItem" | "setItem">;

export class CatalogValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CatalogValidationError";
  }
}

export const ALLOWED_LICENSES: readonly CatalogLicense[] = [
  "CC0",
  "CC BY 4.0",
  "CC BY-SA 4.0",
  "Uso familiar privado",
];

const BLOCKED_EMBED_HOSTS = [
  "youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "vimeo.com",
  "tiktok.com",
  "instagram.com",
  "facebook.com",
  "fb.watch",
  "dailymotion.com",
];

const DIRECT_VIDEO_EXTENSION = /\.(mp4|webm|ogg|ogv|mov)$/i;

function hasControlChars(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

function normalizeText(value: string, label: string, maxLength: number): string {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new CatalogValidationError(`${label} es obligatorio.`);
  }
  if (trimmed.length > maxLength) {
    throw new CatalogValidationError(`${label} debe tener máximo ${maxLength} caracteres.`);
  }
  if (hasControlChars(trimmed)) {
    throw new CatalogValidationError(`${label} contiene caracteres no permitidos.`);
  }
  return trimmed;
}

export function validateVideoUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new CatalogValidationError("Ingresa una URL de video directa (HTTPS).");
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new CatalogValidationError("La URL no tiene un formato válido.");
  }

  if (parsed.protocol !== "https:") {
    throw new CatalogValidationError(
      "Por seguridad, solo se permiten URLs con protocolo HTTPS.",
    );
  }

  const hostname = parsed.hostname.toLowerCase();
  const isBlockedEmbed = BLOCKED_EMBED_HOSTS.some(
    (blocked) => hostname === blocked || hostname.endsWith(`.${blocked}`),
  );
  if (isBlockedEmbed) {
    throw new CatalogValidationError(
      "No se admiten enlaces de YouTube ni plataformas externas con recomendaciones. Usa un enlace directo (.mp4 o .webm) con licencia abierta, por ejemplo desde Wikimedia Commons.",
    );
  }

  if (!DIRECT_VIDEO_EXTENSION.test(parsed.pathname)) {
    throw new CatalogValidationError(
      "La URL debe apuntar directamente a un archivo de video compatible (.mp4, .webm u .ogg).",
    );
  }

  return parsed.toString();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidLicense(value: unknown): value is CatalogLicense {
  return typeof value === "string" && (ALLOWED_LICENSES as readonly string[]).includes(value);
}

function isValidTheme(value: unknown): value is CoverTheme {
  return value === "nature" || value === "shapes" || value === "sky" || value === "story";
}

function decode(raw: string | null): CatalogItem[] {
  if (raw === null) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.items)) {
      return [];
    }
    const items: CatalogItem[] = [];
    for (const entry of parsed.items) {
      if (
        !isRecord(entry) ||
        typeof entry.id !== "string" ||
        typeof entry.title !== "string" ||
        typeof entry.activityPrompt !== "string" ||
        typeof entry.videoUrl !== "string" ||
        typeof entry.creator !== "string" ||
        !isValidLicense(entry.license)
      ) {
        continue;
      }
      items.push({
        id: entry.id,
        title: entry.title,
        activityPrompt: entry.activityPrompt,
        videoUrl: entry.videoUrl,
        creator: entry.creator,
        license: entry.license,
        sourceUrl: typeof entry.sourceUrl === "string" ? entry.sourceUrl : entry.videoUrl,
        origin: "adult-url",
        coverTheme: isValidTheme(entry.coverTheme) ? entry.coverTheme : "story",
      });
    }
    return items;
  } catch {
    return [];
  }
}

function createValidatedItem(input: AddVideoInput, existingIds: Set<string>): CatalogItem {
  const title = normalizeText(input.title, "El título del video", 80);
  const videoUrl = validateVideoUrl(input.videoUrl);
  const creator = normalizeText(input.creator, "El creador o fuente", 80);
  if (!isValidLicense(input.license)) {
    throw new CatalogValidationError("Selecciona una licencia válida para este video.");
  }
  if (!input.rightsConfirmed) {
    throw new CatalogValidationError(
      "Debes confirmar que revisaste la fuente y la licencia antes de agregar el video.",
    );
  }
  const activityPrompt = normalizeText(
    input.activityPrompt,
    "La actividad sin pantalla",
    160,
  );
  const coverTheme: CoverTheme = isValidTheme(input.coverTheme) ? input.coverTheme : "story";

  let id = `adult-video-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  while (existingIds.has(id)) {
    id = `adult-video-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  return {
    id,
    title,
    activityPrompt,
    videoUrl,
    creator,
    license: input.license,
    sourceUrl: videoUrl,
    origin: "adult-url",
    coverTheme,
  };
}

export function createLocalCatalogRepository(storage: CatalogStorage): CatalogRepository {
  const read = () => decode(storage.getItem(STORAGE_KEY));
  const write = (items: CatalogItem[]) =>
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, items }));

  return {
    listCustomItems() {
      return read();
    },
    addItem(input) {
      const current = read();
      const item = createValidatedItem(input, new Set(current.map((entry) => entry.id)));
      write([...current, item]);
      return item;
    },
  };
}

export function createMemoryCatalogRepository(
  initialItems: readonly CatalogItem[] = [],
): CatalogRepository {
  let items = [...initialItems];
  return {
    listCustomItems: () => [...items],
    addItem(input) {
      const item = createValidatedItem(input, new Set(items.map((entry) => entry.id)));
      items = [...items, item];
      return item;
    },
  };
}
