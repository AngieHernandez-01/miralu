export interface ThreePeriodCard {
  id: string;
  label: string;
  article: "el" | "la";
  spokenIntro: string;
  emoji: string;
  bgTint: string;
  accent: string;
}

export interface ThreePeriodCollection {
  id: string;
  title: string;
  subtitle: string;
  cards: readonly ThreePeriodCard[];
}

export interface ThreePeriodState {
  collectionId: string;
  period: 1 | 2 | 3 | "done";
  heardCardIds: readonly string[];
  targetIndex: number;
  revealedInPeriodThree: boolean;
}

export const THREE_PERIOD_COLLECTIONS: readonly ThreePeriodCollection[] = [
  {
    id: "botanica",
    title: "Jardín y botánica",
    subtitle: "Semilla, hoja y flor",
    cards: [
      {
        id: "semilla",
        label: "Semilla",
        article: "la",
        spokenIntro: "Esta es la semilla.",
        emoji: "🌱",
        bgTint: "#EAF3EC",
        accent: "#5D876E",
      },
      {
        id: "hoja",
        label: "Hoja",
        article: "la",
        spokenIntro: "Esta es la hoja.",
        emoji: "🍃",
        bgTint: "#E6F1E8",
        accent: "#4E7B60",
      },
      {
        id: "flor",
        label: "Flor",
        article: "la",
        spokenIntro: "Esta es la flor.",
        emoji: "🌸",
        bgTint: "#FBECE6",
        accent: "#CE785B",
      },
    ],
  },
  {
    id: "frutas",
    title: "Frutas reales",
    subtitle: "Manzana, banano y fresa",
    cards: [
      {
        id: "manzana",
        label: "Manzana",
        article: "la",
        spokenIntro: "Esta es la manzana.",
        emoji: "🍎",
        bgTint: "#FCECE8",
        accent: "#C6634B",
      },
      {
        id: "banano",
        label: "Banano",
        article: "el",
        spokenIntro: "Este es el banano.",
        emoji: "🍌",
        bgTint: "#FBF3DA",
        accent: "#C89B3C",
      },
      {
        id: "fresa",
        label: "Fresa",
        article: "la",
        spokenIntro: "Esta es la fresa.",
        emoji: "🍓",
        bgTint: "#F9E9EA",
        accent: "#C65F68",
      },
    ],
  },
  {
    id: "animales",
    title: "Animales amigos",
    subtitle: "Caracol, mariposa y tortuga",
    cards: [
      {
        id: "caracol",
        label: "Caracol",
        article: "el",
        spokenIntro: "Este es el caracol.",
        emoji: "🐌",
        bgTint: "#F6EFE2",
        accent: "#A87B51",
      },
      {
        id: "mariposa",
        label: "Mariposa",
        article: "la",
        spokenIntro: "Esta es la mariposa.",
        emoji: "🦋",
        bgTint: "#E7F0F6",
        accent: "#5C89A6",
      },
      {
        id: "tortuga",
        label: "Tortuga",
        article: "la",
        spokenIntro: "Esta es la tortuga.",
        emoji: "🐢",
        bgTint: "#E9F2EA",
        accent: "#5A8465",
      },
    ],
  },
  {
    id: "casa",
    title: "Objetos de casa",
    subtitle: "Cuchara, libro y vaso",
    cards: [
      {
        id: "cuchara",
        label: "Cuchara",
        article: "la",
        spokenIntro: "Esta es la cuchara.",
        emoji: "🥄",
        bgTint: "#F2EFE9",
        accent: "#8A7E6E",
      },
      {
        id: "libro",
        label: "Libro",
        article: "el",
        spokenIntro: "Este es el libro.",
        emoji: "📖",
        bgTint: "#F7EFE2",
        accent: "#B0824E",
      },
      {
        id: "vaso",
        label: "Vaso",
        article: "el",
        spokenIntro: "Este es el vaso.",
        emoji: "🥛",
        bgTint: "#E9F1F6",
        accent: "#6C90A6",
      },
    ],
  },
  {
    id: "musica",
    title: "Instrumentos suaves",
    subtitle: "Tambor, campana y guitarra",
    cards: [
      {
        id: "tambor",
        label: "Tambor",
        article: "el",
        spokenIntro: "Este es el tambor.",
        emoji: "🥁",
        bgTint: "#FBECE5",
        accent: "#C86445",
      },
      {
        id: "campana",
        label: "Campana",
        article: "la",
        spokenIntro: "Esta es la campana.",
        emoji: "🔔",
        bgTint: "#FCF2DA",
        accent: "#B8892D",
      },
      {
        id: "guitarra",
        label: "Guitarra",
        article: "la",
        spokenIntro: "Esta es la guitarra.",
        emoji: "🎸",
        bgTint: "#F6EFE2",
        accent: "#A47245",
      },
    ],
  },
  {
    id: "cielo",
    title: "Clima y cielo",
    subtitle: "Sol, nube y lluvia",
    cards: [
      {
        id: "sol",
        label: "Sol",
        article: "el",
        spokenIntro: "Este es el sol.",
        emoji: "☀️",
        bgTint: "#FCF2DA",
        accent: "#C89B3C",
      },
      {
        id: "nube",
        label: "Nube",
        article: "la",
        spokenIntro: "Esta es la nube.",
        emoji: "☁️",
        bgTint: "#E7F1F6",
        accent: "#5D87A0",
      },
      {
        id: "lluvia",
        label: "Lluvia",
        article: "la",
        spokenIntro: "Esta es la lluvia.",
        emoji: "🌧️",
        bgTint: "#E4EFE9",
        accent: "#497A6A",
      },
    ],
  },
  {
    id: "cuerpo",
    title: "Cuerpo y sentidos",
    subtitle: "Mano, ojo y oreja",
    cards: [
      {
        id: "mano",
        label: "Mano",
        article: "la",
        spokenIntro: "Esta es la mano.",
        emoji: "✋",
        bgTint: "#FBECE5",
        accent: "#C86445",
      },
      {
        id: "ojo",
        label: "Ojo",
        article: "el",
        spokenIntro: "Este es el ojo.",
        emoji: "👁️",
        bgTint: "#E7F1F6",
        accent: "#4F7D96",
      },
      {
        id: "oreja",
        label: "Oreja",
        article: "la",
        spokenIntro: "Esta es la oreja.",
        emoji: "👂",
        bgTint: "#FCF2DA",
        accent: "#B8892D",
      },
    ],
  },
  {
    id: "mar",
    title: "Biología del mar",
    subtitle: "Pez, ballena y pulpo",
    cards: [
      {
        id: "pez",
        label: "Pez",
        article: "el",
        spokenIntro: "Este es el pez.",
        emoji: "🐟",
        bgTint: "#E7F1F6",
        accent: "#4E809B",
      },
      {
        id: "ballena",
        label: "Ballena",
        article: "la",
        spokenIntro: "Esta es la ballena.",
        emoji: "🐋",
        bgTint: "#E4EFE9",
        accent: "#3B6E63",
      },
      {
        id: "pulpo",
        label: "Pulpo",
        article: "el",
        spokenIntro: "Este es el pulpo.",
        emoji: "🐙",
        bgTint: "#FBECE5",
        accent: "#B85C45",
      },
    ],
  },
  {
    id: "astronomia",
    title: "Astronomía",
    subtitle: "Tierra, luna y Saturno",
    cards: [
      {
        id: "tierra",
        label: "Tierra",
        article: "la",
        spokenIntro: "Esta es la Tierra, nuestro planeta.",
        emoji: "🌍",
        bgTint: "#E7F1F6",
        accent: "#46758F",
      },
      {
        id: "luna",
        label: "Luna",
        article: "la",
        spokenIntro: "Esta es la Luna.",
        emoji: "🌙",
        bgTint: "#FCF2DA",
        accent: "#B8892D",
      },
      {
        id: "saturno",
        label: "Saturno",
        article: "el",
        spokenIntro: "Este es el planeta Saturno.",
        emoji: "🪐",
        bgTint: "#F6EFE2",
        accent: "#A47245",
      },
    ],
  },
  {
    id: "metamorfosis",
    title: "Metamorfosis",
    subtitle: "Huevo, oruga y crisálida",
    cards: [
      {
        id: "huevo",
        label: "Huevo",
        article: "el",
        spokenIntro: "Este es el huevo.",
        emoji: "🥚",
        bgTint: "#FAF6EE",
        accent: "#9E8464",
      },
      {
        id: "oruga",
        label: "Oruga",
        article: "la",
        spokenIntro: "Esta es la oruga.",
        emoji: "🐛",
        bgTint: "#EAF3EC",
        accent: "#518061",
      },
      {
        id: "crisalida",
        label: "Crisálida",
        article: "la",
        spokenIntro: "Esta es la crisálida.",
        emoji: "🫘",
        bgTint: "#FBECE5",
        accent: "#B86B4B",
      },
    ],
  },
  {
    id: "emociones",
    title: "Emociones suaves",
    subtitle: "Calma, alegría y curiosidad",
    cards: [
      {
        id: "calma",
        label: "Calma",
        article: "la",
        spokenIntro: "Esta es la calma.",
        emoji: "😌",
        bgTint: "#EAF3EC",
        accent: "#497A6A",
      },
      {
        id: "alegria",
        label: "Alegría",
        article: "la",
        spokenIntro: "Esta es la alegría.",
        emoji: "😊",
        bgTint: "#FCF2DA",
        accent: "#C89B3C",
      },
      {
        id: "curiosidad",
        label: "Curiosidad",
        article: "la",
        spokenIntro: "Esta es la curiosidad.",
        emoji: "🧐",
        bgTint: "#E7F1F6",
        accent: "#4E809B",
      },
    ],
  },
  {
    id: "huerto",
    title: "Verduras del huerto",
    subtitle: "Zanahoria, tomate y maíz",
    cards: [
      {
        id: "zanahoria",
        label: "Zanahoria",
        article: "la",
        spokenIntro: "Esta es la zanahoria.",
        emoji: "🥕",
        bgTint: "#FBECE5",
        accent: "#C86445",
      },
      {
        id: "tomate",
        label: "Tomate",
        article: "el",
        spokenIntro: "Este es el tomate.",
        emoji: "🍅",
        bgTint: "#FCECE8",
        accent: "#B84C3E",
      },
      {
        id: "maiz",
        label: "Maíz",
        article: "el",
        spokenIntro: "Este es el maíz.",
        emoji: "🌽",
        bgTint: "#FCF2DA",
        accent: "#C4952B",
      },
    ],
  },
];

