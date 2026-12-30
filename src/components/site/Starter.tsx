"use client";
import { useId, useRef, useState } from "react";
import { FIVERR } from "@/lib/content";

/** A first message the visitor can edit. The button copies it, then opens Fiverr. Nothing is sent from this site. */
export default function Starter({ message, label = "Your first message. Change anything." }: { message: string; label?: string }) {
  const box = useRef<HTMLTextAreaElement>(null);
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const id = useId();
  const copy = () => {
    const text = box.current?.value ?? message;
    if (!navigator.clipboard) return setState("failed");
    navigator.clipboard.writeText(text).then(() => setState("copied"), () => setState("failed"));
  };
  return (
    <div className="starter">
      <label htmlFor={id} className="small">{label}</label>
      <textarea id={id} ref={box} defaultValue={message} rows={5} onChange={() => setState("")} data-lenis-prevent />
      <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="btn" onClick={copy}>Copy it and open Fiverr</a>
      <p className="small starter-note" role="status">
        {state === "copied" ? "Copied. Press Contact me on Fiverr and paste it in." : state === "failed" ? "Your browser didn't allow copying. Select the text above and copy it yourself." : "I usually reply within the hour."}
      </p>
    </div>
  );
}
