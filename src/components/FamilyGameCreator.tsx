import { useState, type FormEvent } from "react";
import {
  CheckCircle,
  LinkSimple,
  ListChecks,
  Plus,
  Basket,
  Trash,
  X,
} from "@phosphor-icons/react";
import type { CatalogItem } from "../catalog-repository";
import {
  GAME_EMOJI_CHOICES,
  GameValidationError,
  type BasketSortItem,
  type FamilyGame,
  type FamilyGameKind,
  type PairItem,
  type QuizQuestion,
  type SaveFamilyGameInput,
} from "../games-repository";
import type { LocalProfile } from "../profile-repository";

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function createEmptyQuestion(): QuizQuestion {
  const o1 = makeId("opt");
  const o2 = makeId("opt");
  return {
    id: makeId("q"),
    prompt: "",
    options: [
      { id: o1, label: "", emoji: "🦋" },
      { id: o2, label: "", emoji: "🐶" },
    ],
    correctOptionId: o1,
  };
}

function createEmptyPair(index: number): PairItem {
  const defaults = [
    ["🐝", "🌸"],
    ["🌧️", "☂️"],
    ["🐄", "🥛"],
    ["☀️", "☁️"],
  ];
  const pair = defaults[index % defaults.length];
  return {
    id: makeId("pair"),
    leftLabel: "",
    leftEmoji: pair[0],
    rightLabel: "",
    rightEmoji: pair[1],
  };
}

function createEmptyBasketItem(basket: "A" | "B"): BasketSortItem {
  return {
    id: makeId("item"),
    label: "",
    emoji: basket === "A" ? "🍎" : "🐶",
    basket,
  };
}

function EmojiSelect({
  value,
  ariaLabel,
  onChange,
}: {
  value: string;
  ariaLabel: string;
  onChange(emoji: string): void;
}) {
  return (
    <select
      className="game-emoji-select"
      aria-label={ariaLabel}
      value={GAME_EMOJI_CHOICES.includes(value) ? value : GAME_EMOJI_CHOICES[0]}
      onChange={(e) => onChange(e.target.value)}
    >
      {GAME_EMOJI_CHOICES.map((emoji) => (
        <option key={emoji} value={emoji}>
          {emoji}
        </option>
      ))}
    </select>
  );
}

export interface FamilyGameCreatorProps {
  initialKind: FamilyGameKind;
  editingGame: FamilyGame | null;
  profiles: readonly LocalProfile[];
  defaultProfileId: string;
  videos: readonly CatalogItem[];
  onSave(input: SaveFamilyGameInput): void;
  onCancel(): void;
}

