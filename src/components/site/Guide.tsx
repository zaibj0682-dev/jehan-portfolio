"use client";
import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import { needs, reviews } from "@/lib/content";
import { projects } from "@/lib/projects";
import Shot from "./Shot";
import Starter from "./Starter";

// Google Ads already covers paying to be seen, so the list stays short enough to read.
const all = needs.filter((n) => n.slug !== "instagram-and-facebook-ads");

/** Pick a problem in your own words; get the fix, the price and a first message to send. */
export default function Guide() {
  const [on, setOn] = useState(0);
  // On a phone the open panel above closes, so hold the tapped line where it was.
  const pick = (i: number, el: HTMLElement) => {
    const before = el.getBoundingClientRect().top;
    flushSync(() => setOn(i));
    const moved = el.getBoundingClientRect().top - before;
    if (Math.abs(moved) > 1) window.scrollTo({ top: window.scrollY + moved, behavior: "instant" });
  };
  return (
    <ul className="guide">
      {all.map((s, i) => {
        const p = projects.find((x) => x.slug === s.project);
        const r = reviews[s.review];
        return (
          <li key={s.href} data-on={i === on || undefined}>
            <button type="button" aria-expanded={i === on} aria-controls={`guide-${i}`} onClick={(e) => pick(i, e.currentTarget)}>{s.hook}</button>
            <div className="guide-panel" id={`guide-${i}`} hidden={i !== on}>
              {i === on && (
                <>
                  {p ? (
                    <div className="guide-shot" style={{ background: p.field }}><Shot shot={p.shot} eager /></div>
                  ) : (
                    <figure className="guide-quote">
                      <blockquote className="t2">&ldquo;{r.text}&rdquo;</blockquote>
                      <figcaption className="small">{r.by}, {r.from}</figcaption>
                    </figure>
                  )}
                  <div className="guide-words">
                    <div className="guide-head"><h3 className="d3">{s.name}</h3><p className="d3">{s.price}</p></div>
                    <p>{s.teaser} <Link href={s.href} className="guide-more">Read more</Link></p>
                    <Starter message={s.message} />
                  </div>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