export function createThreePeriodState(collectionId: string): ThreePeriodState {
  return {
    collectionId,
    period: 1,
    heardCardIds: [],
    targetIndex: 0,
    revealedInPeriodThree: false,
  };
}

export function advancePeriodTwoSelection(
  state: ThreePeriodState,
  tappedCardId: string,
  collection: ThreePeriodCollection,
): { matched: boolean; gentleMessage: string; nextState: ThreePeriodState } {
  const target = collection.cards[state.targetIndex];
  const tapped = collection.cards.find((c) => c.id === tappedCardId);
  if (!target || !tapped) {
    return { matched: false, gentleMessage: "", nextState: state };
  }

  if (tapped.id !== target.id) {
    // Montessori control of error: gently name what was touched and invite trying again
    const gentleMessage = `Esa es ${tapped.article} ${tapped.label}. Busquemos ${target.article} ${target.label}.`;
    return { matched: false, gentleMessage, nextState: state };
  }

  const nextIndex = state.targetIndex + 1;
  if (nextIndex >= collection.cards.length) {
    return {
      matched: true,
      gentleMessage: `¡Muy bien! Encontraste ${target.article} ${target.label}. Ahora pasemos al Tiempo 3.`,
      nextState: {
        ...state,
        period: 3,
        targetIndex: 0,
        revealedInPeriodThree: false,
      },
    };
  }

  return {
    matched: true,
    gentleMessage: `¡Sí! Es ${target.article} ${target.label}.`,
    nextState: {
      ...state,
      targetIndex: nextIndex,
    },
  };
}
