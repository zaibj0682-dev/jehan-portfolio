"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const steps = [
  ["You send a message", "A few lines is plenty. I usually reply within the hour."],
  ["We agree a plan and a price", "You know what goes where, and what it costs, before I build anything."],
  ["You see a first draft", "Usually within five days of getting what I need. Then you tell me what to change."],
  ["It goes live", "On your own domain, and just as good on a phone. The website is yours."],
];
const n = steps.length;

// Where things sit on the real page, in % of the picture, so the plan lines up with the finished website.
const wide = [[9, 3, 6, 3.6], [30, 4, 16, 2], [82, 2, 9.6, 5.6, 1], [8.3, 23.4, 17, 4, 1], [8.3, 31, 29, 6.4], [8.3, 40, 24, 6.4], [8.3, 48.6, 30, 6.4], [8.3, 60, 31, 1.8], [8.3, 64, 27, 1.8], [8.3, 70.8, 13, 6.2, 1], [22.2, 70.8, 12.7, 6.2, 1], [8.3, 86, 6.6, 3.4], [19.2, 86, 5.4, 3.4], [30, 86, 4, 3.4], [62, 20, 21, 80]];
const tall = [[8, 4, 21, 4], [86, 5, 6, 3], [19, 18.5, 62, 5, 1], [20, 28, 61, 5], [25, 34.6, 50, 5], [18, 41, 64, 5], [12, 51, 76, 1.8], [6, 55.4, 88, 1.8], [37, 59.6, 26, 1.8], [5, 67.4, 90, 8, 1], [5, 77.6, 90, 8, 1]];
const Plan = ({ at, name }: { at: number[][]; name: string }) => (
  <div className={`make-plan ${name}`}>
    {at.map(([x, y, w, h, round], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, borderRadius: round ? 99 : 3, transitionDelay: `${i * 45}ms` }} />)}
  </div>
);
const Picture = ({ alt = "" }: { alt?: string }) => (
  <picture>
    <source media="(max-width: 599px)" srcSet="/images/sites/lotus-m.webp" />
    <img src="/images/sites/lotus.webp" alt={alt} loading="lazy" />
  </picture>
);

/** A real client website goes from a message, to a plan, to a draft, to the finished thing as you scroll. */
export default function Make() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(p, "change", (v) => setOn(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));
  const draft = useTransform(p, (v) => `inset(0 0 ${100 - 100 * clamp((v - 0.5) / 0.13)}% 0)`);
  const colour = useTransform(p, (v) => `inset(0 ${100 - 100 * clamp((v - 0.72) / 0.12)}% 0 0)`);
  const edge = useTransform(p, (v) => `${100 * clamp((v - 0.72) / 0.12)}%`);

  const edgeOn = useTransform(p, (v) => (v > 0.72 && v < 0.84 ? 1 : 0));

  return (
    <section ref={ref} className="make" id="how" data-step={on}>
      <div className="make-stage">
        <div className="wrap">
          <div className="make-words">
            <h2 className="d2">Watch one being made.</h2>
            <ol>
              {steps.map(([t, b], i) => (
                <li key={t} data-on={i === on || undefined} data-done={i < on || undefined}>
                  <h3 className="t2">{t}</h3>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
            <p className="small make-note">This is a real website I made for a company that sells software to nail salons.</p>
          </div>
          <div className="make-scene">
            <div className="make-window">
              <p className="film-address">{on === n - 1 ? "The finished website" : on === 2 ? "First draft" : on === 1 ? "The plan" : "An example conversation"}</p>
              <div className="make-view">
                <Plan at={wide} name="is-wide" />
                <Plan at={tall} name="is-tall" />
                <motion.div className="make-draft" style={{ clipPath: draft }} aria-hidden><Picture /></motion.div>
                <motion.div className="make-colour" style={{ clipPath: colour }}><Picture alt="The finished website for a company that sells software to nail salons" /></motion.div>
                <motion.i className="make-edge" style={{ left: edge, opacity: edgeOn }} aria-hidden />
                <div className="make-chat">
                  <p>Hi Jehan. I have an idea for nail salon software, but no words and no pictures. Can you make the website?</p>
                  <p>Yes. Tell me what it does and who it&apos;s for. I&apos;ll take care of the words, the pictures and the rest.</p>
                </div>
              </div>
            </div>
            <div className="make-phone" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sites/lotus-m.webp" alt="" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
