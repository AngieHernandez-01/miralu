import luloStoryVideo from "./assets/lulo-el-caracol.mp4?no-inline";
import lunitaStoryVideo from "./assets/el-viaje-de-la-lunita.mp4?no-inline";
import tinaStoryVideo from "./assets/tina-y-el-girasol.mp4?no-inline";
import bosqueNumerosVideo from "./assets/el-bosque-de-los-numeros.mp4?no-inline";
import miloStoryVideo from "./assets/milo-y-las-hojas-del-viento.mp4?no-inline";
import pacoStoryVideo from "./assets/paco-el-barquito-de-papel.mp4?no-inline";
import ninaStoryVideo from "./assets/nina-la-nube-arcoiris.mp4?no-inline";
import brunoStoryVideo from "./assets/bruno-el-osito-del-bosque.mp4?no-inline";
import seedAwakensVideo from "./assets/la-semilla-que-despierta.mp4?no-inline";
import caterpillarVideo from "./assets/la-oruga-y-la-mariposa.mp4?no-inline";
import woodenShapesVideo from "./assets/tres-formas-de-madera.mp4?no-inline";
import gardenColorsVideo from "./assets/los-colores-del-jardin.mp4?no-inline";
import cloudBreathVideo from "./assets/respira-como-las-nubes.mp4?no-inline";
import raindropVideo from "./assets/la-gotita-que-viaja.mp4?no-inline";
import countingFiveVideo from "./assets/contamos-del-uno-al-cinco.mp4?no-inline";
import goodnightMoonVideo from "./assets/buenas-noches-lunita.mp4?no-inline";
import forestSoundsVideo from "./assets/los-sonidos-del-bosque.mp4?no-inline";
import luloStoryCover from "./assets/covers/lulo-el-caracol.jpg";
import lunitaStoryCover from "./assets/covers/el-viaje-de-la-lunita.jpg";
import tinaStoryCover from "./assets/covers/tina-y-el-girasol.jpg";
import bosqueNumerosCover from "./assets/covers/el-bosque-de-los-numeros.jpg";
import miloStoryCover from "./assets/covers/milo-y-las-hojas-del-viento.jpg";
import pacoStoryCover from "./assets/covers/paco-el-barquito-de-papel.jpg";
import ninaStoryCover from "./assets/covers/nina-la-nube-arcoiris.jpg";
import brunoStoryCover from "./assets/covers/bruno-el-osito-del-bosque.jpg";
import seedAwakensCover from "./assets/covers/la-semilla-que-despierta.jpg";
import caterpillarCover from "./assets/covers/la-oruga-y-la-mariposa.jpg";
import woodenShapesCover from "./assets/covers/tres-formas-de-madera.jpg";
import gardenColorsCover from "./assets/covers/los-colores-del-jardin.jpg";
import cloudBreathCover from "./assets/covers/respira-como-las-nubes.jpg";
import raindropCover from "./assets/covers/la-gotita-que-viaja.jpg";
import countingFiveCover from "./assets/covers/contamos-del-uno-al-cinco.jpg";
import goodnightMoonCover from "./assets/covers/buenas-noches-lunita.jpg";
import forestSoundsCover from "./assets/covers/los-sonidos-del-bosque.jpg";
import type { ApprovalRepository } from "./approval-repository";
import type {
  AddVideoInput,
  CatalogItem,
  CatalogRepository,
  UpdateVideoInput,
  VideoCategoryOption,
} from "./catalog-repository";
import {
  CatalogValidationError,
  createMemoryCatalogRepository,
  VIDEO_CATEGORIES,
} from "./catalog-repository";
import type {
  AgeStage,
  LocalProfile,
  ProfileColor,
  ProfileRepository,
} from "./profile-repository";
import {
  createMemoryProfileRepository,
  DEFAULT_LOCAL_PROFILES,
  ProfileValidationError,
} from "./profile-repository";

export type { AddVideoInput, CatalogItem, LocalProfile };
export type SampleItem = CatalogItem;

