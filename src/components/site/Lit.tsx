"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ children, p, at }: { children: string; p: MotionValue<number>; at: number }) {
  const opacity = useTransform(p, (v) => 0.22 + 0.78 * Math.min(1, Math.max(0, (v - at) * 9)));
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** A client's words light up one at a time as they are scrolled past, then the part that matters is marked. */
export default function Lit({ text, mark }: { text: string; mark: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const at = text.indexOf(mark);
  const parts = [`\u201c${text.slice(0, at)}`, mark, `${text.slice(at + mark.length)}\u201d`].map((s) => s.match(/\s*\S+\s*/g) ?? []); // words keep their own spaces
  const total = parts.flat().length;
  const end = ((parts[0].length + parts[1].length) / total) * 0.88;
  const backgroundSize = useTransform(p, [Math.min(end, 0.8), Math.min(end + 0.2, 1)], ["0% 80%", "100% 80%"]);
  const words = (k: number) => {
    const before = parts.slice(0, k).flat().length;
    return parts[k].map((w, i) => <Word key={i} p={p} at={((before + i) / total) * 0.88}>{w}</Word>);
  };
  return <blockquote ref={ref} className="quote-big lit">{words(0)}<motion.mark style={{ backgroundSize }}>{words(1)}</motion.mark>{words(2)}</blockquote>;
}
