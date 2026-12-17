import { useState } from "react";
import {
  CheckCircle,
  LinkSimple,
  ListChecks,
  PencilSimple,
  Play,
  PlusCircle,
  Basket,
  Sparkle,
  Trash,
} from "@phosphor-icons/react";
import type { CatalogItem } from "../catalog-repository";
import {
  MONTESSORI_GAME_CATALOG,
  type BuiltinGameId,
  type FamilyGame,
  type FamilyGameKind,
  type SaveFamilyGameInput,
} from "../games-repository";
import type { LocalProfile } from "../profile-repository";
import { ProfileAvatar } from "../VideoCover";
import { FamilyGameCreator } from "./FamilyGameCreator";

const KIND_LABELS: Record<FamilyGameKind, string> = {
  quiz: "Preguntas",
  pairs: "Unir parejas",
  baskets: "2 canastas",
};

function countLabel(game: FamilyGame): string {
  if (game.kind === "quiz") {
    return `${game.questions.length} ${game.questions.length === 1 ? "pregunta" : "preguntas"}`;
  }
  if (game.kind === "pairs") {
    return `${game.pairs.length} parejas`;
  }
  return `${game.items.length} fichas`;
}

export interface AdultGamesCatalogProps {
  profiles: readonly LocalProfile[];
  selectedProfile: LocalProfile;
  videos: readonly CatalogItem[];
  familyGames: readonly FamilyGame[];
  enabledBuiltinIds: readonly BuiltinGameId[];
  onSelectProfile(profileId: string): void;
  onToggleBuiltinGame(gameId: BuiltinGameId, enabled: boolean): void;
  onToggleFamilyGameApproval(gameId: string, approved: boolean): void;
  onSaveFamilyGame(input: SaveFamilyGameInput): void;
  onDeleteFamilyGame(gameId: string): void;
  onPreviewFamilyGame(game: FamilyGame): void;
}