export type LibraryMode = "adult" | "child";
type Feedback = { kind: "status" | "error"; message: string };

export const LOCAL_PROFILES: readonly LocalProfile[] = DEFAULT_LOCAL_PROFILES;

export const SAMPLE_CATALOG: readonly SampleItem[] = [
  {
    id: "miralu-story-lulo",
    title: "Lulo, el caracol que escuchó la lluvia",
    activityPrompt: "Dibuja a Lulo el caracol debajo de su honguito escuchando las gotitas de lluvia.",
    videoUrl: luloStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "story",
    coverImageUrl: luloStoryCover,
    durationLabel: "2:45 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 1,
    parentGuide: [
      "¿Por qué le gustaba a Lulo caminar despacito en vez de correr?",
      "¿Dónde se refugió Lulo cuando empezó la lluvia y qué apareció en el cielo después?",
      "Pueden jugar a caminar muy despacito como caracoles y escuchar los sonidos suaves de la casa.",
    ],
  },
  {
    id: "miralu-story-lunita",
    title: "El viaje de la lunita",
    activityPrompt: "Respira suave tres veces y dibuja a la lunita brillando sobre un cielo azul.",
    videoUrl: lunitaStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "sky",
    coverImageUrl: lunitaStoryCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 2,
    parentGuide: [
      "¿Qué lugares visitó la lunita en su paseo por el cielo? (colinas, montañas, río, búho, pradera y casita).",
      "¿Dónde vio la lunita su reflejo brillante?",
      "Antes de dormir, hagan juntos tres respiraciones lentas mirando la ventana o imaginando la luna.",
    ],
  },
  {
    id: "miralu-story-tina",
    title: "Tina, la tortuga que sembró un girasol",
    activityPrompt: "Siembra una semillita en casa o dibuja a Tina descansando bajo su gran girasol dorado.",
    videoUrl: tinaStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "nature",
    coverImageUrl: tinaStoryCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 3,
    parentGuide: [
      "¿Qué hizo Tina cada mañana para cuidar su semilla de girasol?",
      "¿Quién llegó zumbando bajito cuando el girasol abrió sus pétalos amarillos?",
      "Conversen sobre por qué las plantas necesitan paciencia, sol y poquita agua para crecer.",
    ],
  },
  {
    id: "miralu-story-bosque-numeros",
    title: "El bosque de los diez tesoros",
    activityPrompt: "Cuenta hasta diez buscando pequeños tesoros en casa o en un paseo tranquilo por el parque.",
    videoUrl: bosqueNumerosVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "numbers",
    coverImageUrl: bosqueNumerosCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 4,
    parentGuide: [
      "¿Qué tesoros del bosque recuerdan haber contado del uno al diez?",
      "Jueguen a contar con los deditos o con objetos suaves de casa del 1 al 10 sin afán.",
    ],
  },
  {
    id: "miralu-story-milo",
    title: "Milo y las hojas del viento",
    activityPrompt: "Busca tres hojas de colores en un paseo o dibuja hojas tibias cayendo despacito.",
    videoUrl: miloStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "nature",
    coverImageUrl: miloStoryCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 5,
    parentGuide: [
      "¿De qué colores eran las hojas que Milo vio caer del árbol?",
      "¿Qué amiga del bosque compartió una hoja rojita con Milo?",
      "Pueden contar juntos hasta cinco tocando objetos suaves o dibujando hojas de otoño.",
    ],
  },
  {
    id: "miralu-story-paco",
    title: "Paco, el barquito de papel",
    activityPrompt: "Dobla una hoja de papel con un adulto para armar un barquito y observarlo flotar.",
    videoUrl: pacoStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "sky",
    coverImageUrl: pacoStoryCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 6,
    parentGuide: [
      "¿Qué animales saludó Paco mientras navegaba por el arroyo? (ranita, patito y libélula).",
      "¿Dónde descansó el barquito cuando llegó el atardecer?",
      "Si quieren, doblen juntos un barquito de papel y jueguen a soplar despacito como la brisa.",
    ],
  },
  {
    id: "miralu-story-nina",
    title: "Nina, la nube que pintó un arcoíris",
    activityPrompt: "Dibuja una nube blandita y un arcoíris con tus colores favoritos.",
    videoUrl: ninaStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "sky",
    coverImageUrl: ninaStoryCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 7,
    parentGuide: [
      "¿Qué necesitó Nina junto al sol tibio para dibujar el arcoíris?",
      "¿Cuál de los colores del arcoíris les gustó más?",
      "Conversen sobre cómo la lluvia suave ayuda a las plantas y luego vuelve el sol.",
    ],
  },
  {
    id: "miralu-story-bruno",
    title: "Bruno, el osito que escuchó el bosque",
    activityPrompt: "Cierra un momento los ojos y escucha tres sonidos suaves a tu alrededor.",
    videoUrl: brunoStoryVideo,
    creator: "Miralú Studio · Cuento ilustrado original",
    license: "CC0",
    origin: "curated",
    coverTheme: "nature",
    coverImageUrl: brunoStoryCover,
    durationLabel: "3:00 · Cuento ilustrado",
    category: "cuentos",
    seriesTitle: "Cuentos de Miralú",
    episodeNumber: 8,
    parentGuide: [
      "¿Qué sonidos escuchó Bruno en su paseo? (pajarito, hojas secas, arroyo, abejita y brisa).",
      "¿Con qué amigo compartió Bruno las moras del bosque?",
      "Jueguen al juego del silencio durante un minuto para descubrir sonidos suaves en casa.",
    ],
  },
  {
    id: "miralu-seed-1",
    title: "La semilla que despierta",
    activityPrompt: "Dibuja una semillita debajo de la tierra tibia y la flor que creció arriba.",
    videoUrl: seedAwakensVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "nature",
    coverImageUrl: seedAwakensCover,
    durationLabel: "1:00 · HD narrado",
    category: "naturaleza",
    seriesTitle: "Pequeño Jardín",
    episodeNumber: 1,
    parentGuide: [
      "¿Qué necesitó la semilla para despertar? (tierra tibia, lluvia y sol).",
      "Si tienen una planta o semilla en casa, mírenla juntos y toquen la tierra.",
    ],
  },
  {
    id: "miralu-butterfly-2",
    title: "La oruga y la mariposa",
    activityPrompt: "Dibuja la oruga antes y la mariposa después.",
    videoUrl: caterpillarVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "nature",
    coverImageUrl: caterpillarCover,
    durationLabel: "1:00 · HD narrado",
    category: "naturaleza",
    seriesTitle: "Pequeño Jardín",
    episodeNumber: 2,
    parentGuide: [
      "¿Cómo se movía la oruga al principio y cómo voló la mariposa al final?",
      "Jueguen a enrollarse como una oruga dormida y luego abrir los brazos como alas.",
    ],
  },
  {
    id: "miralu-shapes-1",
    title: "Tres formas de madera",
    activityPrompt: "Busca en casa algo redondo como un círculo y algo con cuatro esquinas como un cuadrado.",
    videoUrl: woodenShapesVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "shapes",
    coverImageUrl: woodenShapesCover,
    durationLabel: "1:00 · HD narrado",
    category: "formas-colores",
    seriesTitle: "Taller Montessori",
    episodeNumber: 1,
    parentGuide: [
      "Pídele que trace un círculo y un triángulo con el dedo en el aire o sobre la mesa.",
      "Busquen juntos un plato redondo y un libro o servilleta cuadrada.",
    ],
  },
  {
    id: "miralu-colors-2",
    title: "Los colores del jardín",
    activityPrompt: "Junta tres objetos de casa que tengan colores parecidos.",
    videoUrl: gardenColorsVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "shapes",
    coverImageUrl: gardenColorsCover,
    durationLabel: "1:00 · HD narrado",
    category: "formas-colores",
    seriesTitle: "Taller Montessori",
    episodeNumber: 2,
    parentGuide: [
      "¿Cuál de los tres colores le gustó más y qué otras cosas tienen ese color?",
      "Hagan una pequeña búsqueda de 2 minutos de objetos verdes o amarillos en la sala.",
    ],
  },
  {
    id: "miralu-clouds-1",
    title: "Respira como las nubes",
    activityPrompt: "Acuéstate un momento y haz tres respiraciones suaves mirando el techo o las nubes.",
    videoUrl: cloudBreathVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "sky",
    coverImageUrl: cloudBreathCover,
    durationLabel: "1:00 · HD narrado",
    category: "calma",
    seriesTitle: "Momentos de Calma",
    episodeNumber: 1,
    parentGuide: [
      "Pongan una mano en la barriguita para sentir cómo sube y baja como la nube.",
      "Recuérdale que pueden hacer la respiración de la nube cuando se sienta cansado o molesto.",
    ],
  },
  {
    id: "miralu-rain-3",
    title: "La gotita que viaja",
    activityPrompt: "Observa las gotitas de agua cuando te lavas las manos o riegas una plantita.",
    videoUrl: raindropVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "sky",
    coverImageUrl: raindropCover,
    durationLabel: "1:00 · HD narrado",
    category: "naturaleza",
    seriesTitle: "Pequeño Jardín",
    episodeNumber: 3,
    parentGuide: [
      "¿De dónde salió la gotita y qué pasó cuando tocó la flor del jardín?",
      "Cuando salga el sol después de llover, observen juntos cómo se secan los charquitos.",
    ],
  },
  {
    id: "miralu-numbers-3",
    title: "Contamos del uno al cinco",
    activityPrompt: "Cuenta cinco objetos suaves de casa (cucharas, piedras o bloques) tocando uno por uno.",
    videoUrl: countingFiveVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "numbers",
    coverImageUrl: countingFiveCover,
    durationLabel: "1:00 · HD narrado",
    category: "formas-colores",
    seriesTitle: "Taller Montessori",
    episodeNumber: 3,
    parentGuide: [
      "Invítale a contar despacio señalando cada dedo de una mano del uno al cinco.",
      "Pueden poner 3 o 4 frutas sobre la mesa y contarlas juntos antes de la merienda.",
    ],
  },
  {
    id: "miralu-stars-2",
    title: "Buenas noches, lunita",
    activityPrompt: "Asómate a la ventana antes de dormir y despídete con voz suave del cielo.",
    videoUrl: goodnightMoonVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "sky",
    coverImageUrl: goodnightMoonCover,
    durationLabel: "1:00 · HD narrado",
    category: "calma",
    seriesTitle: "Momentos de Calma",
    episodeNumber: 2,
    parentGuide: [
      "Usen este video como señal tranquila de cierre antes de cepillarse los dientes.",
      "Pregúntale en voz bajita qué momento bonito del día quiere recordar antes de dormir.",
    ],
  },
  {
    id: "miralu-bells-1",
    title: "Los sonidos del bosque",
    activityPrompt: "Cierra los ojos por diez segundos y nombra dos sonidos suaves que escuches alrededor.",
    videoUrl: forestSoundsVideo,
    creator: "Miralú Studio · Video original",
    license: "CC0",
    origin: "curated",
    coverTheme: "music",
    coverImageUrl: forestSoundsCover,
    durationLabel: "1:00 · HD narrado",
    category: "musica",
    seriesTitle: "Música y Ritmo",
    episodeNumber: 1,
    parentGuide: [
      "¿Cuál sonido del bosque fue más suave: el viento, la lluvia o el pajarito?",
      "Jueguen al «juego del silencio» Montessori por 20 segundos para descubrir sonidos de casa.",
    ],
  },
];

