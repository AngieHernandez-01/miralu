import {
  ArrowRight,
  BookOpenText,
  BowlFood,
  Cube,
  DeviceTablet,
  Drop,
  Footprints,
  HandSoap,
  MoonStars,
} from "@phosphor-icons/react";
import type { VisualRoutinePlan, VisualRoutineStepIcon } from "../session-routine";

const STEP_ICONS: Record<VisualRoutineStepIcon, typeof DeviceTablet> = {
  "tablet-off": DeviceTablet,
  hands: HandSoap,
  blocks: Cube,
  book: BookOpenText,
  food: BowlFood,
  walk: Footprints,
  moon: MoonStars,
  brush: Drop,
};

export interface VisualRoutineBoardProps {
  plan: VisualRoutinePlan;
  compact?: boolean;
}

/**
 * Reusable Montessori Visual Routine Board for smooth screen-to-real-world transitions.
 */
export function VisualRoutineBoard({ plan, compact = false }: VisualRoutineBoardProps) {
  if (plan.steps.length === 0) return null;

  return (
    <div
      className={`visual-routine-board${compact ? " visual-routine-board--compact" : ""}`}
      aria-label={`Plan visual: ${plan.label}`}
    >
      <p className="visual-routine-board-kicker">
        {compact ? `Vista previa · ${plan.label}` : `¿Qué hacemos ahora? · ${plan.label}`}
      </p>
      <ol className="visual-routine-steps">
        {plan.steps.map((step, index) => {
          const Icon = STEP_ICONS[step.icon];
          return (
            <li key={step.id} className="visual-routine-step-wrap">
              <div className="visual-routine-step-card">
                <span className="visual-routine-step-num" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="visual-routine-step-icon" aria-hidden="true">
                  <Icon size={compact ? 22 : 28} weight="duotone" />
                </span>
                <span className="visual-routine-step-label">{step.label}</span>
              </div>
              {index < plan.steps.length - 1 && (
                <ArrowRight
                  size={16}
                  weight="bold"
                  aria-hidden="true"
                  className="visual-routine-arrow"
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
