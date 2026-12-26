import { useEffect, useState } from "react";

/**
 * Checks whether the current browser actually has at least one local TTS voice.
 * On some Linux desktops `window.speechSynthesis` exists but `getVoices()` is empty,
 * which would make an "Escuchar" button silently do nothing.
 */
export function hasCalmSpeechVoices(): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  try {
    return window.speechSynthesis.getVoices().length > 0;
  } catch {
    return false;
  }
}

export function useSpeechAvailable(): boolean {
  const [available, setAvailable] = useState<boolean>(() => hasCalmSpeechVoices());

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const update = () => setAvailable(hasCalmSpeechVoices());
    update();
    window.speechSynthesis.addEventListener?.("voiceschanged", update);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", update);
    };
  }, []);

  return available;
}

export interface SpeechVoiceLike {
  name: string;
  lang: string;
  localService?: boolean;
}

const ROBOTIC_VOICE_RE =
  /\b(espeak|compact|eloquence|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b/i;

const WARM_SPANISH_VOICE_RE =
  /(salom[eé]|dalia|paulina|jimena|camila|paloma|elena|sabina|m[oó]nica|elvira|sof[ií]a|isabela|valeria|luc[ií]a|marisol)/i;

function scoreSpanishVoice(voice: SpeechVoiceLike): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase().replace("_", "-");
  let score = 0;

  if (/\b(natural|neural|premium|wavenet|studio)\b/i.test(name)) score += 50;
  else if (/\b(enhanced|siri)\b/i.test(name)) score += 40;
  else if (name.includes("google")) score += 30;

  if (WARM_SPANISH_VOICE_RE.test(voice.name)) score += 18;

  if (lang === "es-co") score += 22;
  else if (lang === "es-419") score += 18;
  else if (lang === "es-mx") score += 16;
  else if (lang === "es-us") score += 14;
  else if (/^es-(ar|cl|pe|ve|ec|cr|pa|uy|py|bo|gt|hn|ni|sv|do|pr)$/.test(lang)) score += 12;
  else if (lang === "es-es") score += 4;

  if (ROBOTIC_VOICE_RE.test(name)) score -= 60;

  return score;
}

/**
 * Picks the warmest, most natural Spanish voice available on the device,
 * prioritizing Natural/Enhanced/Google Latin American voices over robotic defaults.
 */
export function selectBestSpanishVoice<T extends SpeechVoiceLike>(voices: readonly T[]): T | undefined {
  const spanishVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith("es"));
  if (spanishVoices.length === 0) return undefined;

  let best = spanishVoices[0];
  let bestScore = scoreSpanishVoice(best);

  for (let i = 1; i < spanishVoices.length; i += 1) {
    const candidate = spanishVoices[i];
    const candidateScore = scoreSpanishVoice(candidate);
    if (candidateScore > bestScore) {
      best = candidate;
      bestScore = candidateScore;
    }
  }

  return best;
}

/**
 * Local browser-only Spanish speech helper for pre-readers (ages 2–5).
 * Speaks only on explicit button tap, never auto-plays, and makes zero network requests.
 */
export function speakCalmSpanish(text: string): boolean {
  if (!hasCalmSpeechVoices()) {
    return false;
  }
  const trimmed = text.trim();
  if (!trimmed) return false;

  try {
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = selectBestSpanishVoice(voices);
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = spanishVoice?.lang ?? "es-CO";
    utterance.rate = 0.88;
    utterance.pitch = 1.0;
    if (spanishVoice) utterance.voice = spanishVoice;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
