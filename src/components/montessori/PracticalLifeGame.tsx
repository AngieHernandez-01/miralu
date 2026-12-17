import { useCallback, useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import { usePointerDrag } from "../../hooks/usePointerDrag";
import {
  createPracticalLifeState,
  isPracticalLifeComplete,
  placePracticalItem,
  PRACTICAL_ROOMS,
  type PracticalItem,
  type PracticalRoomId,
} from "../../montessori/montessori-advanced";

function PracticalArtSvg({ art }: { art: PracticalItem["art"] }) {
  return (
    <svg viewBox="0 0 80 80" className="practical-svg" aria-hidden="true">
      {art === "spoon" && (
        <>
          <ellipse cx="40" cy="24" rx="12" ry="15" fill="#9AA8A1" />
          <rect x="36" y="36" width="8" height="32" rx="4" fill="#9AA8A1" />
        </>
      )}
      {art === "cup" && (
        <>
          <rect x="20" y="26" width="34" height="32" rx="8" fill="#E39A7A" />
          <path d="M54 32C64 32 64 50 54 50" fill="none" stroke="#E39A7A" strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {art === "apple" && (
        <>
          <circle cx="40" cy="46" r="20" fill="#D46950" />
          <path d="M40 26V18" stroke="#6E523A" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 20C50 14 56 16 58 22C50 24 45 23 42 20Z" fill="#5A8F79" />
        </>
      )}
      {art === "watering-can" && (
        <>
          <rect x="24" y="32" width="32" height="28" rx="8" fill="#5E91AF" />
          <path d="M56 44L70 30" stroke="#5E91AF" strokeWidth="6" strokeLinecap="round" />
          <path d="M26 32C26 20 52 20 52 32" fill="none" stroke="#45738E" strokeWidth="5" />
        </>
      )}
      {art === "flower" && (
        <>
          <path d="M40 66V38" stroke="#4E826D" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="24" r="10" fill="#E69A7E" />
          <circle cx="52" cy="34" r="10" fill="#DF8263" />
          <circle cx="28" cy="34" r="10" fill="#DF8263" />
          <circle cx="40" cy="34" r="9" fill="#F4CE72" />
        </>
      )}
      {art === "shovel" && (
        <>
          <rect x="36" y="14" width="8" height="30" rx="4" fill="#B58C64" />
          <path d="M26 42H54L48 66H32L26 42Z" fill="#5A8F79" />
        </>
      )}
      {art === "pillow" && (
        <rect x="14" y="24" width="52" height="34" rx="14" fill="#9BBAD0" stroke="#6E95B0" strokeWidth="3" />
      )}
      {art === "book" && (
        <>
          <rect x="18" y="18" width="44" height="46" rx="6" fill="#4E826D" />
          <rect x="24" y="22" width="32" height="38" rx="3" fill="#FAF5EA" />
          <line x1="40" y1="22" x2="40" y2="60" stroke="#CBB99B" strokeWidth="2.5" />
        </>
      )}
      {art === "bear" && (
        <>
          <circle cx="26" cy="26" r="9" fill="#B58967" />
          <circle cx="54" cy="26" r="9" fill="#B58967" />
          <circle cx="40" cy="44" r="22" fill="#C49A78" />
          <circle cx="33" cy="40" r="3" fill="#223029" />
          <circle cx="47" cy="40" r="3" fill="#223029" />
          <ellipse cx="40" cy="49" rx="7" ry="5" fill="#E8D1BC" />
        </>
      )}
    </svg>
  );
}

export function PracticalLifeGame() {
  const [state, setState] = useState(() => createPracticalLifeState());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const complete = isPracticalLifeComplete(state);
  const activeItem =
    state.remaining.find((i) => i.id === selectedId) ?? state.remaining[0] ?? null;

  const attemptSort = useCallback(
    (itemId: string, roomId: PracticalRoomId) => {
      const res = placePracticalItem(state, itemId, roomId);
      setState(res.state);
      if (res.outcome === "matched") {
        setSelectedId(null);
        setCalmHint(null);
      } else {
        setCalmHint("Piensa en qué lugar de la casa usamos este objeto.");
      }
    },
    [state],
  );

  const resolveDropTarget = useCallback((x: number, y: number): PracticalRoomId | null => {
    for (const el of document.elementsFromPoint(x, y)) {
      const id = el.closest<HTMLElement>("[data-room-id]")?.dataset.roomId as
        | PracticalRoomId
        | undefined;
      if (id) return id;
    }
    return null;
  }, []);

  const { drag, hoverTarget: hoverRoom, startDrag } = usePointerDrag<PracticalItem, PracticalRoomId>({
    resolveDropTarget,
    onDrop: (item, roomId) => attemptSort(item.id, roomId),
    onTap: (item) => {
      setSelectedId(item.id);
      setCalmHint(null);
    },
  });

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Vida práctica: ¿dónde va cada cosa?</h3>
          <p className="child-subtitle">
            Arrastra cada objeto cotidiano al lugar de la casa donde pertenece.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => {
            setState(createPracticalLifeState());
            setSelectedId(null);
            setCalmHint(null);
          }}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="practical-rooms-grid" role="group" aria-label="Lugares de la casa">
        {PRACTICAL_ROOMS.map((room) => {
          const placed = state.sortedByRoom[room.id];
          const isHovered = hoverRoom === room.id;
          return (
            <button
              key={room.id}
              type="button"
              data-room-id={room.id}
              className={`practical-room-card practical-room-card--${room.tone}${isHovered ? " shape-slot--hover" : ""}`}
              disabled={!activeItem}
              onClick={() => {
                if (activeItem) attemptSort(activeItem.id, room.id);
              }}
            >
              <span className="practical-room-title">{room.label}</span>
              <span className="practical-room-count">
                {placed.length} {placed.length === 1 ? "objeto" : "objetos"}
              </span>
              <span className="practical-room-items">
                {placed.map((item) => (
                  <span key={item.id} className="practical-mini-chip">
                    {item.label}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>

      {calmHint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {calmHint}
        </p>
      )}

      {complete ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Todo en orden!</p>
            <p className="activity-celebration-text">
              Cada objeto quedó en su lugar de la casa.
            </p>
          </div>
        </div>
      ) : (
        <div className="practical-tray" role="group" aria-label="Objetos por ordenar">
          {state.remaining.map((item) => {
            const isSelected = activeItem?.id === item.id;
            const isDragged = drag?.dragging && drag.payload.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`practical-item-card draggable-piece${isSelected ? " shape-piece--selected" : ""}${isDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Arrastrar ${item.label}`}
                onPointerDown={(event) => startDrag(item, event)}
              >
                <PracticalArtSvg art={item.art} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {drag?.dragging && (
        <div
          className="floating-drag-piece"
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          <PracticalArtSvg art={drag.payload.art} />
        </div>
      )}
    </div>
  );
}
