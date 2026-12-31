"use client";
import { useEffect, useRef } from "react";

const figures = [["5.0", "average on Fiverr"], ["2,400+", "reviews"], ["3,300+", "projects delivered"], ["2020", "the year I joined Fiverr"]];

/** Digits roll into place the first time they come into view. Without JavaScript they are simply there. */
export default function Figures() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      el.dataset.roll = e.isIntersecting ? "go" : "wait";
      if (e.isIntersecting) io.disconnect();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="figures" ref={ref}>
      {figures.map(([n, l], k) => (
        <p key={l}>
          <strong>
            <span className="sr-only">{n} </span>
            <span className="reel" aria-hidden="true">
              {[...n].map((c, i) => /\d/.test(c)
                ? <span key={i} className="digit"><span style={{ ["--to" as string]: +c, ["--wait" as string]: `${k * 110 + i * 70}ms` }}>{Array.from("0123456789", (d) => <i key={d}>{d}</i>)}</span></span>
                : <span key={i}>{c}</span>)}
            </span>
          </strong>
          <span className="soft">{l}</span>
        </p>
      ))}
    </div>
  );
}
