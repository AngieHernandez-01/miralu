import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { TABLE_SETTING_ITEMS, type TableItem } from "../../montessori/montessori-discovery";

export function TableSettingGame() {
  const [placedIds, setPlacedIds] = useState<readonly TableItem["id"][]>([]);
  const [selectedId, setSelectedId] = useState<TableItem["id"] | null>(TABLE_SETTING_ITEMS[0].id);
  const [hint, setHint] = useState("Elige un utensilio y toca su lugar en el mantel Montessori.");

  const done = placedIds.length >= TABLE_SETTING_ITEMS.length;

  const handleSlotClick = (slot: TableItem) => {
    if (done || placedIds.includes(slot.id)) return;
    if (!selectedId) {
      setHint("Primero toca un utensilio de la bandeja.");
      return;
    }
    if (selectedId === slot.id) {
      const nextPlaced = [...placedIds, slot.id];
      setPlacedIds(nextPlaced);
      const nextRemaining = TABLE_SETTING_ITEMS.find((i) => !nextPlaced.includes(i.id));
      setSelectedId(nextRemaining?.id ?? null);
      const msg = `¡Muy bien! ${slot.label}: ${slot.slotHint.toLowerCase()}.`;
      setHint(msg);
      speakCalmSpanish(msg);
    } else {
      const active = TABLE_SETTING_ITEMS.find((i) => i.id === selectedId);
      const msg = active
        ? `Busca el lugar para ${active.label.toLowerCase()}: ${active.slotHint.toLowerCase()}.`
        : "Prueba en otro lugar del mantel.";
      setHint(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setPlacedIds([]);
    setSelectedId(TABLE_SETTING_ITEMS[0].id);
    setHint("Elige un utensilio y toca su lugar en el mantel Montessori.");
  };

  return (
    <div className="discovery-game">
      <div className="discovery-placemat" aria-label="Mantel Montessori">
        {TABLE_SETTING_ITEMS.map((slot) => {
          const isPlaced = placedIds.includes(slot.id);
          return (
            <button
              key={slot.id}
              type="button"
              className={`discovery-slot discovery-slot--${slot.id}${isPlaced ? " discovery-slot--placed" : ""}`}
              onClick={() => handleSlotClick(slot)}
            >
              <span aria-hidden="true">{isPlaced ? slot.emoji : "○"}</span>
              <small>{slot.label}</small>
            </button>
          );
        })}
      </div>

      <p className="discovery-feedback" role="status" aria-live="polite">
        {hint}
      </p>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡La mesa quedó lista!</h3>
          <p>Ahora puedes ayudar en casa a poner tu propio plato y servilleta.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Poner la mesa otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-tray-bar" role="group" aria-label="Bandeja de utensilios">
          {TABLE_SETTING_ITEMS.filter((i) => !placedIds.includes(i.id)).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`discovery-pick-pill${selectedId === item.id ? " discovery-pick-pill--active" : ""}`}
              aria-pressed={selectedId === item.id}
              onClick={() => {
                setSelectedId(item.id);
                setHint(`${item.label}: ${item.slotHint}.`);
              }}
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
