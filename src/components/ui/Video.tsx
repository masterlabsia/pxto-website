import type { PxtoVideo } from "@/content/schemas";

/**
 * Project demonstration only (DESIGN_SYSTEM, Video). Never autoplays, and
 * `preload="none"` means only the poster is fetched until someone presses play.
 *
 * Videos ship without an audio track, so there is nothing to caption. A video
 * with speech needs a captions track before it can use this component.
 */
export function Video({ video }: { video: PxtoVideo }) {
  return (
    <video
      controls
      muted
      playsInline
      preload="none"
      poster={video.poster.src}
      width={video.poster.width}
      height={video.poster.height}
      aria-label={video.description}
      // Focus lands on the native controls inside the player, so :focus-visible
      // never matches the element itself.
      className="aspect-square w-full border border-rule bg-ground-subtle object-cover object-bottom outline-offset-2 outline-accent focus-within:outline-2"
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