export function FamilyGameCreator({
  initialKind,
  editingGame,
  profiles,
  defaultProfileId,
  videos,
  onSave,
  onCancel,
}: FamilyGameCreatorProps) {
  const [kind, setKind] = useState<FamilyGameKind>(editingGame?.kind ?? initialKind);
  const [title, setTitle] = useState(editingGame?.title ?? "");
  const [description, setDescription] = useState(editingGame?.description ?? "");
  const [relatedVideoId, setRelatedVideoId] = useState(editingGame?.relatedVideoId ?? "");
  const [profileIds, setProfileIds] = useState<string[]>(
    editingGame ? [...editingGame.profileIds] : [defaultProfileId],
  );
  const [error, setError] = useState<string | null>(null);

  // Quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>(
    editingGame?.kind === "quiz"
      ? editingGame.questions.map((q) => ({ ...q, options: [...q.options] }))
      : [createEmptyQuestion()],
  );

  // Pairs state
  const [pairs, setPairs] = useState<PairItem[]>(
    editingGame?.kind === "pairs"
      ? [...editingGame.pairs]
      : [createEmptyPair(0), createEmptyPair(1), createEmptyPair(2)],
  );

  // Baskets state
  const [basketALabel, setBasketALabel] = useState(
    editingGame?.kind === "baskets" ? editingGame.basketA.label : "Frutas",
  );
  const [basketAEmoji, setBasketAEmoji] = useState(
    editingGame?.kind === "baskets" ? editingGame.basketA.emoji : "🍎",
  );
  const [basketBLabel, setBasketBLabel] = useState(
    editingGame?.kind === "baskets" ? editingGame.basketB.label : "Animales",
  );
  const [basketBEmoji, setBasketBEmoji] = useState(
    editingGame?.kind === "baskets" ? editingGame.basketB.emoji : "🐶",
  );
  const [basketItems, setBasketItems] = useState<BasketSortItem[]>(
    editingGame?.kind === "baskets"
      ? [...editingGame.items]
      : [
          createEmptyBasketItem("A"),
          createEmptyBasketItem("B"),
          createEmptyBasketItem("A"),
          createEmptyBasketItem("B"),
        ],
  );

  function toggleProfile(id: string) {
    setProfileIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const chosenProfiles = profileIds.length > 0 ? profileIds : [defaultProfileId];

    try {
      if (kind === "quiz") {
        onSave({
          id: editingGame?.id,
          kind: "quiz",
          title,
          description,
          relatedVideoId: relatedVideoId || undefined,
          profileIds: chosenProfiles,
          questions,
        });
      } else if (kind === "pairs") {
        onSave({
          id: editingGame?.id,
          kind: "pairs",
          title,
          description,
          relatedVideoId: relatedVideoId || undefined,
          profileIds: chosenProfiles,
          pairs,
        });
      } else {
        onSave({
          id: editingGame?.id,
          kind: "baskets",
          title,
          description,
          relatedVideoId: relatedVideoId || undefined,
          profileIds: chosenProfiles,
          basketA: { label: basketALabel, emoji: basketAEmoji },
          basketB: { label: basketBLabel, emoji: basketBEmoji },
          items: basketItems,
        });
      }
    } catch (err) {
      if (err instanceof GameValidationError) {
        setError(err.message);
      } else {
        setError("No pudimos guardar el juego. Revisa los campos e intenta de nuevo.");
      }
    }
  }

  return (
    <section className="game-creator-card" aria-labelledby="game-creator-title">
      <div className="game-creator-header">
        <div>
          <p className="page-kicker">Taller de juegos de la familia</p>
          <h3 id="game-creator-title">
            {editingGame ? "Editar juego familiar" : "Crear un juego nuevo"}
          </h3>
        </div>
        <button
          type="button"
          className="btn-ghost btn-sm"
          onClick={onCancel}
          aria-label="Cerrar creador de juegos"
        >
          <X size={18} weight="bold" aria-hidden="true" />
          Cancelar
        </button>
      </div>

      {!editingGame && (
        <div className="game-template-picker" role="radiogroup" aria-label="Tipo de juego">
          <button
            type="button"
            className={`template-choice${kind === "quiz" ? " template-choice--active" : ""}`}
            onClick={() => setKind("quiz")}
          >
            <ListChecks size={22} weight="duotone" aria-hidden="true" />
            <strong>Preguntas</strong>
            <span>Pregunta, respuestas y cuál es la correcta</span>
          </button>
          <button
            type="button"
            className={`template-choice${kind === "pairs" ? " template-choice--active" : ""}`}
            onClick={() => setKind("pairs")}
          >
            <LinkSimple size={22} weight="duotone" aria-hidden="true" />
            <strong>Unir parejas</strong>
            <span>Relaciona 2 tarjetas que van juntas</span>
          </button>
          <button
            type="button"
            className={`template-choice${kind === "baskets" ? " template-choice--active" : ""}`}
            onClick={() => setKind("baskets")}
          >
            <Basket size={22} weight="duotone" aria-hidden="true" />
            <strong>2 canastas</strong>
            <span>Clasifica fichas en dos grupos</span>
          </button>
        </div>
      )}

      <form className="game-creator-form" onSubmit={handleSubmit}>
        <div className="game-creator-basics">
          <label className="field-group">
            <span>Título del juego</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                kind === "quiz"
                  ? "Ej. ¿Qué vimos en La semilla?"
                  : kind === "pairs"
                    ? "Ej. Animales y sus sonidos"
                    : "Ej. Frutas y animales"
              }
            />
          </label>

          <label className="field-group">
            <span>Video relacionado (opcional)</span>
            <select
              value={relatedVideoId}
              onChange={(e) => setRelatedVideoId(e.target.value)}
            >
              <option value="">Libre (sin video específico)</option>
              {videos.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="field-group">
          <span>Nota corta (opcional)</span>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ej. Para repasar juntos después de ver el video"
          />
        </label>

        {/* QUIZ TEMPLATE */}
        {kind === "quiz" && (
          <div className="game-builder-block">
            <div className="game-builder-block-head">
              <h4>Preguntas ({questions.length})</h4>
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => setQuestions((prev) => [...prev, createEmptyQuestion()])}
              >
                <Plus size={15} weight="bold" aria-hidden="true" />
                Agregar pregunta
              </button>
            </div>

            {questions.map((q, qIdx) => (
              <div key={q.id} className="quiz-question-editor">
                <div className="quiz-question-editor-top">
                  <strong>Pregunta {qIdx + 1}</strong>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      className="btn-ghost btn-sm"
                      onClick={() =>
                        setQuestions((prev) => prev.filter((item) => item.id !== q.id))
                      }
                    >
                      <Trash size={15} weight="duotone" aria-hidden="true" />
                      Quitar
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  aria-label={`Texto de la pregunta ${qIdx + 1}`}
                  value={q.prompt}
                  onChange={(e) =>
                    setQuestions((prev) =>
                      prev.map((item) =>
                        item.id === q.id ? { ...item, prompt: e.target.value } : item,
                      ),
                    )
                  }
                  placeholder="Ej. ¿Qué animal apareció en el video?"
                />

                <p className="field-hint">
                  Marca el círculo de la respuesta correcta:
                </p>

                <div className="quiz-options-editor">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = q.correctOptionId === opt.id;
                    return (
                      <div
                        key={opt.id}
                        className={`quiz-option-row${isCorrect ? " quiz-option-row--correct" : ""}`}
                      >
                        <button
                          type="button"
                          className={`correct-radio-btn${isCorrect ? " correct-radio-btn--checked" : ""}`}
                          aria-label={`Marcar opción ${optIdx + 1} como correcta`}
                          aria-pressed={isCorrect}
                          onClick={() =>
                            setQuestions((prev) =>
                              prev.map((item) =>
                                item.id === q.id
                                  ? { ...item, correctOptionId: opt.id }
                                  : item,
                              ),
                            )
                          }
                        >
                          <CheckCircle
                            size={20}
                            weight={isCorrect ? "fill" : "regular"}
                            aria-hidden="true"
                          />
                        </button>

                        <EmojiSelect
                          value={opt.emoji}
                          ariaLabel={`Ícono opción ${optIdx + 1}`}
                          onChange={(emoji) =>
                            setQuestions((prev) =>
                              prev.map((item) =>
                                item.id === q.id
                                  ? {
                                      ...item,
                                      options: item.options.map((o) =>
                                        o.id === opt.id ? { ...o, emoji } : o,
                                      ),
                                    }
                                  : item,
                              ),
                            )
                          }
                        />

                        <input
                          type="text"
                          aria-label={`Respuesta ${optIdx + 1} de pregunta ${qIdx + 1}`}
                          value={opt.label}
                          onChange={(e) =>
                            setQuestions((prev) =>
                              prev.map((item) =>
                                item.id === q.id
                                  ? {
                                      ...item,
                                      options: item.options.map((o) =>
                                        o.id === opt.id
                                          ? { ...o, label: e.target.value }
                                          : o,
                                      ),
                                    }
                                  : item,
                              ),
                            )
                          }
                          placeholder={`Respuesta ${optIdx + 1}`}
                        />

                        {q.options.length > 2 && (
                          <button
                            type="button"
                            className="icon-tiny-btn"
                            aria-label={`Eliminar opción ${optIdx + 1}`}
                            onClick={() =>
                              setQuestions((prev) =>
                                prev.map((item) => {
                                  if (item.id !== q.id) return item;
                                  const nextOpts = item.options.filter(
                                    (o) => o.id !== opt.id,
                                  );
                                  return {
                                    ...item,
                                    options: nextOpts,
                                    correctOptionId:
                                      item.correctOptionId === opt.id
                                        ? nextOpts[0].id
                                        : item.correctOptionId,
                                  };
                                }),
                              )
                            }
                          >
                            <X size={14} weight="bold" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {q.options.length < 4 && (
                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={() =>
                      setQuestions((prev) =>
                        prev.map((item) =>
                          item.id === q.id
                            ? {
                                ...item,
                                options: [
                                  ...item.options,
                                  { id: makeId("opt"), label: "", emoji: "🌸" },
                                ],
                              }
                            : item,
                        ),
                      )
                    }
                  >
                    <Plus size={14} weight="bold" aria-hidden="true" />
                    Agregar opción
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PAIRS TEMPLATE */}
        {kind === "pairs" && (
          <div className="game-builder-block">
            <div className="game-builder-block-head">
              <h4>Parejas ({pairs.length})</h4>
              {pairs.length < 6 && (
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() =>
                    setPairs((prev) => [...prev, createEmptyPair(prev.length)])
                  }
                >
                  <Plus size={15} weight="bold" aria-hidden="true" />
                  Agregar pareja
                </button>
              )}
            </div>

            <div className="pairs-editor-list">
              {pairs.map((pair, idx) => (
                <div key={pair.id} className="pair-editor-row">
                  <div className="pair-side">
                    <EmojiSelect
                      value={pair.leftEmoji}
                      ariaLabel={`Ícono izquierdo pareja ${idx + 1}`}
                      onChange={(emoji) =>
                        setPairs((prev) =>
                          prev.map((p) =>
                            p.id === pair.id ? { ...p, leftEmoji: emoji } : p,
                          ),
                        )
                      }
                    />
                    <input
                      type="text"
                      aria-label={`Texto izquierdo pareja ${idx + 1}`}
                      value={pair.leftLabel}
                      onChange={(e) =>
                        setPairs((prev) =>
                          prev.map((p) =>
                            p.id === pair.id ? { ...p, leftLabel: e.target.value } : p,
                          ),
                        )
                      }
                      placeholder="Ej. Abeja"
                    />
                  </div>
                  <span className="pair-arrow" aria-hidden="true">
                    ↔
                  </span>
                  <div className="pair-side">
                    <EmojiSelect
                      value={pair.rightEmoji}
                      ariaLabel={`Ícono derecho pareja ${idx + 1}`}
                      onChange={(emoji) =>
                        setPairs((prev) =>
                          prev.map((p) =>
                            p.id === pair.id ? { ...p, rightEmoji: emoji } : p,
                          ),
                        )
                      }
                    />
                    <input
                      type="text"
                      aria-label={`Texto derecho pareja ${idx + 1}`}
                      value={pair.rightLabel}
                      onChange={(e) =>
                        setPairs((prev) =>
                          prev.map((p) =>
                            p.id === pair.id ? { ...p, rightLabel: e.target.value } : p,
                          ),
                        )
                      }
                      placeholder="Ej. Flor"
                    />
                  </div>
                  {pairs.length > 2 && (
                    <button
                      type="button"
                      className="icon-tiny-btn"
                      aria-label={`Quitar pareja ${idx + 1}`}
                      onClick={() =>
                        setPairs((prev) => prev.filter((p) => p.id !== pair.id))
                      }
                    >
                      <X size={14} weight="bold" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BASKETS TEMPLATE */}
        {kind === "baskets" && (
          <div className="game-builder-block">
            <h4>Nombra las 2 canastas</h4>
            <div className="baskets-names-grid">
              <div className="pair-side">
                <EmojiSelect
                  value={basketAEmoji}
                  ariaLabel="Ícono canasta A"
                  onChange={setBasketAEmoji}
                />
                <input
                  type="text"
                  aria-label="Nombre de la canasta 1"
                  value={basketALabel}
                  onChange={(e) => setBasketALabel(e.target.value)}
                  placeholder="Canasta 1 (ej. Frutas)"
                />
              </div>
              <div className="pair-side">
                <EmojiSelect
                  value={basketBEmoji}
                  ariaLabel="Ícono canasta B"
                  onChange={setBasketBEmoji}
                />
                <input
                  type="text"
                  aria-label="Nombre de la canasta 2"
                  value={basketBLabel}
                  onChange={(e) => setBasketBLabel(e.target.value)}
                  placeholder="Canasta 2 (ej. Animales)"
                />
              </div>
            </div>

            <div className="game-builder-block-head">
              <h4>Fichas para clasificar ({basketItems.length})</h4>
              {basketItems.length < 8 && (
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() =>
                    setBasketItems((prev) => [
                      ...prev,
                      createEmptyBasketItem(prev.length % 2 === 0 ? "A" : "B"),
                    ])
                  }
                >
                  <Plus size={15} weight="bold" aria-hidden="true" />
                  Agregar ficha
                </button>
              )}
            </div>

            <div className="pairs-editor-list">
              {basketItems.map((item, idx) => (
                <div key={item.id} className="basket-item-editor-row">
                  <EmojiSelect
                    value={item.emoji}
                    ariaLabel={`Ícono ficha ${idx + 1}`}
                    onChange={(emoji) =>
                      setBasketItems((prev) =>
                        prev.map((it) => (it.id === item.id ? { ...it, emoji } : it)),
                      )
                    }
                  />
                  <input
                    type="text"
                    aria-label={`Nombre ficha ${idx + 1}`}
                    value={item.label}
                    onChange={(e) =>
                      setBasketItems((prev) =>
                        prev.map((it) =>
                          it.id === item.id ? { ...it, label: e.target.value } : it,
                        ),
                      )
                    }
                    placeholder={`Ficha ${idx + 1}`}
                  />
                  <select
                    aria-label={`Canasta correcta para ficha ${idx + 1}`}
                    value={item.basket}
                    onChange={(e) =>
                      setBasketItems((prev) =>
                        prev.map((it) =>
                          it.id === item.id
                            ? { ...it, basket: e.target.value as "A" | "B" }
                            : it,
                        ),
                      )
                    }
                  >
                    <option value="A">
                      {basketAEmoji} {basketALabel || "Canasta 1"}
                    </option>
                    <option value="B">
                      {basketBEmoji} {basketBLabel || "Canasta 2"}
                    </option>
                  </select>
                  {basketItems.length > 2 && (
                    <button
                      type="button"
                      className="icon-tiny-btn"
                      aria-label={`Quitar ficha ${idx + 1}`}
                      onClick={() =>
                        setBasketItems((prev) => prev.filter((it) => it.id !== item.id))
                      }
                    >
                      <X size={14} weight="bold" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile approval selector */}
        <div className="game-profiles-select">
          <span className="profile-color-label">¿Para qué perfiles estará disponible?</span>
          <div className="game-profiles-chips">
            {profiles.map((profile) => {
              const checked = profileIds.includes(profile.id);
              return (
                <button
                  key={profile.id}
                  type="button"
                  className={`category-chip${checked ? " category-chip--active" : ""}`}
                  aria-pressed={checked}
                  onClick={() => toggleProfile(profile.id)}
                >
                  {checked ? "✓ " : ""}
                  {profile.label}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="feedback-banner feedback-banner--error" role="alert">
            {error}
          </p>
        )}

        <div className="game-creator-footer">
          <button type="button" className="btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary">
            <CheckCircle size={18} weight="duotone" aria-hidden="true" />
            {editingGame ? "Guardar cambios" : "Guardar juego"}
          </button>
        </div>
      </form>
    </section>
  );
}
