const STORAGE_KEY = "miralu.catalog.v1";

export type CatalogLicense =
  | "CC0"
  | "CC BY 4.0"
  | "CC BY-SA 4.0"
  | "Uso familiar privado"
  | "Enlace de YouTube";

export type CoverTheme = "nature" | "shapes" | "sky" | "story";
export type VideoSourceKind = "direct" | "youtube";
export type VideoCategory =
  | "naturaleza"
  | "formas-colores"
  | "calma"
  | "cuentos"
  | "familia";

export interface VideoCategoryOption {
  id: VideoCategory;
  label: string;
}

export const VIDEO_CATEGORIES: readonly VideoCategoryOption[] = [
  { id: "naturaleza", label: "Naturaleza" },
  { id: "formas-colores", label: "Formas y colores" },
  { id: "calma", label: "Calma y respiración" },
  { id: "cuentos", label: "Cuentos y series" },
  { id: "familia", label: "De la familia" },
];

export interface CatalogItem {
  id: string;
  title: string;
  activityPrompt: string;
  videoUrl?: string;
  externalUrl?: string;
  sourceKind?: VideoSourceKind;
  youtubeId?: string;
  creator?: string;
  license?: CatalogLicense | string;
  sourceUrl?: string;
  origin?: "curated" | "adult-url";
  coverTheme?: CoverTheme;
  coverImageUrl?: string;
  durationLabel?: string;
  category?: VideoCategory;
  seriesTitle?: string;
  episodeNumber?: number;
  parentGuide?: readonly string[];
}

export interface AddVideoInput {
  videoUrl: string;
  title?: string;
  activityPrompt?: string;
  creator?: string;
  license?: CatalogLicense;
  coverTheme?: CoverTheme;
  category?: VideoCategory;
  seriesTitle?: string;
  episodeNumber?: number;
  parentGuide?: readonly string[];
}

