import { useEffect, useRef, useState } from "react";
import { ArrowLeft, PlayCircle, Sun } from "@phosphor-icons/react";
import {
  VIDEO_CATEGORIES,
  type VideoCategory,
  type VideoCategoryOption,
} from "../catalog-repository";
import type { FamilyGame } from "../games-repository";
import type { SampleItem } from "../library-controller";
import { VideoCover } from "../VideoCover";
import { HorizontalShelf } from "./HorizontalShelf";
import { VideoPlayer } from "./VideoPlayer";

export interface ChildLibraryProps {
  profileId: string;
  profileLabel: string;
  items: readonly SampleItem[];
  categories?: readonly VideoCategoryOption[];
  approvedFamilyGames?: readonly FamilyGame[];
  readError?: string | null;
  onRequestExternalUrl?: (url: string) => void;
  onVideoCompleted?: (item: SampleItem) => void;
  onOpenRelatedGame?: (game: FamilyGame) => void;
}

export function ChildLibrary({
  profileId,
  profileLabel,
  items,
  categories = VIDEO_CATEGORIES,
  approvedFamilyGames = [],
  readError = null,
  onRequestExternalUrl,
  onVideoCompleted,
  onOpenRelatedGame,
}: ChildLibraryProps) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory | "all">("all");
  const libraryHeading = useRef<HTMLHeadingElement>(null);
  const playerHeading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const restoreFocus = useRef(false);
  const playableItems = items.filter((item) => item.videoUrl);
  const availableCategories = categories.filter((cat) =>
    playableItems.some((item) => item.category === cat.id),
  );
  const showCategoryTabs = playableItems.length >= 3 && availableCategories.length >= 2;
  const visibleItems =
    showCategoryTabs && selectedCategory !== "all"
      ? playableItems.filter((item) => item.category === selectedCategory)
      : playableItems;
  const activeItem = readError
    ? undefined
    : playableItems.find((item) => item.id === selectedItemId);

  useEffect(() => {
    if (selectedItemId && !activeItem) {
      setSelectedItemId(null);
      opener.current = null;
      libraryHeading.current?.focus({ preventScroll: true });
      return;
    }
    if (activeItem) {
      playerHeading.current?.focus({ preventScroll: true });
      return;
    }
    if (restoreFocus.current) {
      if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
      else libraryHeading.current?.focus({ preventScroll: true });
      opener.current = null;
      restoreFocus.current = false;
    }
  }, [activeItem?.id, selectedItemId]);

  return (
    <section className="child-library" aria-labelledby="child-library-title">
      {!activeItem && (
        <div className="child-hero">
          <h2 id="child-library-title" ref={libraryHeading} tabIndex={-1}>
            Biblioteca aprobada de {profileLabel}
          </h2>
          <p className="child-subtitle">
            Elige una portada para comenzar.
          </p>
        </div>
      )}
      {readError ? (
        <p className="feedback feedback--error" role="alert">{readError}</p>
      ) : (
        <>
          {playableItems.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-art" aria-hidden="true">
                <Sun size={36} weight="duotone" />
              </div>
              <p className="empty-state">No hay videos aprobados para este perfil.</p>
              <p className="empty-state-hint">
                Pide a un adulto que elija tus videos favoritos desde el catálogo familiar.
              </p>
            </div>
          ) : (
            <>
              {showCategoryTabs && !activeItem && (
                <div className="child-category-bar" role="group" aria-label="Categorías de videos">
                  <button
                    type="button"
                    className={`category-pill${selectedCategory === "all" ? " category-pill--active" : ""}`}
                    aria-pressed={selectedCategory === "all"}
                    onClick={() => setSelectedCategory("all")}
                  >
                    Todos
                  </button>
                  {availableCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`category-pill${selectedCategory === cat.id ? " category-pill--active" : ""}`}
                      aria-pressed={selectedCategory === cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              )}
              {!activeItem && (
                <HorizontalShelf ariaLabel="Videos aprobados" showArrows={false}>
                  <ul className="child-shelf child-card-list shelf-list">
                    {visibleItems.map((item) => (
                  <li className="child-card-item" key={item.id}>
                    <button
                      type="button"
                      className="child-video-card"
                      aria-label={`Ver video: ${item.title}`}
                      onClick={(event) => {
                        opener.current = event.currentTarget;
                        setSelectedItemId(item.id);
                      }}
                    >
                      <div className="child-card-cover-wrap">
                        <VideoCover
                          itemId={item.id}
                          theme={item.coverTheme}
                          coverImageUrl={item.coverImageUrl}
                        />
                      </div>
                      <span className="child-card-body">
                        {item.seriesTitle && (
                          <span className="series-chip">
                            {item.seriesTitle}
                            {item.episodeNumber !== undefined ? ` · Cap. ${item.episodeNumber}` : ""}
                          </span>
                        )}
                        <span className="child-card-title">{item.title}</span>
                        <span className="child-play-pill">
                          <PlayCircle size={24} weight="fill" aria-hidden="true" />
                          Ver video
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
                  </ul>
                </HorizontalShelf>
              )}
            </>
          )}
          {activeItem && (
            <div className="child-player-view">
              <div className="child-player-header">
                <button
                  type="button"
                  className="back-to-library"
                  onClick={() => {
                    restoreFocus.current = true;
                    setSelectedItemId(null);
                  }}
                >
                  <ArrowLeft size={22} weight="bold" aria-hidden="true" />
                  Volver a los videos
                </button>
                <h3 ref={playerHeading} tabIndex={-1}>{activeItem.title}</h3>
              </div>
              <VideoPlayer
                key={`${profileId}:${activeItem.id}`}
                item={activeItem}
                context="child"
                onRequestExternalUrl={onRequestExternalUrl}
                onPlaybackComplete={() => onVideoCompleted?.(activeItem)}
                relatedGame={(() => {
                  if (!onOpenRelatedGame) return undefined;
                  const match = approvedFamilyGames.find(
                    (g) => g.relatedVideoId === activeItem.id,
                  );
                  return match
                    ? { title: match.title, onPlay: () => onOpenRelatedGame(match) }
                    : undefined;
                })()}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