export interface LibrarySnapshot {
  mode: LibraryMode;
  selectedProfile: LocalProfile;
  profiles: readonly LocalProfile[];
  catalog: readonly SampleItem[];
  categories: readonly VideoCategoryOption[];
  approvedItems: readonly SampleItem[];
  approvedCountByProfile: Readonly<Record<string, number>>;
  readError: string | null;
  feedback: Feedback | null;
}

export class LocalLibraryController {
  private mode: LibraryMode;
  private selectedProfileId: string;
  private feedback: Feedback | null = null;
  private readonly profileRepository: ProfileRepository;
  private readonly catalogRepository: CatalogRepository;
  private readonly fallbackProfile: LocalProfile;

  constructor(
    private readonly repository: ApprovalRepository,
    profilesOrRepo: readonly LocalProfile[] | ProfileRepository = LOCAL_PROFILES,
    private readonly baseCatalog: readonly SampleItem[] = SAMPLE_CATALOG,
    initialMode: LibraryMode = "adult",
    catalogRepository?: CatalogRepository,
  ) {
    if ("listProfiles" in profilesOrRepo) {
      this.profileRepository = profilesOrRepo;
      const initial = profilesOrRepo.listProfiles();
      if (initial.length === 0) {
        throw new TypeError("At least one local profile is required.");
      }
      this.fallbackProfile = initial[0];
    } else {
      if (profilesOrRepo.length === 0) {
        throw new TypeError("At least one local profile is required.");
      }
      this.profileRepository = createMemoryProfileRepository(profilesOrRepo);
      this.fallbackProfile = profilesOrRepo[0];
    }
    this.catalogRepository = catalogRepository ?? createMemoryCatalogRepository();
    this.selectedProfileId = this.fallbackProfile.id;
    this.mode = initialMode;
  }

