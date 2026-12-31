import { describe, expect, it } from "vitest";
import { selectBestSpanishVoice, type SpeechVoiceLike } from "./calm-speech";

describe("selectBestSpanishVoice", () => {
  it("prefers natural Latin American voices over robotic or generic first Spanish voices", () => {
    const voices: SpeechVoiceLike[] = [
      { name: "eSpeak Spanish", lang: "es-ES", localService: true },
      { name: "Spanish (Spain)", lang: "es-ES", localService: true },
      { name: "Google español de Estados Unidos", lang: "es-US", localService: false },
      { name: "Microsoft Salomé Online (Natural) - Spanish (Colombia)", lang: "es-CO", localService: false },
    ];

    const chosen = selectBestSpanishVoice(voices);
    expect(chosen?.name).toBe("Microsoft Salomé Online (Natural) - Spanish (Colombia)");
  });

  it("prefers Google or Enhanced Latin American voices on mobile Chrome and iOS", () => {
    const voices: SpeechVoiceLike[] = [
      { name: "Eddy (Español (España))", lang: "es-ES", localService: true },
      { name: "Paulina (Enhanced)", lang: "es-MX", localService: true },
      { name: "Mónica", lang: "es-ES", localService: true },
    ];

    const chosen = selectBestSpanishVoice(voices);
    expect(chosen?.name).toBe("Paulina (Enhanced)");
  });

  it("picks Google español over generic system voices when no Natural/Enhanced label exists", () => {
    const voices: SpeechVoiceLike[] = [
      { name: "Spanish", lang: "es-ES", localService: true },
      { name: "Google español", lang: "es-ES", localService: false },
      { name: "Google español de Estados Unidos", lang: "es-US", localService: false },
    ];

    const chosen = selectBestSpanishVoice(voices);
    expect(chosen?.name).toBe("Google español de Estados Unidos");
  });

  it("returns undefined when no Spanish voice is available", () => {
    const voices: SpeechVoiceLike[] = [
      { name: "Google US English", lang: "en-US", localService: false },
    ];

    expect(selectBestSpanishVoice(voices)).toBeUndefined();
  });
});
