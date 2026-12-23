import { useEffect, useReducer, useRef, useState } from "react";
import { ArrowSquareOut, CheckCircle, PaintBrush, PuzzlePiece } from "@phosphor-icons/react";
import type { SampleItem } from "../library-controller";
import { activityIsVisible, transitionPlayback } from "../playback-state";

export interface VideoPlayerProps {
  item: SampleItem;
  context: "adult" | "child";
  onRequestExternalUrl?: (url: string) => void;
  onPlaybackComplete?: () => void;
  relatedGame?: { title: string; onPlay(): void };
}

export function VideoPlayer({
  item,
  context,
  onRequestExternalUrl,
  onPlaybackComplete,
  relatedGame,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackStatus, dispatch] = useReducer(transitionPlayback, "ready");
  const [youtubeFinished, setYoutubeFinished] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  if (item.sourceKind === "youtube") {
    return (
      <div className={`local-player local-player--${context}`}>
        <div className="video-frame video-frame--embed">
          <iframe
            className="youtube-embed"
            src={item.videoUrl}
            title={`${context === "adult" ? "Vista previa adulta" : "Video infantil"}: ${item.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        {context === "child" && (
          <div className="youtube-child-controls">
            {!youtubeFinished && (
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={() => {
                  setYoutubeFinished(true);
                  onPlaybackComplete?.();
                }}
              >
                <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                ¡Ya terminé de verlo!
              </button>
            )}
            {item.externalUrl && onRequestExternalUrl && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onRequestExternalUrl(item.externalUrl!)}
              >
                <ArrowSquareOut size={18} weight="duotone" aria-hidden="true" />
                Abrir en YouTube (adultos)
              </button>
            )}
          </div>
        )}
        {context === "child" && youtubeFinished && (
          <div className="activity-celebration" role="status" aria-live="polite">
            <div className="activity-celebration-icon" aria-hidden="true">
              <PaintBrush size={28} weight="duotone" />
            </div>
            <div>
              <p className="activity-celebration-kicker">¡Hora de crear sin pantalla!</p>
              <p className="activity-celebration-text">
                <strong>Actividad sin pantalla:</strong> {item.activityPrompt}
              </p>
              {relatedGame && (
                <button
                  type="button"
                  className="btn-warm related-game-cta"
                  onClick={relatedGame.onPlay}
                >
                  <PuzzlePiece size={20} weight="duotone" aria-hidden="true" />
                  Jugar: {relatedGame.title}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`local-player local-player--${context}`}>
      <div className="video-frame">
        <video
          ref={videoRef}
          className="local-video"
          src={item.videoUrl}
          poster={item.coverImageUrl}
          controls
          playsInline
          preload="metadata"
          aria-label={`${context === "adult" ? "Vista previa adulta" : "Video infantil"}: ${item.title}`}
          onPlay={() => dispatch("play")}
          onEnded={() => {
            dispatch("ended");
            onPlaybackComplete?.();
          }}
          onError={() => dispatch("error")}
        />
      </div>
      {playbackStatus === "error" && (
        <p className="feedback feedback--error" role="alert">
          {context === "adult"
            ? "No se pudo cargar esta vista previa local."
            : "No se pudo reproducir este video. La actividad no se marca como completada."}
        </p>
      )}
      {context === "child" && activityIsVisible(playbackStatus) && (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <PaintBrush size={28} weight="duotone" />
          </div>
          <div>
            <p className="activity-celebration-kicker">¡Hora de crear sin pantalla!</p>
            <p className="activity-celebration-text">
              <strong>Actividad sin pantalla:</strong> {item.activityPrompt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
