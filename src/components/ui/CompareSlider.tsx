"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/16/solid";
import type { PxtoComparison } from "@/content/schemas";

const KEY_STEP = 5;
const SIZES = "(min-width: 1200px) 1136px, 100vw";

/**
 * Before and after of the same frame, revealed by dragging a divider.
 *
 * The control is a native range input stretched over the frame, so mouse, touch
 * and keyboard work without pointer handling here. `touch-pan-y` keeps vertical
 * page scroll alive when a finger starts on the image.
 *
 * Both images must share size and framing, otherwise the room jumps while
 * dragging. Without JavaScript the frame stays split in half.
 */
export function CompareSlider({ comparison }: { comparison: PxtoComparison }) {
  const [position, setPosition] = useState(50);
  const { before, after } = comparison;

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    const delta =
      event.key === "ArrowRight" || event.key === "ArrowUp"
        ? KEY_STEP
        : event.key === "ArrowLeft" || event.key === "ArrowDown"
          ? -KEY_STEP
          : 0;
    if (delta === 0) return;
    event.preventDefault();
    setPosition((p) => Math.min(100, Math.max(0, p + delta)));
  }

  return (
    <figure>
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-rule bg-ground-subtle outline-offset-2 outline-accent has-[:focus-visible]:outline-2 md:aspect-[2/1]">
        <Image src={before.src} alt={before.alt} fill priority sizes={SIZES} className="object-cover" />
        <Image
          src={after.src}
          alt={after.alt}
          fill
          priority
          sizes={SIZES}
          className="object-cover"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ground"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-rule-strong bg-ground text-ink">
            <ChevronLeftIcon className="size-4" />
            <ChevronRightIcon className="size-4" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={position}
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
          onKeyDown={onKeyDown}
          aria-label="Comparar antes e depois"
          aria-valuetext={`${Math.round(position)}% da foto original visível`}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-3 flex justify-between gap-4 text-xs text-ink-secondary">
        <span>Antes: {before.caption}</span>
        <span className="text-right">Depois: {after.caption}</span>
      </figcaption>
    </figure>
  );
}