  private getFullCatalog(): readonly SampleItem[] {
    try {
      const custom = this.catalogRepository.listCustomItems();
      return [...this.baseCatalog, ...custom];
    } catch {
      return this.baseCatalog;
    }
  }

  private getCategories(): readonly VideoCategoryOption[] {
    try {
      return this.catalogRepository.listCategories();
    } catch {
      return VIDEO_CATEGORIES;
    }
  }

  snapshot(): LibrarySnapshot {
    const catalog = this.getFullCatalog();
    const categories = this.getCategories();
    let profiles: readonly LocalProfile[];
    try {
      profiles = this.profileRepository.listProfiles();
    } catch {
      return {
        mode: this.mode,
        selectedProfile: this.fallbackProfile,
        profiles: [this.fallbackProfile],
        catalog,
        categories,
        approvedItems: [],
        approvedCountByProfile: {},
        readError: "No se pudieron leer los perfiles locales. No se muestran videos.",
        feedback: null,
      };
    }

    const selectedProfile =
      profiles.find((profile) => profile.id === this.selectedProfileId) ??
      profiles[0] ??
      this.fallbackProfile;
    this.selectedProfileId = selectedProfile.id;

    try {
      const approvedCountByProfile: Record<string, number> = {};
      const catalogIds = new Set(catalog.map((item) => item.id));
      let selectedApprovedIds = new Set<string>();

      for (const profile of profiles) {
        const ids = this.repository
          .listApprovedMediaIds(profile.id)
          .filter((id) => catalogIds.has(id));
        approvedCountByProfile[profile.id] = ids.length;
        if (profile.id === selectedProfile.id) {
          selectedApprovedIds = new Set(ids);
        }
      }

      return {
        mode: this.mode,
        selectedProfile,
        profiles,
        catalog,
        categories,
        approvedItems: catalog.filter((item) => selectedApprovedIds.has(item.id)),
        approvedCountByProfile,
        readError: null,
        feedback: this.feedback,
      };
    } catch {
      return {
        mode: this.mode,
        selectedProfile,
        profiles,
        catalog,
        categories,
        approvedItems: [],
        approvedCountByProfile: {},
        readError: "No se pudieron leer las aprobaciones locales. No se muestran videos.",
        feedback: null,
      };
    }
  }

