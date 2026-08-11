"use client";

import Script from "next/script";
import { useState } from "react";

export const eventVideo = {
  mode: "instagram" as "instagram" | "local",
  instagramUrl: "https://www.instagram.com/reel/Db3ZQ5uFI4l/",
  localSrc: "/videos/presentation-gardiennes-liberte-2026.mp4",
  poster: "/images/video-poster.webp",
};

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

type LoadState = "idle" | "loading" | "ready" | "error";

function processInstagramEmbeds(): boolean {
  try {
    if (!window.instgrm?.Embeds?.process) {
      return false;
    }
    window.instgrm.Embeds.process();
    return true;
  } catch {
    return false;
  }
}

export default function InstagramReel() {
  const [loadState, setLoadState] = useState<LoadState>("idle");

  if (eventVideo.mode === "local") {
    return (
      <div className="video-frame video-frame--local">
        <video
          controls
          playsInline
          preload="metadata"
          poster={eventVideo.poster}
          aria-label="Vidéo de présentation de l’événement Les Gardiennes de la Liberté"
        >
          <source src={eventVideo.localSrc} type="video/mp4" />
          Votre navigateur ne permet pas de lire cette vidéo.
        </video>
      </div>
    );
  }

  if (loadState === "error") {
    return (
      <div
        className="video-frame"
        role="region"
        aria-label="Vidéo de présentation indisponible"
      >
        <div className="video-fallback">
          <p>La vidéo ne peut pas être affichée directement ici.</p>
          <a
            className="video-play-button"
            href={eventVideo.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            Regarder la vidéo sur Instagram
          </a>
        </div>
      </div>
    );
  }

  if (loadState === "idle") {
    return (
      <div
        className="video-frame"
        role="region"
        aria-label="Présentation vidéo de l’événement"
      >
        <div className="video-consent">
          <p className="video-consent__kicker">Présentation vidéo</p>
          <p className="video-consent__text">
            Découvrez l’événement en quelques instants.
          </p>
          <button
            type="button"
            className="video-play-button"
            aria-label="Lire la vidéo de présentation de l’événement"
            onClick={() => setLoadState("loading")}
          >
            <span className="video-play-icon" aria-hidden="true" />
            Lire la vidéo
          </button>
          <p className="video-consent__note">
            La lecture charge un contenu hébergé par Instagram.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="video-frame video-frame--embed"
      role="region"
      aria-label="Vidéo de présentation de l’événement"
    >
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={eventVideo.instagramUrl}
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: 0,
          borderRadius: 0,
          margin: 0,
          maxWidth: "100%",
          minWidth: 0,
          padding: 0,
          width: "100%",
        }}
      >
        <a href={eventVideo.instagramUrl} target="_blank" rel="noreferrer">
          Voir le Reel sur Instagram
        </a>
      </blockquote>

      <Script
        src="https://www.instagram.com/embed.js"
        strategy="afterInteractive"
        onLoad={() => {
          const ok = processInstagramEmbeds();
          setLoadState(ok ? "ready" : "error");
        }}
        onError={() => setLoadState("error")}
      />

      {loadState === "loading" ? (
        <p className="video-loading" aria-live="polite">
          Chargement de la vidéo…
        </p>
      ) : null}
    </div>
  );
}
