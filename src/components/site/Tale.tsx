"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";

// `to` is how far down its own page the phone scrolls during the step, as a share of the page's height.
const steps = [
  { site: "panel-m", h: 16011 / 585, to: 0.075, alt: "A solar repair website on a phone", field: "#e6f32b", ink: "#101204",
    title: "Saturday, 7:10 pm. You're at dinner.", body: "Someone's solar panels have stopped working. They search on Google, find a repair company and ask for a free quote." },
  { site: "bliss-m", h: 3400 / 780, to: 0.4, alt: "A massage spa website on a phone", field: "#3a2616", ink: "#f8ead9",
    title: "9:25 pm. You're watching a film.", body: "Someone's back has been hurting all week. They saw a local spa on Instagram, so they look around and tap Book Online." },
  { site: "penguin-m", h: 4600 / 780, to: 0.42, alt: "An online gift card store on a phone", field: "#3b1fa8", ink: "#f1edff",
    title: "11:50 pm. You're asleep.", body: "Someone has forgotten a birthday. They remember a shop that emailed last week, and buy a gift card." },
  { field: "#ffffff", ink: "#0e0f10",
    title: "Sunday morning. Work came in while you were off.", body: "A quote request, a booking and a sale. The website was ready. Google, Instagram and one email brought people to it." },
];
const news = [
  ["New quote request", "Solar panels not working", "7:16 pm"],
  ["New booking", "Thai massage, Tuesday", "9:31 pm"],
  ["New order", "Gift card, paid", "11:54 pm"],
];
const n = steps.length;

function Screen({ step, i, on, p }: { step: (typeof steps)[number]; i: number; on: number; p: MotionValue<number> }) {
  const y = useTransform(p, (v) => {
    const t = Math.min(1, Math.max(0, (v * n - i - 0.25) / 0.6));
    return `${-100 * (step.to ?? 0) * t * t * (3 - 2 * t)}%`;
  });
  return (
    <div className="phone-page" data-state={i === on ? "on" : i < on ? "past" : "next"} aria-hidden={i !== on}>
      {step.site ? (
        <motion.img src={`/images/sites/${step.site}.webp`} width={390} height={Math.round(390 * (step.h ?? 1))} alt={step.alt} style={{ y }} loading="lazy" />
      ) : (
        <div className="phone-news">
          <p className="phone-time">8:30</p>
          <p style={{ textAlign: "center", marginBottom: 28 }}>Sunday</p>
          {news.map(([title, body, time]) => (
            <div key={title} className="phone-note">
              <strong>{title}</strong>
              <span className="small">{time}</span>
              <span>{body}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** One evening, three client websites: each brings in work while the owner is off. */
export default function Tale() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setOn(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));

  return (
    <section ref={ref} className="tale" id="story" style={{ backgroundColor: steps[on].field, color: steps[on].ink }}>
      <div className="tale-stage">
        <div className="wrap">
          <div className="tale-steps">
            {steps.map((s, i) => (
              <div key={s.title} className="tale-step" data-on={i === on} aria-hidden={i !== on}>
                <h2 className="d2">{s.title}</h2>
                <p className="t1">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="phone">
            <div className="phone-screen">
              {steps.map((s, i) => <Screen key={s.title} step={s} i={i} on={on} p={scrollYProgress} />)}
            </div>
          </div>
          <p className="tale-note small">The websites are real. The evening is an example.</p>
        </div>
      </div>
    </section>
  );
}
