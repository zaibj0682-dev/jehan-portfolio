"use client";
import { useState } from "react";
import { adds, bases, starts } from "@/lib/packages";
import Starter from "./Starter";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const list = (x: string[]) => (x.length < 2 ? x.join("") : `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]}`);
const all = adds.flatMap((g) => g.items);

/** Choose a website and what should start with it. Adds up what has a price, lists what needs a quote, and writes the message. */
export default function Package() {
  const [base, setBase] = useState(1);
  const [on, setOn] = useState<string[]>(starts[1].ids);
  const start = starts.find((s) => s.ids.length === on.length && s.ids.every((id) => on.includes(id)));
  const picked = all.filter((a) => on.includes(a.id));
  const once = picked.reduce((t, a) => t + (a.once ?? 0), 0);
  const monthly = picked.reduce((t, a) => t + (a.monthly ?? 0), 0);
  const quoted = picked.filter((a) => !a.once && !a.monthly);
  const b = bases[base];
  const message = `Hi Jehan. I run a [type of business] in [place]. I'd like ${b.say}${picked.length ? `, with ${list(picked.map((a) => a.say))} from the start` : ""}. People usually contact me by [phone, form or WhatsApp]. What would it cost altogether, and is there anything you'd leave for later?`;
  return (
    <div className="pack">
      <div className="kinds" role="group" aria-label="Start with">
        {starts.map((s) => <button key={s.name} type="button" aria-pressed={s === start} onClick={() => setOn(s.ids)}><span>{s.name}</span></button>)}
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
                <label key={a.id} className="road-check">
                  <input type="checkbox" checked={on.includes(a.id)} onChange={() => setOn(on.includes(a.id) ? on.filter((x) => x !== a.id) : [...on, a.id])} />
                  <span>{a.name}<small>{a.why}</small></span>
                  <em>{a.once ? money(a.once) : a.monthly ? `From ${money(a.monthly)} a month` : "Quoted for you"}</em>
                </label>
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
          <Starter message={message} />
        </div>
      </div>
      <p className="small soft measure pack-later">You don&apos;t have to decide it all now. Anything here can be added after your website is live.</p>
    </div>
  );
}
