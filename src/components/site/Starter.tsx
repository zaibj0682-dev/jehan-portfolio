"use client";
import { Fragment, useMemo, useRef, useState } from "react";
import { FIVERR } from "@/lib/content";

/**
 * A first message with blanks to fill in. The button fills up as the blanks do, copies the finished message
 * and opens Fiverr. Blanks left empty stay in brackets. Nothing is sent from this site.
 */
export default function Starter({ message, label = "Fill in what you can. It writes the message for you." }: { message: string; label?: string }) {
  const parts = useMemo(() => message.split(/\[([^\]]+)\]/), [message]); // odd parts are blanks
  const blanks = (parts.length - 1) / 2;
  const [text, setText] = useState<Record<number, string>>({});
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const box = useRef<HTMLDivElement>(null);
  const go = useRef<HTMLAnchorElement>(null);
  const filled = Object.entries(text).filter(([i, t]) => +i < parts.length && t).length;
  const extra = text[parts.length];

  const write = (i: number, el: HTMLElement) => {
    const t = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    setText((old) => (old[i] === t ? old : { ...old, [i]: t }));
    setState("");
  };
  const next = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    const all = [...box.current!.querySelectorAll<HTMLElement>(".blank")];
    (all[all.indexOf(e.currentTarget) + 1] ?? go.current)?.focus();
  };
  const copy = () => {
    const whole = parts.map((p, i) => (i % 2 ? text[i] || `[${p}]` : p)).join("") + (extra ? ` ${extra}` : "");
    if (!navigator.clipboard) return setState("failed");
    navigator.clipboard.writeText(whole).then(() => setState("copied"), () => setState("failed"));
  };
  const blank = (i: number, hint: string) => (
    <span
      className="blank"
      role="textbox"
      tabIndex={0}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      aria-label={hint}
      data-hint={hint}
      data-full={text[i] ? "" : undefined}
      onInput={(e) => write(i, e.currentTarget)}
      onKeyDown={next}
    />
  );
  const left = blanks - filled;
  return (
    <div className="starter" style={{ ["--fill" as string]: blanks ? filled / blanks : 0 }} data-done={left ? undefined : ""}>
      <p className="small starter-label">{label}</p>
      <div className="starter-message" ref={box}>
        {parts.map((p, i) => <Fragment key={i}>{i % 2 ? blank(i, p) : p}</Fragment>)} {blank(parts.length, "anything else")}
      </div>
      <div className="starter-go">
        <a ref={go} href={FIVERR} target="_blank" rel="noopener noreferrer" className="btn" onClick={copy}>Copy it and open Fiverr</a>
        <p className="small" role="status">
          {state === "copied" ? "Copied. Press Contact me on Fiverr and paste it in." : state === "failed" ? "Your browser didn't allow copying. Select the message above and copy it yourself." : !filled ? "I usually reply within the hour." : left ? `${left} left. Skip any you're not sure about.` : "That's all I need. I usually reply within the hour."}
        </p>
      </div>
    </div>
  );
}
