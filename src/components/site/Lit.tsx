"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ children, p, at }: { children: string; p: MotionValue<number>; at: number }) {
  const opacity = useTransform(p, (v) => 0.22 + 0.78 * Math.min(1, Math.max(0, (v - at) * 9)));
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** A client's words light up one at a time as they are scrolled past. */
export default function Lit({ text }: { text: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = `\u201c${text}\u201d`.split(" ");
  return <blockquote ref={ref} className="quote-big lit">{words.map((w, i) => <Word key={i} p={scrollYProgress} at={(i / words.length) * 0.88}>{w}</Word>)}</blockquote>;
}
