const STORAGE_KEY = "miralu.catalog.v1";
const CATEGORIES_STORAGE_KEY = "miralu.categories.v1";

export type CatalogLicense =
  | "CC0"
  | "CC BY 4.0"
  | "CC BY-SA 4.0"
  | "Uso familiar privado"
  | "Enlace de YouTube";

export type CoverTheme =
  | "nature"
  | "shapes"
  | "sky"
  | "story"
  | "linen"
  | "clay"
  | "wood"
  | "sage"
  | "pebbles"
  | "music"
  | "numbers"
  | "letters";

export interface CoverThemeOption {
  id: CoverTheme;
  label: string;
  group: "neutral" | "classic";
}

export const COVER_THEME_OPTIONS: readonly CoverThemeOption[] = [
  { id: "linen", label: "Lino cálido", group: "neutral" },
  { id: "clay", label: "Arcilla suave", group: "neutral" },
  { id: "wood", label: "Madera natural", group: "neutral" },
  { id: "sage", label: "Hojas de salvia", group: "neutral" },
  { id: "pebbles", label: "Piedras de río", group: "neutral" },
  { id: "numbers", label: "Ábaco y números", group: "neutral" },
  { id: "letters", label: "Lectura y letras", group: "neutral" },
  { id: "music", label: "Música suave", group: "neutral" },
  { id: "nature", label: "Jardín", group: "classic" },
  { id: "shapes", label: "Formas", group: "classic" },
  { id: "sky", label: "Cielo", group: "classic" },
  { id: "story", label: "Cuento", group: "classic" },
];

export type VideoSourceKind = "direct" | "youtube";

export type BuiltInVideoCategory =
  | "naturaleza"
  | "formas-colores"
  | "calma"
  | "cuentos"
  | "familia";

export type VideoCategory = BuiltInVideoCategory | (string & {});

export interface VideoCategoryOption {
  id: VideoCategory;
  label: string;
  isCustom?: boolean;
}

export const VIDEO_CATEGORIES: readonly VideoCategoryOption[] = [
  { id: "naturaleza", label: "Naturaleza" },
  { id: "formas-colores", label: "Formas y colores" },
  { id: "calma", label: "Calma y respiración" },
  { id: "cuentos", label: "Cuentos y series" },
  { id: "familia", label: "De la familia" },
];

const BUILTIN_CATEGORY_IDS = new Set<string>(VIDEO_CATEGORIES.map((c) => c.id));
const VALID_COVER_THEMES = new Set<string>(COVER_THEME_OPTIONS.map((c) => c.id));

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
  durationLabel?: string;
  category?: VideoCategory;
  seriesTitle?: string;
  episodeNumber?: number;
  parentGuide?: readonly string[];
}

