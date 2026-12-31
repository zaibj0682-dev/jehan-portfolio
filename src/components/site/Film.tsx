"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FIVERR } from "@/lib/content";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function Site({ name, phone, alt, address, children }: { name: string; phone: string; alt: string; address: string; children?: (img: React.ReactNode) => React.ReactNode }) {
  const img = (
    <picture>
      <source media="(max-width: 700px)" srcSet={`/images/sites/${phone}.webp`} />
      <img src={`/images/sites/${name}.webp`} alt={alt} fetchPriority={name === "panel" ? "high" : "auto"} />
    </picture>
  );
  return (
    <>
      <p className="film-address">{address}</p>
      <div className="film-view">{children ? children(img) : img}</div>
    </>
  );
}

const small = 0.6;

/** The opening: a client's real website grows out of the first screen into a large window, then scrolls. */
export default function Film() {
  const ref = useRef<HTMLElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const grow = useTransform(p, (v) => ease(clamp(v / 0.45)));
  // Functions, not ranges: Framer hands ranges to the browser's own scroll timeline, which got the fade wrong here.
  const words = useTransform(p, (v) => 1 - clamp(v / 0.13));
  const lift = useTransform(p, (v) => `${-14 * clamp(v / 0.2)}vh`);
  const scale = useTransform(grow, (g) => small + (1 - small) * g);
  const y = useTransform(grow, (g) => `calc(${(1 - g) * 62}vh - ${(1 - g) * 92}px)`);
  const left = useTransform(grow, (g) => `${-64 - g * 70}%`);
  const right = useTransform(grow, (g) => `${64 + g * 70}%`);
  const field = useTransform(grow, [0.1, 0.9], ["#ffffff", "#e6f32b"]);
  const inner = useTransform(p, (v) => {
    const el = page.current;
    if (!el?.parentElement) return 0;
    const room = el.parentElement.offsetHeight;
    return -clamp((v - 0.5) / 0.5) * Math.min(el.offsetHeight - room, room * 1.7);
  });
  const tag = useTransform(p, (v) => clamp((v - 0.36) / 0.08));

  return (
    <section ref={ref} className="film">
      <motion.div className="film-stage" style={{ backgroundColor: field }}>
        <motion.div className="film-words" style={{ opacity: words, y: still ? 0 : lift }}>
          <div className="wrap">
            <h1 className="d1"><span>Your website is live.</span> <span>Now let&apos;s bring people to it.</span></h1>
            <div className="film-foot">
              <p className="t1">I&apos;m Jehan. If you&apos;re building a business on your own, I help you get found, look the part and get the next job done.</p>
              <div className="row">
                <Link href="/plan" className="btn">Make my plan</Link>
                <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="link">Message me on Fiverr</a>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div className="film-tile" style={{ scale, x: left, y }} aria-hidden>
          <Site name="bliss" phone="bliss-m" alt="" address="Massage spa" />
        </motion.div>
        <motion.div className="film-tile" style={{ scale, x: right, y }} aria-hidden>
          <Site name="lotus" phone="lotus-m" alt="" address="Salon software" />
        </motion.div>
        <motion.div className="film-tile" style={{ scale, y }}>
          <Site name="panel" phone="panel-m" alt="The website of a solar repair company" address="Solar repair">
            {(img) => <motion.div ref={page} style={{ y: inner }}>{img}</motion.div>}
          </Site>
        </motion.div>
        <motion.p className="film-tag" style={{ opacity: tag }}>
          <strong>This company repairs solar panels.</strong> I made the website.
        </motion.p>
      </motion.div>
    </section>
  );
}
