/**
 * Local browser-only Spanish speech helper for pre-readers (ages 2–5).
 * Speaks only on explicit button tap, never auto-plays, and makes zero network requests.
 */
export function speakCalmSpanish(text: string): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  const trimmed = text.trim();
  if (!trimmed) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = "es-ES";
    utterance.rate = 0.85;
    utterance.pitch = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find((v) => v.lang.toLowerCase().startsWith("es"));
    if (spanishVoice) utterance.voice = spanishVoice;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