export function AdultGamesCatalog({
  profiles,
  selectedProfile,
  videos,
  familyGames,
  enabledBuiltinIds,
  onSelectProfile,
  onToggleBuiltinGame,
  onToggleFamilyGameApproval,
  onSaveFamilyGame,
  onDeleteFamilyGame,
  onPreviewFamilyGame,
}: AdultGamesCatalogProps) {
  const [creatorKind, setCreatorKind] = useState<FamilyGameKind | null>(null);
  const [editingGame, setEditingGame] = useState<FamilyGame | null>(null);

  const enabledSet = new Set(enabledBuiltinIds);
  const approvedFamilyCount = familyGames.filter((g) =>
    g.profileIds.includes(selectedProfile.id),
  ).length;

  const videoTitleMap = new Map(videos.map((v) => [v.id, v.title]));

  function openNewCreator(kind: FamilyGameKind) {
    setEditingGame(null);
    setCreatorKind(kind);
  }

  function openEditCreator(game: FamilyGame) {
    setEditingGame(game);
    setCreatorKind(game.kind);
  }

  function closeCreator() {
    setCreatorKind(null);
    setEditingGame(null);
  }

  return (
    <section className="adult-page" aria-labelledby="games-page-title">
      <div className="page-header page-header--split">
        <div>
          <p className="page-kicker">Catálogo de juegos y taller familiar</p>
          <h2 id="games-page-title">Juegos para {selectedProfile.label}</h2>
          <p className="page-lead">
            Elige qué juegos Montessori aparecen en el modo niño y crea tus propios juegos de
            preguntas, parejas o canastas.
          </p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => openNewCreator("quiz")}
        >
          <PlusCircle size={19} weight="duotone" aria-hidden="true" />
          Crear juego
        </button>
      </div>

      {/* Profile selector pills */}
      <div className="profile-selector-bar" role="group" aria-label="Elegir perfil infantil">
        {profiles.map((profile, idx) => {
          const active = profile.id === selectedProfile.id;
          return (
            <button
              key={profile.id}
              type="button"
              className={`profile-pill${active ? " profile-pill--active" : ""}`}
              aria-pressed={active}
              onClick={() => onSelectProfile(profile.id)}
            >
              <ProfileAvatar
                label={profile.label}
                index={idx}
                color={profile.color}
                size="sm"
              />
              <span>{profile.label}</span>
            </button>
          );
        })}
        <span className="profile-selector-summary">
          {enabledBuiltinIds.length} Montessori · {approvedFamilyCount} familiares activos
        </span>
      </div>

      {/* Inline creator when opened */}
      {creatorKind && (
        <FamilyGameCreator
          initialKind={creatorKind}
          editingGame={editingGame}
          profiles={profiles}
          defaultProfileId={selectedProfile.id}
          videos={videos}
          onSave={(input) => {
            onSaveFamilyGame(input);
            closeCreator();
          }}
          onCancel={closeCreator}
        />
      )}

      {/* SECTION 1: FAMILY GAMES WORKSHOP */}
      <div className="games-section-block">
        <div className="games-section-head">
          <div>
            <h3>Taller de juegos de la familia</h3>
            <p className="field-hint">
              Crea juegos a tu medida sobre los videos que ven o temas cotidianos de casa.
            </p>
          </div>
          <div className="quick-template-btns">
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => openNewCreator("quiz")}
            >
              <ListChecks size={16} weight="duotone" aria-hidden="true" />
              + Preguntas
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => openNewCreator("pairs")}
            >
              <LinkSimple size={16} weight="duotone" aria-hidden="true" />
              + Parejas
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => openNewCreator("baskets")}
            >
              <Basket size={16} weight="duotone" aria-hidden="true" />
              + 2 canastas
            </button>
          </div>
        </div>

        <ul className="family-games-grid">
          {familyGames.map((game) => {
            const approved = game.profileIds.includes(selectedProfile.id);
            const linkedTitle = game.relatedVideoId
              ? videoTitleMap.get(game.relatedVideoId)
              : undefined;

            return (
              <li
                key={game.id}
                className={`family-game-card${approved ? " family-game-card--approved" : ""}`}
              >
                <div className="family-game-card-top">
                  <span className="game-kind-pill">
                    <Sparkle size={14} weight="duotone" aria-hidden="true" />
                    {KIND_LABELS[game.kind]}
                  </span>
                  <span className="game-count-tag">{countLabel(game)}</span>
                </div>

                <h4>{game.title}</h4>
                {game.description && (
                  <p className="family-game-desc">{game.description}</p>
                )}
                {linkedTitle && (
                  <p className="family-game-linked">Video: {linkedTitle}</p>
                )}

                <div className="family-game-actions">
                  <button
                    type="button"
                    className={approved ? "btn-approved btn-sm" : "btn-primary btn-sm"}
                    aria-pressed={approved}
                    onClick={() => onToggleFamilyGameApproval(game.id, !approved)}
                  >
                    <CheckCircle
                      size={16}
                      weight={approved ? "fill" : "duotone"}
                      aria-hidden="true"
                    />
                    {approved ? `Activo para ${selectedProfile.label}` : `Activar para ${selectedProfile.label}`}
                  </button>

                  <div className="family-game-secondary-actions">
                    <button
                      type="button"
                      className="btn-ghost btn-sm"
                      onClick={() => onPreviewFamilyGame(game)}
                    >
                      <Play size={15} weight="duotone" aria-hidden="true" />
                      Probar
                    </button>
                    <button
                      type="button"
                      className="btn-ghost btn-sm"
                      onClick={() => openEditCreator(game)}
                    >
                      <PencilSimple size={15} weight="duotone" aria-hidden="true" />
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn-ghost btn-sm"
                      aria-label={`Eliminar ${game.title}`}
                      onClick={() => onDeleteFamilyGame(game.id)}
                    >
                      <Trash size={15} weight="duotone" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* SECTION 2: BUILT-IN MONTESSORI GAMES CATALOG */}
      <div className="games-section-block">
        <div className="games-section-head">
          <div>
            <h3>Catálogo Montessori de Miralú ({MONTESSORI_GAME_CATALOG.length})</h3>
            <p className="field-hint">
              Activa o pausa cualquier actividad para {selectedProfile.label}. Solo verá las que
              dejes encendidas.
            </p>
          </div>
        </div>

        <ul className="builtin-games-grid">
          {MONTESSORI_GAME_CATALOG.map((game) => {
            const enabled = enabledSet.has(game.id);
            return (
              <li
                key={game.id}
                className={`builtin-game-row${enabled ? "" : " builtin-game-row--paused"}`}
              >
                <div className="builtin-game-info">
                  <span className="builtin-game-area">{game.area}</span>
                  <strong>{game.title}</strong>
                  <p>{game.subtitle}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={`${enabled ? "Desactivar" : "Activar"} ${game.title} para ${selectedProfile.label}`}
                  className={`calm-switch${enabled ? " calm-switch--on" : ""}`}
                  onClick={() => onToggleBuiltinGame(game.id, !enabled)}
                >
                  <span className="calm-switch-thumb" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
