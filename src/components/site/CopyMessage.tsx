"use client";
import { useId, useState } from "react";
import { FIVERR } from "@/lib/content";

/** A small button that copies a ready-made first message. Resting on it shows the message first; `plain` leaves that out. */
export default function CopyMessage({ message, about, plain }: { message: string; about: string; plain?: boolean }) {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const id = useId();
  const copy = () => {
    if (!navigator.clipboard) return setState("failed");
    navigator.clipboard.writeText(message).then(() => setState("copied"), () => setState("failed"));
  };
  const open = <a href={FIVERR} target="_blank" rel="noopener noreferrer">Open Fiverr</a>;
  return (
    <span className="copy" data-state={state || undefined}>
      <button type="button" onClick={copy} aria-describedby={plain ? undefined : id}>
        {state === "copied" ? "Copied" : "Copy message"}<span className="sr-only"> about {about}</span>
      </button>
      {plain && state === "copied" && open}
      {!plain && (
        <span className="copy-note">
          <span className="copy-paper">
            <span id={id}>{message}</span>
            <span className="copy-next">
              {state === "copied" ? <>Now paste it to me and fill in the brackets. {open}</> : state === "failed" ? "Your browser didn't allow copying. Select the text above instead." : "Click to copy, then fill in the brackets."}
            </span>
          </span>
        </span>
      )}
      <span className="sr-only" role="status">{state === "copied" ? "Message copied" : state === "failed" ? "Copying didn't work" : ""}</span>
    </span>
  );
}