  selectProfile(profileId: string): void {
    try {
      const profiles = this.profileRepository.listProfiles();
      if (profiles.some((profile) => profile.id === profileId)) {
        this.selectedProfileId = profileId;
        this.feedback = null;
      }
    } catch {
      this.feedback = {
        kind: "error",
        message: "No se pudieron leer los perfiles locales.",
      };
    }
  }

  createProfile(displayName: string, color?: ProfileColor): boolean {
    try {
      const created = this.profileRepository.createProfile(displayName, color);
      this.selectedProfileId = created.id;
      this.feedback = {
        kind: "status",
        message: `Perfil "${created.label}" creado en este dispositivo.`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudo crear el perfil en este dispositivo.",
      };
      return false;
    }
  }

  setProfileColor(profileId: string, color: ProfileColor): boolean {
    try {
      const updated = this.profileRepository.setProfileColor(profileId, color);
      this.feedback = {
        kind: "status",
        message: `Color actualizado para "${updated.label}".`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudo guardar el color del perfil.",
      };
      return false;
    }
  }

  updateProfileSettings(
    profileId: string,
    settings: { montessoriEnabled?: boolean; ageStage?: AgeStage },
  ): boolean {
    try {
      const updated = this.profileRepository.updateProfileSettings(profileId, settings);
      this.feedback = {
        kind: "status",
        message: `Preferencias actualizadas para "${updated.label}".`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudieron guardar las preferencias del perfil.",
      };
      return false;
    }
  }