export interface ParsedVideoUrl {
  sourceKind: VideoSourceKind;
  videoUrl: string;
  externalUrl: string;
  youtubeId?: string;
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

export const DEFAULT_ACTIVITY_PROMPT =
  "Dibuja o cuenta a un adulto lo que más te gustó del video.";

const DIRECT_VIDEO_EXTENSION = /\.(mp4|webm|ogg|ogv|mov)$/i;
const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

function hasControlChars(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

function extractYouTubeId(parsed: URL): string | null {
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  if (host === "youtu.be") {
    const candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    if (parsed.pathname === "/watch") {
      const candidate = parsed.searchParams.get("v") ?? "";
      return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
    }
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (
      segments.length >= 2 &&
      (segments[0] === "embed" || segments[0] === "shorts" || segments[0] === "live")
    ) {
      return YOUTUBE_ID_PATTERN.test(segments[1]) ? segments[1] : null;
    }
  }
  return null;
}

export function parseVideoUrl(rawUrl: string): ParsedVideoUrl {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new CatalogValidationError("Pega un enlace de YouTube o de video (.mp4 / .webm).");
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new CatalogValidationError("Ese enlace no parece una URL válida.");
  }

  if (parsed.protocol !== "https:") {
    throw new CatalogValidationError(
      "Por seguridad, el enlace debe comenzar con HTTPS.",
    );
  }

  const youtubeId = extractYouTubeId(parsed);
  if (youtubeId) {
    return {
      sourceKind: "youtube",
      youtubeId,
      videoUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1`,
      externalUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
    };
  }

  if (DIRECT_VIDEO_EXTENSION.test(parsed.pathname)) {
    const normalized = parsed.toString();
    return {
      sourceKind: "direct",
      videoUrl: normalized,
      externalUrl: normalized,
    };
  }

  throw new CatalogValidationError(
    "Usa un enlace de YouTube o una URL directa de video (.mp4, .webm u .ogg).",
  );
}

function normalizeOptionalText(
  value: string | undefined,
  fallback: string,
  label: string,
  maxLength: number,
): string {
  const trimmed = (value ?? "").trim();
  if (trimmed.length === 0) return fallback;
  if (trimmed.length > maxLength) {
    throw new CatalogValidationError(`${label} debe tener máximo ${maxLength} caracteres.`);
  }
  if (hasControlChars(trimmed)) {
    throw new CatalogValidationError(`${label} contiene caracteres no permitidos.`);
  }
  return trimmed;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidTheme(value: unknown): value is CoverTheme {
  return value === "nature" || value === "shapes" || value === "sky" || value === "story";
}

export function isValidCategory(value: unknown): value is VideoCategory {
  return (
    value === "naturaleza" ||
    value === "formas-colores" ||
    value === "calma" ||
    value === "cuentos" ||
    value === "familia"
  );
}

export function getCategoryLabel(category?: VideoCategory): string {
  return VIDEO_CATEGORIES.find((c) => c.id === category)?.label ?? "General";
}

function normalizeEpisodeNumber(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  const rounded = Math.trunc(value);
  return rounded >= 1 && rounded <= 99 ? rounded : undefined;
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
        typeof entry.videoUrl !== "string"
      ) {
        continue;
      }
      const item: CatalogItem = {
        id: entry.id,
        title: entry.title,
        activityPrompt: entry.activityPrompt,
        videoUrl: entry.videoUrl,
        externalUrl: typeof entry.externalUrl === "string" ? entry.externalUrl : entry.videoUrl,
        sourceKind: entry.sourceKind === "youtube" ? "youtube" : "direct",
        youtubeId: typeof entry.youtubeId === "string" ? entry.youtubeId : undefined,
        creator: typeof entry.creator === "string" ? entry.creator : "Agregado por la familia",
        license: typeof entry.license === "string" ? entry.license : "Uso familiar privado",
        sourceUrl: typeof entry.sourceUrl === "string" ? entry.sourceUrl : entry.videoUrl,
        origin: "adult-url",
        coverTheme: isValidTheme(entry.coverTheme) ? entry.coverTheme : "story",
        category: isValidCategory(entry.category) ? entry.category : "familia",
      };
      if (typeof entry.seriesTitle === "string" && entry.seriesTitle.trim().length > 0) {
        item.seriesTitle = entry.seriesTitle.trim();
      }
      const ep = normalizeEpisodeNumber(entry.episodeNumber);
      if (ep !== undefined) item.episodeNumber = ep;
      items.push(item);
    }
    return items;
  } catch {
    return [];
  }
}

function createValidatedItem(input: AddVideoInput, existingIds: Set<string>): CatalogItem {
  const parsed = parseVideoUrl(input.videoUrl);
  const fallbackTitle = parsed.sourceKind === "youtube" ? "Video de YouTube" : "Video agregado";
  const title = normalizeOptionalText(input.title, fallbackTitle, "El título", 80);
  const activityPrompt = normalizeOptionalText(
    input.activityPrompt,
    DEFAULT_ACTIVITY_PROMPT,
    "La actividad sin pantalla",
    160,
  );
  const fallbackCreator = parsed.sourceKind === "youtube" ? "YouTube" : "Enlace agregado";
  const creator = normalizeOptionalText(input.creator, fallbackCreator, "La fuente", 80);
  const license =
    input.license ?? (parsed.sourceKind === "youtube" ? "Enlace de YouTube" : "Uso familiar privado");
  const coverTheme: CoverTheme = isValidTheme(input.coverTheme)
    ? input.coverTheme
    : parsed.sourceKind === "youtube"
      ? "story"
      : "nature";
  const category: VideoCategory = isValidCategory(input.category) ? input.category : "familia";
  const seriesRaw = (input.seriesTitle ?? "").trim();
  const seriesTitle =
    seriesRaw.length > 0
      ? normalizeOptionalText(seriesRaw, "", "El nombre de la serie", 60)
      : undefined;
  const episodeNumber = seriesTitle ? normalizeEpisodeNumber(input.episodeNumber) : undefined;

  let id = `adult-video-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  while (existingIds.has(id)) {
    id = `adult-video-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  const item: CatalogItem = {
    id,
    title,
    activityPrompt,
    videoUrl: parsed.videoUrl,
    externalUrl: parsed.externalUrl,
    sourceKind: parsed.sourceKind,
    youtubeId: parsed.youtubeId,
    creator,
    license,
    sourceUrl: parsed.externalUrl,
    origin: "adult-url",
    coverTheme,
    category,
  };
  if (seriesTitle) item.seriesTitle = seriesTitle;
  if (episodeNumber !== undefined) item.episodeNumber = episodeNumber;
  return item;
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