export interface UpdateVideoInput {
  title?: string;
  activityPrompt?: string;
  creator?: string;
  coverTheme?: CoverTheme;
  durationLabel?: string;
  category?: VideoCategory;
  seriesTitle?: string;
  episodeNumber?: number;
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
  updateItem(itemId: string, input: UpdateVideoInput): CatalogItem;
  deleteItem(itemId: string): boolean;
  listCategories(): readonly VideoCategoryOption[];
  addCategory(label: string): VideoCategoryOption;
  renameCategory(categoryId: string, newLabel: string): VideoCategoryOption;
  deleteCategory(categoryId: string): boolean;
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

function normalizeCategoryLabel(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (trimmed.length < 2) {
    throw new CatalogValidationError("El nombre de la categoría debe tener al menos 2 letras.");
  }
  if (trimmed.length > 32) {
    throw new CatalogValidationError("El nombre de la categoría debe tener máximo 32 caracteres.");
  }
  if (hasControlChars(trimmed)) {
    throw new CatalogValidationError("El nombre de la categoría contiene caracteres no permitidos.");
  }
  return trimmed;
}

function slugifyCategory(label: string): string {
  const base = label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `cat-${base || "personalizada"}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidTheme(value: unknown): value is CoverTheme {
  return typeof value === "string" && VALID_COVER_THEMES.has(value);
}

export function isValidCategory(
  value: unknown,
  categories: readonly VideoCategoryOption[] = VIDEO_CATEGORIES,
): value is VideoCategory {
  return typeof value === "string" && categories.some((c) => c.id === value);
}

export function getCategoryLabel(
  category?: VideoCategory,
  categories: readonly VideoCategoryOption[] = VIDEO_CATEGORIES,
): string {
  return categories.find((c) => c.id === category)?.label ?? "General";
}

function normalizeEpisodeNumber(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  const rounded = Math.trunc(value);
  return rounded >= 1 && rounded <= 99 ? rounded : undefined;
}

function decodeCustomCategories(raw: string | null): VideoCategoryOption[] {
  if (raw === null) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.categories)) {
      return [];
    }
    const result: VideoCategoryOption[] = [];
    const seenIds = new Set<string>(BUILTIN_CATEGORY_IDS);
    for (const entry of parsed.categories) {
      if (
        !isRecord(entry) ||
        typeof entry.id !== "string" ||
        typeof entry.label !== "string" ||
        !entry.id.trim() ||
        !entry.label.trim() ||
        seenIds.has(entry.id)
      ) {
        continue;
      }
      seenIds.add(entry.id);
      result.push({ id: entry.id, label: entry.label.trim(), isCustom: true });
    }
    return result;
  } catch {
    return [];
  }
}

function decodeItems(
  raw: string | null,
  allCategories: readonly VideoCategoryOption[],
): CatalogItem[] {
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
        coverTheme: isValidTheme(entry.coverTheme) ? entry.coverTheme : "linen",
        category: isValidCategory(entry.category, allCategories) ? entry.category : "familia",
      };
      if (typeof entry.durationLabel === "string" && entry.durationLabel.trim().length > 0) {
        item.durationLabel = entry.durationLabel.trim();
      }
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

function createValidatedItem(
  input: AddVideoInput,
  existingIds: Set<string>,
  allCategories: readonly VideoCategoryOption[],
): CatalogItem {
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
    : "linen";
  const category: VideoCategory = isValidCategory(input.category, allCategories)
    ? input.category
    : "familia";
  const seriesRaw = (input.seriesTitle ?? "").trim();
  const seriesTitle =
    seriesRaw.length > 0
      ? normalizeOptionalText(seriesRaw, "", "El nombre de la serie", 60)
      : undefined;
  const durationRaw = (input.durationLabel ?? "").trim();
  const durationLabel =
    durationRaw.length > 0
      ? normalizeOptionalText(durationRaw, "", "La duración", 32)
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
  if (durationLabel) item.durationLabel = durationLabel;
  if (seriesTitle) item.seriesTitle = seriesTitle;
  if (episodeNumber !== undefined) item.episodeNumber = episodeNumber;
  return item;
}

function createValidatedCategory(
  rawLabel: string,
  allCategories: readonly VideoCategoryOption[],
): VideoCategoryOption {
  const label = normalizeCategoryLabel(rawLabel);
  const normalizedTarget = label.toLocaleLowerCase("es");
  if (allCategories.some((c) => c.label.toLocaleLowerCase("es") === normalizedTarget)) {
    throw new CatalogValidationError(`Ya existe una categoría llamada "${label}".`);
  }
  const existingIds = new Set(allCategories.map((c) => c.id));
  const baseId = slugifyCategory(label);
  let id = baseId;
  let suffix = 2;
  while (existingIds.has(id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }
  return { id, label, isCustom: true };
}

function applyVideoUpdate(
  existing: CatalogItem,
  input: UpdateVideoInput,
  allCategories: readonly VideoCategoryOption[],
): CatalogItem {
  const title =
    input.title !== undefined
      ? normalizeOptionalText(input.title, existing.title, "El título", 80)
      : existing.title;
  const activityPrompt =
    input.activityPrompt !== undefined
      ? normalizeOptionalText(
          input.activityPrompt,
          DEFAULT_ACTIVITY_PROMPT,
          "La actividad sin pantalla",
          160,
        )
      : existing.activityPrompt;
  const creator =
    input.creator !== undefined
      ? normalizeOptionalText(
          input.creator,
          existing.creator ?? "Agregado por la familia",
          "La fuente",
          80,
        )
      : existing.creator;
  const coverTheme: CoverTheme =
    input.coverTheme !== undefined && isValidTheme(input.coverTheme)
      ? input.coverTheme
      : existing.coverTheme ?? "linen";
  const category: VideoCategory =
    input.category !== undefined && isValidCategory(input.category, allCategories)
      ? input.category
      : existing.category ?? "familia";

  const next: CatalogItem = {
    ...existing,
    title,
    activityPrompt,
    creator,
    coverTheme,
    category,
  };

  if (input.durationLabel !== undefined) {
    const trimmedDuration = input.durationLabel.trim();
    if (trimmedDuration.length > 0) {
      next.durationLabel = normalizeOptionalText(trimmedDuration, "", "La duración", 32);
    } else {
      delete next.durationLabel;
    }
  }

  if (input.seriesTitle !== undefined) {
    const trimmedSeries = input.seriesTitle.trim();
    if (trimmedSeries.length > 0) {
      next.seriesTitle = normalizeOptionalText(trimmedSeries, "", "El nombre de la serie", 60);
    } else {
      delete next.seriesTitle;
      delete next.episodeNumber;
    }
  }

  if (input.episodeNumber !== undefined || next.seriesTitle) {
    if (!next.seriesTitle) {
      delete next.episodeNumber;
    } else if (input.episodeNumber !== undefined) {
      const ep = normalizeEpisodeNumber(input.episodeNumber);
      if (ep !== undefined) next.episodeNumber = ep;
      else delete next.episodeNumber;
    }
  }

  return next;
}

function renameValidatedCategory(
  categoryId: string,
  rawLabel: string,
  allCategories: readonly VideoCategoryOption[],
): VideoCategoryOption {
  if (BUILTIN_CATEGORY_IDS.has(categoryId)) {
    throw new CatalogValidationError("Las categorías base de Miralú no se pueden renombrar.");
  }
  const existing = allCategories.find((c) => c.id === categoryId);
  if (!existing) {
    throw new CatalogValidationError("No se encontró la categoría seleccionada.");
  }
  const label = normalizeCategoryLabel(rawLabel);
  const normalizedTarget = label.toLocaleLowerCase("es");
  if (
    allCategories.some(
      (c) => c.id !== categoryId && c.label.toLocaleLowerCase("es") === normalizedTarget,
    )
  ) {
    throw new CatalogValidationError(`Ya existe una categoría llamada "${label}".`);
  }
  return { ...existing, label, isCustom: true };
}

export function createLocalCatalogRepository(storage: CatalogStorage): CatalogRepository {
  const readCustomCategories = () => decodeCustomCategories(storage.getItem(CATEGORIES_STORAGE_KEY));
  const readAllCategories = () => [...VIDEO_CATEGORIES, ...readCustomCategories()];
  const writeCustomCategories = (categories: VideoCategoryOption[]) =>
    storage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify({ version: 1, categories }));

  const readItems = () => decodeItems(storage.getItem(STORAGE_KEY), readAllCategories());
  const writeItems = (items: CatalogItem[]) =>
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, items }));

  return {
    listCustomItems() {
      return readItems();
    },
    addItem(input) {
      const allCategories = readAllCategories();
      const current = decodeItems(storage.getItem(STORAGE_KEY), allCategories);
      const item = createValidatedItem(
        input,
        new Set(current.map((entry) => entry.id)),
        allCategories,
      );
      writeItems([...current, item]);
      return item;
    },
    updateItem(itemId, input) {
      const allCategories = readAllCategories();
      const current = decodeItems(storage.getItem(STORAGE_KEY), allCategories);
      const index = current.findIndex((entry) => entry.id === itemId);
      if (index === -1) {
        throw new CatalogValidationError("No se encontró el video seleccionado.");
      }
      const updated = applyVideoUpdate(current[index], input, allCategories);
      writeItems(current.map((entry, idx) => (idx === index ? updated : entry)));
      return updated;
    },
    deleteItem(itemId) {
      const current = readItems();
      const next = current.filter((entry) => entry.id !== itemId);
      if (next.length === current.length) return false;
      writeItems(next);
      return true;
    },
    listCategories() {
      return readAllCategories();
    },
    addCategory(label) {
      const custom = readCustomCategories();
      const created = createValidatedCategory(label, [...VIDEO_CATEGORIES, ...custom]);
      writeCustomCategories([...custom, created]);
      return created;
    },
    renameCategory(categoryId, newLabel) {
      const custom = readCustomCategories();
      const updated = renameValidatedCategory(
        categoryId,
        newLabel,
        [...VIDEO_CATEGORIES, ...custom],
      );
      writeCustomCategories(custom.map((c) => (c.id === categoryId ? updated : c)));
      return updated;
    },
    deleteCategory(categoryId) {
      if (BUILTIN_CATEGORY_IDS.has(categoryId)) {
        throw new CatalogValidationError("Las categorías base de Miralú no se pueden eliminar.");
      }
      const custom = readCustomCategories();
      const nextCustom = custom.filter((c) => c.id !== categoryId);
      if (nextCustom.length === custom.length) return false;
      const items = decodeItems(storage.getItem(STORAGE_KEY), [...VIDEO_CATEGORIES, ...custom]);
      const updatedItems = items.map((item) =>
        item.category === categoryId ? { ...item, category: "familia" as VideoCategory } : item,
      );
      writeCustomCategories(nextCustom);
      writeItems(updatedItems);
      return true;
    },
  };
}

export function createMemoryCatalogRepository(
  initialItems: readonly CatalogItem[] = [],
  initialCustomCategories: readonly VideoCategoryOption[] = [],
): CatalogRepository {
  let items = [...initialItems];
  let customCategories: VideoCategoryOption[] = initialCustomCategories.map((c) => ({
    ...c,
    isCustom: true,
  }));

  const allCategories = () => [...VIDEO_CATEGORIES, ...customCategories];

  return {
    listCustomItems: () => [...items],
    addItem(input) {
      const item = createValidatedItem(
        input,
        new Set(items.map((entry) => entry.id)),
        allCategories(),
      );
      items = [...items, item];
      return item;
    },
    updateItem(itemId, input) {
      const index = items.findIndex((entry) => entry.id === itemId);
      if (index === -1) {
        throw new CatalogValidationError("No se encontró el video seleccionado.");
      }
      const updated = applyVideoUpdate(items[index], input, allCategories());
      items = items.map((entry, idx) => (idx === index ? updated : entry));
      return updated;
    },
    deleteItem(itemId) {
      const next = items.filter((entry) => entry.id !== itemId);
      if (next.length === items.length) return false;
      items = next;
      return true;
    },
    listCategories: () => allCategories(),
    addCategory(label) {
      const created = createValidatedCategory(label, allCategories());
      customCategories = [...customCategories, created];
      return created;
    },
    renameCategory(categoryId, newLabel) {
      const updated = renameValidatedCategory(categoryId, newLabel, allCategories());
      customCategories = customCategories.map((c) => (c.id === categoryId ? updated : c));
      return updated;
    },
    deleteCategory(categoryId) {
      if (BUILTIN_CATEGORY_IDS.has(categoryId)) {
        throw new CatalogValidationError("Las categorías base de Miralú no se pueden eliminar.");
      }
      const next = customCategories.filter((c) => c.id !== categoryId);
      if (next.length === customCategories.length) return false;
      customCategories = next;
      items = items.map((item) =>
        item.category === categoryId ? { ...item, category: "familia" as VideoCategory } : item,
      );
      return true;
    },
  };
}
