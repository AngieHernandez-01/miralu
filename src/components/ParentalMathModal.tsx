import { useState } from "react";
import { LockSimple } from "@phosphor-icons/react";
import {
  createMathChallenge,
  verifyMathAnswer,
  type MathChallenge,
} from "../parental-gate";

export interface ParentalMathModalProps {
  title: string;
  description: string;
  confirmLabel: string;
  onCancel(): void;
  onSuccess(): void;
}

export function ParentalMathModal({
  title,
  description,
  confirmLabel,
  onCancel,
  onSuccess,
}: ParentalMathModalProps) {
  const [challenge, setChallenge] = useState<MathChallenge>(() => createMathChallenge());
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        className="exit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="parental-gate-title"
      >
        <div className="exit-modal-badge" aria-hidden="true">
          <LockSimple size={28} weight="duotone" />
        </div>
        <h2 id="parental-gate-title">{title}</h2>
        <p>{description}</p>
        <div className="math-challenge-box" aria-live="polite">
          <span className="math-challenge-label">Verificación para adultos</span>
          <strong className="math-challenge-question">{challenge.question}</strong>
        </div>
        <form
          className="math-challenge-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (verifyMathAnswer(challenge, answer)) {
              onSuccess();
            } else {
              setError("Respuesta incorrecta. Intenta con esta nueva operación.");
              setChallenge(createMathChallenge());
              setAnswer("");
            }
          }}
        >
          <label htmlFor="parental-math-input" className="sr-only">
            Escribe el resultado numérico
          </label>
          <input
            id="parental-math-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Escribe el resultado"
            value={answer}
            onChange={(event) => {
              setAnswer(event.currentTarget.value);
              if (error) setError(null);
            }}
          />
          {error && (
            <p className="math-error" role="alert">
              {error}
            </p>
          )}
          <div className="exit-modal-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Seguir en modo niño
            </button>
            <button type="submit" className="btn-primary">
              {confirmLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