  renameProfile(profileId: string, displayName: string): boolean {
    try {
      const updated = this.profileRepository.renameProfile(profileId, displayName);
      this.feedback = {
        kind: "status",
        message: `Perfil renombrado a "${updated.label}".`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudo guardar el nuevo nombre del perfil.",
      };
      return false;
    }
  }

  deleteProfile(profileId: string): boolean {
    try {
      const target = this.profileRepository.listProfiles().find((p) => p.id === profileId);
      const deleted = this.profileRepository.deleteProfile(profileId);
      if (!deleted) return false;
      // Clean up approvals for the removed profile
      try {
        const ids = this.repository.listApprovedMediaIds(profileId);
        for (const mediaId of ids) {
          this.repository.remove(profileId, mediaId);
        }
      } catch {
        // Ignore cleanup failure
      }
      const remaining = this.profileRepository.listProfiles();
      if (this.selectedProfileId === profileId && remaining.length > 0) {
        this.selectedProfileId = remaining[0].id;
      }
      this.feedback = {
        kind: "status",
        message: `Perfil "${target?.label ?? ""}" eliminado de este dispositivo.`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudo eliminar el perfil.",
      };
      return false;
    }
  }

  addVideo(input: AddVideoInput, approveForSelectedProfile = false): boolean {
    try {
      const created = this.catalogRepository.addItem(input);
      if (approveForSelectedProfile) {
        this.repository.approve(this.selectedProfileId, created.id);
      }
      this.feedback = {
        kind: "status",
        message: approveForSelectedProfile
          ? `"${created.title}" agregado al catálogo y aprobado para el perfil activo.`
          : `"${created.title}" agregado al catálogo local.`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof CatalogValidationError
          ? error.message
          : "No se pudo guardar el video en este dispositivo.",
      };
      return false;
    }
  }

  updateVideo(itemId: string, input: UpdateVideoInput): boolean {
    const customItem = this.catalogRepository
      .listCustomItems()
      .find((entry) => entry.id === itemId);
    if (!customItem) {
      this.feedback = {
        kind: "error",
        message: "Solo se pueden editar los videos que agregaste desde tu familia.",
      };
      return false;
    }
    try {
      const updated = this.catalogRepository.updateItem(itemId, input);
      this.feedback = {
        kind: "status",
        message: `"${updated.title}" actualizado en el catálogo local.`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof CatalogValidationError
          ? error.message
          : "No se pudo actualizar el video en este dispositivo.",
      };
      return false;
    }
  }

