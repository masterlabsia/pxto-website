import type { PxtoVideo } from "@/content/schemas";
import { cn } from "@/lib/cn";

/**
 * Project demonstration only (DESIGN_SYSTEM, Video). Never autoplays, and
 * `preload="none"` means only the poster is fetched until someone presses play.
 *
 * Sound is only available when there is a captions track. Silent demos have
 * nothing to caption and stay muted. A portrait poster gets a portrait frame,
 * capped in width so the player fits on a desktop screen.
 */
export function Video({ video }: { video: PxtoVideo }) {
  const portrait = video.poster.height > video.poster.width;

  const shared = {
    controls: true,
    playsInline: true,
    preload: "none",
    poster: video.poster.src,
    width: video.poster.width,
    height: video.poster.height,
    "aria-label": video.description,
    // Focus lands on the native controls inside the player, so :focus-visible
    // never matches the element itself.
    className: cn(
      "w-full border border-rule bg-ground-subtle object-cover object-bottom outline-offset-2 outline-accent focus-within:outline-2",
      portrait ? "aspect-9/16 max-w-sm" : "aspect-square",
    ),
  };

  if (!video.captions) {
    return (
      <video {...shared} muted>
        <source src={video.src} type="video/mp4" />
      </video>
    );
  }

  return (
    <video {...shared}>
      <source src={video.src} type="video/mp4" />
      <track kind="captions" src={video.captions.src} srcLang="pt-BR" label="Português" />
    </video>
  );
}
