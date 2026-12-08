"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Lang } from "@/data/wedding";

export interface SliderPhoto {
  src: string;
  title: Record<Lang, string>;
  alt: Record<Lang, string>;
}

const STEP_MS = 4500; // one turn: a 2s slow swing, then 2.5s at rest
const SWIPE_PX = 40;

/* Where a card sits for its distance from the front one */
function place(offset: number) {
  if (offset === 0) return { transform: "translate3d(0,0,0) rotateY(0deg)", opacity: 1, zIndex: 3 };
  const side = Math.sign(offset);
  const hidden = Math.abs(offset) > 1;
  return {
    transform: `translate3d(${side * 38}%,0,-220px) rotateY(${side * -32}deg)`,
    opacity: hidden ? 0 : 0.55,
    // The card leaving the front stays above the one travelling round the back
    zIndex: side < 0 ? 2 : 1,
  };
}

/* Endless 3D carousel: photos take turns swinging from the side to the front. */
export default function PhotoSlider({
  photos,
  lang,
  blurDataURL,
  onOpen,
}: {
  photos: SliderPhoto[];
  lang: Lang;
  blurDataURL: string;
  onOpen: (index: number) => void;
}) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const count = photos.length;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (held || !visible) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % count), STEP_MS);
    return () => clearTimeout(id);
  }, [active, held, visible, count]);

  const endDrag = (x: number) => {
    setHeld(false);
    if (startX.current === null) return;
    const dx = x - startX.current;
    startX.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    swiped.current = true;
    setActive((a) => (a + (dx < 0 ? 1 : -1) + count) % count);
  };

  return (
    <div className="overflow-hidden">
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
          setHeld(true);
        }}
        onPointerUp={(e) => endDrag(e.clientX)}
        onPointerCancel={() => {
          startX.current = null;
          setHeld(false);
        }}
        onPointerLeave={(e) => endDrag(e.clientX)}
        className="relative mx-auto grid w-[68vw] max-w-[300px] touch-pan-y select-none py-2 [perspective:1000px]"
      >
        {photos.map((photo, idx) => {
          // Shortest way round the circle: 0 is front, -1 left, 1 right
          let offset = (idx - active + count) % count;
          if (offset > count / 2) offset -= count;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={(e) => {
                // Ignore the click that ends a mouse drag; keyboard clicks (detail 0) always count
                if (swiped.current && e.detail > 0) return;
                if (offset === 0) onOpen(idx);
                else setActive(idx);
              }}
              aria-current={offset === 0 ? "true" : undefined}
              style={place(offset)}
              className="temple-card col-start-1 row-start-1 overflow-hidden rounded-2xl p-2 transition-[transform,opacity] duration-[2000ms] ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] motion-reduce:transition-none"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={photo.src}
                  alt={photo.alt[lang]}
                  fill
                  sizes="(max-width: 440px) 68vw, 300px"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  draggable={false}
                  className="object-cover"
                />
              </div>
              <p className="px-2 pb-2 pt-3 text-center text-sm tracking-wide text-[#f5e2a8]">
                {photo.title[lang]}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex justify-center">
        {photos.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={photo.title[lang]}
            aria-pressed={idx === active}
            className="group flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
          >
            <span className="h-2 w-2 rounded-full border border-[#e2c885] transition-all group-aria-pressed:w-5 group-aria-pressed:bg-[#e2c885]" />
          </button>
        ))}
      </div>
    </div>
  );
}