  deleteVideo(itemId: string): boolean {
    const customItem = this.catalogRepository
      .listCustomItems()
      .find((entry) => entry.id === itemId);
    if (!customItem) {
      this.feedback = {
        kind: "error",
        message: "Solo se pueden eliminar los videos que agregaste desde tu familia.",
      };
      return false;
    }
    try {
      const deleted = this.catalogRepository.deleteItem(itemId);
      if (!deleted) return false;
      const profiles = this.profileRepository.listProfiles();
      for (const profile of profiles) {
        try {
          this.repository.remove(profile.id, itemId);
        } catch {
          // Ignore individual cleanup failure; snapshot also filters by catalogIds.
        }
      }
      this.feedback = {
        kind: "status",
        message: `"${customItem.title}" eliminado del catálogo local.`,
      };
      return true;
    } catch {
      this.feedback = {
        kind: "error",
        message: "No se pudo eliminar el video en este dispositivo.",
      };
      return false;
    }
  }

  addCategory(label: string): VideoCategoryOption | null {
    try {
      const created = this.catalogRepository.addCategory(label);
      this.feedback = {
        kind: "status",
        message: `Categoría "${created.label}" creada.`,
      };
      return created;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof CatalogValidationError
          ? error.message
          : "No se pudo crear la categoría.",
      };
      return null;
    }
  }

  renameCategory(categoryId: string, newLabel: string): boolean {
    try {
      const updated = this.catalogRepository.renameCategory(categoryId, newLabel);
      this.feedback = {
        kind: "status",
        message: `Categoría renombrada a "${updated.label}".`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof CatalogValidationError
          ? error.message
          : "No se pudo renombrar la categoría.",
      };
      return false;
    }
  }

  deleteCategory(categoryId: string): boolean {
    try {
      const target = this.getCategories().find((c) => c.id === categoryId);
      const deleted = this.catalogRepository.deleteCategory(categoryId);
      if (!deleted) return false;
      this.feedback = {
        kind: "status",
        message: `Categoría "${target?.label ?? ""}" eliminada. Sus videos pasaron a "De la familia".`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof CatalogValidationError
          ? error.message
          : "No se pudo eliminar la categoría.",
      };
      return false;
    }
  }

  setMode(mode: LibraryMode): void {
    this.mode = mode;
    this.feedback = null;
  }

  approve(itemId: string): void {
    this.changeApproval(itemId, "approve");
  }

  remove(itemId: string): void {
    this.changeApproval(itemId, "remove");
  }

  setSeriesApproval(seriesTitle: string, approved: boolean): boolean {
    const matching = this.getFullCatalog().filter(
      (item) => item.seriesTitle === seriesTitle,
    );
    if (matching.length === 0) return false;

    try {
      for (const item of matching) {
        if (approved) {
          this.repository.approve(this.selectedProfileId, item.id);
        } else {
          this.repository.remove(this.selectedProfileId, item.id);
        }
      }
      this.feedback = {
        kind: "status",
        message: approved
          ? `Serie "${seriesTitle}" (${matching.length} capítulos) aprobada para el perfil activo.`
          : `Se quitó la aprobación de la serie "${seriesTitle}".`,
      };
      return true;
    } catch {
      this.feedback = {
        kind: "error",
        message: "No se pudo actualizar la aprobación de la serie.",
      };
      return false;
    }
  }

  private changeApproval(itemId: string, operation: "approve" | "remove"): void {
    const item = this.getFullCatalog().find((candidate) => candidate.id === itemId);
    if (!item) return;

    try {
      if (operation === "approve") {
        this.repository.approve(this.selectedProfileId, itemId);
      } else {
        this.repository.remove(this.selectedProfileId, itemId);
      }
      this.feedback = {
        kind: "status",
        message: operation === "approve"
          ? "Aprobación guardada en este dispositivo."
          : "Aprobación retirada en este dispositivo.",
      };
    } catch {
      this.feedback = {
        kind: "error",
        message: "No se pudo guardar el cambio local; las aprobaciones guardadas no cambiaron.",
      };
    }
  }
}

export function createLocalLibraryController(
  repository: ApprovalRepository,
  initialMode: LibraryMode = "adult",
  profileRepository?: ProfileRepository,
  catalogRepository?: CatalogRepository,
): LocalLibraryController {
  return new LocalLibraryController(
    repository,
    profileRepository ?? LOCAL_PROFILES,
    SAMPLE_CATALOG,
    initialMode,
    catalogRepository,
  );
}
