"use client";
import { useEffect, useRef, useState } from "react";
import { reviews, worries } from "@/lib/content";

const list = worries.flatMap(([, ids], w) => ids.map((id) => ({ id, w })));

/** One review, split into words that rise in turn, with the part that matters marked. */
function Said({ id }: { id: string }) {
  const { text, key } = reviews[id];
  const at = text.indexOf(key);
  let n = 0;
  const words = (s: string) => s.split(/(\s+)/).map((w) => (w.trim() ? <span key={n} className="said-word" style={{ ["--i" as string]: n++ }}>{w}</span> : w));
  const before = words(`\u201c${text.slice(0, at)}`);
  const marked = words(key);
  const end = n;
  return <>{before}<mark style={{ ["--i" as string]: end }}>{marked}</mark>{words(`${text.slice(at + key.length)}\u201d`)}</>;
}

/** Pick a worry and hear from someone who had it. All reviews stay in the page; one shows at a time. */
export default function Voices() {
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState<"" | "wait" | "live">("");
  const stage = useRef<HTMLDivElement>(null);
  const from = useRef(0);
  const step = (d: number) => setOn((i) => (i + d + list.length) % list.length);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting ? "live" : "wait");
      if (e.isIntersecting) io.disconnect();
    }, { rootMargin: "0px 0px -25% 0px" });
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);
  const { id, w } = list[on];
  return (
    <div className="voices" data-seen={seen || undefined}>
      <div className="worries" role="group" aria-label="What worries you?">
        {worries.map(([name, ids], i) => (
          <button key={name} type="button" aria-pressed={i === w} onClick={(e) => {
            setOn(list.findIndex((x) => x.w === i));
            const row = e.currentTarget.parentElement!;
            row.scrollTo({ left: e.currentTarget.offsetLeft - 20, behavior: "smooth" });
          }}>
            {name}<span className="sr-only">, {ids.length} {ids.length === 1 ? "review" : "reviews"}</span>
          </button>
        ))}
      </div>
      <div className="voices-main">
        <div
          className="voices-stage" ref={stage} aria-live="polite"
          onTouchStart={(e) => { from.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - from.current; if (Math.abs(d) > 60) step(d < 0 ? 1 : -1); }}
        >
          {list.map((v) => (
            <figure key={v.id} data-on={v.id === id || undefined} data-long={reviews[v.id].text.length > 150 || undefined}>
              <blockquote><Said id={v.id} /></blockquote>
              <figcaption className="soft">{reviews[v.id].by}, {reviews[v.id].from}. Fiverr review.</figcaption>
            </figure>
          ))}
        </div>
        <div className="voices-nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous review">←</button>
          <button type="button" onClick={() => step(1)} aria-label="Next review">→</button>
          <span className="voices-dots" aria-hidden="true">{list.map((v, i) => v.w === w && <i key={v.id} data-on={i === on || undefined} />)}</span>
        </div>
      </div>
    </div>
  );
}
