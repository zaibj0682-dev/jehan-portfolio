"use client";
import { useEffect, useRef } from "react";
import type { IconName } from "@/lib/icons";

/* One set, drawn on a 48 grid: an ink line, one yellow part (.y), and one small movement that shows what the thing does. Every movement ends where it began, so a still icon is a finished icon. */
const art: Record<IconName, React.ReactNode> = {
  mail: <><path d="M5 14h34v25H5z" /><path d="M5 15l17 13 17-13" /><circle className="y i-pop" cx="39" cy="13" r="6" /></>,
  pin: <><path d="M14 42h20" /><path className="y i-hop" d="M24 37c-8-9-12-14-12-20a12 12 0 0 1 24 0c0 6-4 11-12 20z" /><circle className="i-hop" cx="24" cy="17" r="4" /></>,
  search: <><path d="M6 12h12M6 22h8M6 32h12M6 42h22" /><g className="i-scan"><circle className="y" cx="29" cy="20" r="10" /><path d="M36.500 27.500L43 34" /></g></>,
  heart: <><path d="M12 4h24v40H12z" /><path d="M21 39h6" /><path className="y i-beat" d="M24 28c-5-4-7-6-7-9a3.700 3.700 0 0 1 7-1.500A3.700 3.700 0 0 1 31 19c0 3-2 5-7 9z" /></>,
  horn: <><path className="y i-tilt" d="M8 19v10h7l15 9V10l-15 9z" /><path className="i-wave" d="M35 19a8 8 0 0 1 0 10M39 13a16 16 0 0 1 0 22" /></>,
  picture: <><path d="M6 8h36v32H6z" /><circle className="y i-rise" cx="31" cy="18" r="4.500" /><path d="M6 35l11-12 9 10 5-5 11 10" /></>,
  calendar: <><path d="M7 10h34v31H7zM7 19h34M16 5v9M32 5v9" /><path className="y i-pop" d="M17 24h14v12H17z" /><path className="i-draw" pathLength="1" d="M20 30l3 3 5-6" /></>,
  loop: <><g className="i-turn"><path d="M40 21A16.500 16.500 0 0 0 10 16M8 27a16.500 16.500 0 0 0 30 5" /><path d="M9 7v10h10M39 41V31H29" /></g><circle className="y" cx="24" cy="24" r="5" /></>,
  chat: <><path d="M6 8h36v26H22l-9 8v-8H6z" /><circle className="y i-dot" cx="15" cy="21" r="3" /><circle className="y i-dot" cx="24" cy="21" r="3" /><circle className="y i-dot" cx="33" cy="21" r="3" /></>,
  bag: <><path className="i-hop" d="M16 17v-4a8 8 0 0 1 16 0v4" /><path className="y" d="M9 17h30l2 26H7z" /><path className="i-draw" pathLength="1" d="M17 30l5 5 9-10" /></>,
  switch: <><path d="M5 8h38v32H5zM5 16h38" /><rect x="13" y="22" width="22" height="12" rx="6" /><circle className="y i-flip" cx="29" cy="28" r="6" /></>,
  shield: <><path className="y i-pop" d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" /><path className="i-draw" pathLength="1" d="M16 24l6 6 11-12" /></>,
  tool: <><path d="M8 42h20" /><g className="i-crank"><path className="y" d="M29.400 12.600a2 2 0 0 0 0 2.800l3.200 3.200a2 2 0 0 0 2.800 0l7-7a11.500 11.500 0 0 1-15.300 15.300L14.500 39.500a4.200 4.200 0 0 1-6-6L21 21A11.500 11.500 0 0 1 36.400 5.600z" /></g></>,
  bars: <><path d="M5 42h38" /><path className="i-grow" d="M9 42V30h7v12" /><path className="i-grow" d="M20.500 42V21h7v21" /><path className="y i-grow" d="M32 42V9h7v33" /></>,
  move: <><path d="M26 8h17v32H26M26 8v9M26 31v9" /><path className="y i-slide" d="M5 20h16v-6l12 10-12 10v-6H5z" /></>,
  site: <><path d="M5 8h38v32H5zM5 16h38" /><path className="y i-unroll" d="M11 22h14v12H11z" /><path className="i-write" d="M30 23h8M30 29h8" /></>,
  pencil: <><path d="M6 42h36" /><path className="y i-sketch" d="M11 36l2-9L33 7l7 7-20 20z" /></>,
  tap: <><path d="M5 8h38v24H5z" /><path className="i-wave" d="M17 21a7 7 0 0 1 14 0" /><path className="y i-press" d="M20 20l17 9-7 2.500L26 39z" /></>,
  plane: <><path className="i-write" d="M4 32h9M7 39h11" /><g className="i-fly"><path className="y" d="M44 7L6 21l14 6 6 14z" /><path d="M44 7L20 27" /></g></>,
  compass: <><circle cx="24" cy="24" r="18" /><path className="y i-needle" d="M33 15l-5 13-13 5 5-13z" /></>,
  eye: <><path d="M4 24c6-9 12-13 20-13s14 4 20 13c-6 9-12 13-20 13S10 33 4 24z" /><circle className="y i-look" cx="24" cy="24" r="7" /></>,
  key: <g className="i-unlock"><circle className="y" cx="15" cy="24" r="9" /><path d="M24 24h19v8M35 24v6" /></g>,
  tag: <g className="i-tilt"><path className="y" d="M5 24L24 5h18v18L23 42z" /><circle cx="34" cy="14" r="2.500" /></g>,
};

/** Moves once when it comes into view, and again when someone points at the link it belongs to. Decoration for screen readers, so the words beside it must say the same. */
export default function Icon({ name, size = 48 }: { name: IconName; size?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const play = () => { delete el.dataset.go; void el.getBoundingClientRect(); el.dataset.go = ""; };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.9 });
    io.observe(el);
    const host = el.closest("a, button, summary, .door");
    const over = (e: Event) => { if ((e as PointerEvent).pointerType === "mouse") play(); };
    host?.addEventListener("pointerenter", over);
    return () => { io.disconnect(); host?.removeEventListener("pointerenter", over); };
  }, []);
  return <svg ref={ref} className="ico" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">{art[name]}</svg>;
}
