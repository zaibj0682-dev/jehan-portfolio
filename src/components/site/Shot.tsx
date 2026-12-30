"use client";
import { useRef } from "react";
import type { Shot as ShotType } from "@/lib/projects";

/** A real website in a window that ends at a clean break. Long pages scroll inside it while the mouse is over them. */
export default function Shot({ shot, eager }: { shot: ShotType; eager?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const move = (over: boolean) => {
    if (!shot.cut || !img.current || !frame.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const room = Math.min(img.current.offsetHeight - frame.current.offsetHeight, frame.current.offsetHeight * 2);
    img.current.style.transition = `transform ${over ? 5 : 0.9}s ${over ? "linear 0.25s" : "cubic-bezier(0.2, 0.7, 0.2, 1)"}`;
    img.current.style.transform = over ? `translateY(${-room}px)` : "none";
  };
  return (
    <div className="piece-shot" data-full={shot.full || undefined} style={{ aspectRatio: `${shot.w} / ${shot.cut ?? shot.h}` }} ref={frame} onPointerEnter={() => move(true)} onPointerLeave={() => move(false)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} src={shot.src} width={shot.w} height={shot.h} alt={shot.alt} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}
