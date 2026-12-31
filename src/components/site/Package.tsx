"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import { adds, always, bases, starts, type Add, type Sample } from "@/lib/packages";
import Starter from "./Starter";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const list = (x: string[]) => (x.length < 2 ? x.join("") : `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]}`);
const all = adds.flatMap((g) => g.items);

function Picture({ s }: { s: Sample }) {
  const top = s.kind === "bars" ? Math.max(...s.rows.map((r) => r[1])) : 1;
  return (
    <figure className="sample" data-kind={s.kind}>
      <figcaption>Example</figcaption>
      {s.kind === "logo" ? (
        <div className="sample-logo"><p>{s.title}</p><p>{s.title}</p></div>
      ) : (
        <p className="sample-title">{s.title}</p>
      )}
      {s.kind === "bars" && (
        <>
          <dl>{s.rows.map(([k, n]) => <div key={k}><dt>{k}</dt><dd>{n}</dd><i style={{ width: `${(n / top) * 100}%` }} /></div>)}</dl>
          <p>{s.note}</p>
        </>
      )}
      {s.kind === "facts" && <dl>{s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {s.kind === "chat" && (
        <>
          {s.lines.map(([who, t]) => <p key={t} className="sample-line" data-who={who}><span className="sr-only">{who === "them" ? "Customer: " : "Reply: "}</span>{t}</p>)}
          {s.note && <p>{s.note}</p>}
        </>
      )}
      {s.kind === "place" && (
        <>
          <p>{s.about}</p>
          <p className="sample-actions">{s.actions.map((a) => <span key={a}>{a}</span>)}</p>
        </>
      )}
    </figure>
  );
}

/** Choose a website and what should start with it. Shows what each thing hands over, adds up what has a price, and writes the message. */
export default function Package() {
  const [base, setBase] = useState(1);
  const [on, setOn] = useState<string[]>(starts[1].ids);
  const [open, setOpen] = useState<string | null>("tracking");
  const start = starts.find((s) => s.ids.length === on.length && s.ids.every((id) => on.includes(id)));
  const picked = all.filter((a) => on.includes(a.id));
  const once = picked.reduce((t, a) => t + (a.once ?? 0), 0);
  const monthly = picked.reduce((t, a) => t + (a.monthly ?? 0), 0);
  const quoted = picked.filter((a) => !a.once && !a.monthly);
  const b = bases[base];
  const message = `Hi Jehan. I run a [type of business] in [place]. I'd like ${b.say}${picked.length ? `, with ${list(picked.map((a) => a.say))} from the start` : ""}. People usually contact me by [phone, form or WhatsApp]. What would it cost altogether, and is there anything you'd leave for later?`;

  // Opening one closes another, which may sit above it. Keep the thing that was clicked where it was.
  const hold = (el: HTMLElement, change: () => void) => {
    const before = el.getBoundingClientRect().top;
    flushSync(change);
    const moved = el.getBoundingClientRect().top - before;
    if (Math.abs(moved) > 1) window.scrollTo({ top: window.scrollY + moved, behavior: "instant" });
  };
  const tick = (a: Add, el: HTMLElement) => {
    const has = on.includes(a.id);
    hold(el, () => {
      setOn(has ? on.filter((x) => x !== a.id) : [...on, a.id]);
      setOpen(has ? (open === a.id ? null : open) : a.id);
    });
  };
  return (
    <div className="pack">
      <div className="kinds" role="group" aria-label="Start with">
        {starts.map((s) => <button key={s.name} type="button" aria-pressed={s === start} onClick={() => { setOn(s.ids); setOpen(s.ids[0] ?? null); }}><span>{s.name}</span></button>)}
      </div>
      <p className="t1 soft pack-why" role="status">{start ? start.why : "Your own mix. Add or remove anything you like."}</p>
      <div className="pack-grid">
        <div className="tool">
          <fieldset>
            <legend>Your website</legend>
            {bases.map((x, i) => (
              <label key={x.name} className="road-check tool-round"><input type="radio" name="pack-base" checked={base === i} onChange={() => setBase(i)} /><span>{x.name}</span><em>{money(x.low)} to {money(x.high)}</em></label>
            ))}
          </fieldset>
          {adds.map((g) => (
            <fieldset key={g.name}>
              <legend>{g.name}</legend>
              {g.items.map((a) => (
                <div key={a.id} className="pack-item" data-open={open === a.id || undefined}>
                  <label className="road-check">
                    <input type="checkbox" checked={on.includes(a.id)} onChange={(e) => tick(a, e.currentTarget)} />
                    <span>{a.name}<small>{a.why}</small></span>
                    <em>{a.once ? money(a.once) : a.monthly ? `From ${money(a.monthly)} a month` : "Quoted for you"}</em>
                  </label>
                  <button type="button" className="pack-more" aria-expanded={open === a.id} aria-controls={`get-${a.id}`} onClick={(e) => hold(e.currentTarget, () => setOpen(open === a.id ? null : a.id))}>
                    {open === a.id ? "Hide details" : "See what you get"}<span className="sr-only">: {a.name}</span>
                  </button>
                  <div className="pack-get" id={`get-${a.id}`} hidden={open !== a.id}>
                    <Picture s={a.sample} />
                    <div>
                      <h4>What I hand over</h4>
                      <ul>{a.get.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    <div>
                      <h4>Why it matters</h4>
                      <p>{a.matters}</p>
                      <p className="soft">{a.wait}</p>
                    </div>
                  </div>
                </div>
              ))}
            </fieldset>
          ))}
        </div>
        <div className="pack-sum">
          <div role="status">
            <p className="t2">To build it</p>
            <p className="pack-total">{money(b.low + once)} to {money(b.high + once)}</p>
            {quoted.length > 0 && <p><strong>Plus a quote for</strong> {list(quoted.map((a) => a.say))}. You&apos;ll know the full price before you order.</p>}
            {monthly > 0 && <p><strong>Then from {money(monthly)} a month</strong> for care. You can stop it.</p>}
            {on.includes("agent") && <p className="soft">Most agent tools charge their own monthly fee too. I&apos;ll tell you what it is first.</p>}
          </div>
          <div className="pack-have">
            <h3 className="t2">What you&apos;ll have</h3>
            <ul>
              {picked.map((a) => <li key={a.id}><strong>{a.have}</strong></li>)}
              {[...b.get, ...always].map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="pack-send">
        <h3 className="d3">Happy with it? Send me this.</h3>
        <Starter message={message} />
      </div>
      <p className="small soft measure pack-later">You don&apos;t have to decide it all now. Anything here can be added after your website is live.</p>
    </div>
  );
}
