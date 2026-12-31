"use client";
import Link from "next/link";
import { useState } from "react";
import CopyMessage from "./CopyMessage";

/** Every question on one page, with a box that narrows them as you type. The full list is in the page without it. */
export function AnswerList({ groups }: { groups: { name: string; lead: string; items: { slug: string; q: string; short: string; find: string }[] }[] }) {
  const [text, setText] = useState("");
  const asked = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !["the", "and", "how", "what", "why", "does", "can", "for", "you", "are", "will", "with", "website", "site"].includes(w));
  // Words count from their start, so "host" finds "hosting" but "art" doesn't find "start".
  const hits = (find: string) => asked.filter((w) => new RegExp(`\\b${w.length > 4 ? w.replace(/(ing|es|s|ed)$/, "") : w}`).test(find)).length;
  const best = Math.max(0, ...groups.flatMap((g) => g.items.map((i) => hits(i.find))));
  const shown = groups.map((g) => ({ ...g, items: asked.length ? g.items.filter((i) => best > 0 && hits(i.find) === best) : g.items })).filter((g) => g.items.length);
  const count = shown.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <div className="ask-box">
        <label htmlFor="ask" className="small soft">What&apos;s on your mind?</label>
        <input id="ask" type="search" autoComplete="off" placeholder="hosting, emails, Google…" value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      <p className="sr-only" role="status">{asked.length ? `${count} ${count === 1 ? "answer" : "answers"}` : ""}</p>
      {shown.map((g) => (
        <section key={g.name} className="ask-group">
          <div>
            <h2 className="d2">{g.name}</h2>
            <p className="soft">{g.lead}</p>
          </div>
          <ul>
            {g.items.map((i) => (
              <li key={i.slug}>
                <Link href={`/answers/${i.slug}`}>
                  <span className="d3">{i.q}</span>
                  <span className="ask-short"><span className="soft">{i.short}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {asked.length > 0 && !count && (
        <div className="ask-none">
          <p className="d3">I haven&apos;t written about that yet.</p>
          <p className="t1 soft">Ask me directly. I usually reply within the hour.</p>
          <CopyMessage plain about="your question" message={`Hi Jehan. I have a question about ${text.trim()}. I run a [type of business] and my website is [address, or none yet].`} />
        </div>
      )}
    </>
  );
}

export function CopyText({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  return (
    <div className="copy-text">
      <pre>{text}</pre>
      <button
        type="button" className="btn"
        onClick={() => navigator.clipboard ? navigator.clipboard.writeText(text).then(() => setState("copied"), () => setState("failed")) : setState("failed")}
      >
        {state === "copied" ? "Copied" : label}
      </button>
      <span className="small soft" role="status">{state === "copied" ? "Paste it anywhere." : state === "failed" ? "Your browser didn't allow it. Select the text above and copy it yourself." : ""}</span>
    </div>
  );
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const span = (a: number, b: number) => (a === b ? money(a) : `${money(a)} to ${money(b)}`);
type Item = [name: string, low: number, high: number];

const bases: Item[] = [
  ["One page", 250, 400],
  ["Up to five pages", 500, 800],
  ["Six to eight pages", 650, 900],
  ["Nine to twelve pages", 900, 1800],
  ["Small online store", 650, 850],
];
const adds: Item[] = [
  ["A simple logo", 100, 100],
  ["Automatic translation button", 50, 50],
  ["Google Business Profile set up", 80, 80],
  ["Business email set up", 100, 100],
  ["A how-to video of your own site", 50, 50],
];

/** Uses the same prices as the pricing page. Change them together. */
export function CostTool() {
  const [base, setBase] = useState(1);
  const [on, setOn] = useState<number[]>([]);
  const sum = (n: 1 | 2) => bases[base][n] + on.reduce((t, i) => t + adds[i][n], 0);
  return (
    <div className="tool">
      <fieldset>
        <legend>What are you building?</legend>
        {bases.map(([name, lo, hi], i) => (
          <label key={name} className="road-check tool-round"><input type="radio" name="base" checked={base === i} onChange={() => setBase(i)} /><span>{name}</span><em>{span(lo, hi)}</em></label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Anything to add?</legend>
        {adds.map(([name, lo, hi], i) => (
          <label key={name} className="road-check"><input type="checkbox" checked={on.includes(i)} onChange={() => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])} /><span>{name}</span><em>{span(lo, hi)}</em></label>
        ))}
      </fieldset>
      <p className="tool-sum" role="status"><span>Most people would pay</span><strong>{span(sum(1), sum(2))}</strong></p>
    </div>
  );
}

const yearly: [name: string, low: number, high: number, note: string][] = [
  ["Domain", 10, 20, "Needed"],
  ["Hosting", 100, 150, "Needed for WordPress. Included with Wix, Squarespace and Shopify"],
  ["Business email for one person", 70, 100, "Optional. Some hosting includes a basic one"],
  ["Elementor Pro, from the second year", 60, 100, "Optional. The first year is included when I build with it"],
  ["Monthly care", 1200, 1200, "Optional. From $100 a month"],
];
export function YearlyTool() {
  const [on, setOn] = useState([0, 1]);
  const sum = (n: 1 | 2) => on.reduce((t, i) => t + yearly[i][n], 0);
  return (
    <div className="tool">
      <fieldset>
        <legend>Tick what you&apos;ll have</legend>
        {yearly.map(([name, lo, hi, note], i) => (
          <label key={name} className="road-check"><input type="checkbox" checked={on.includes(i)} onChange={() => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])} /><span>{name}<small>{note}</small></span><em>{span(lo, hi)}</em></label>
        ))}
      </fieldset>
      <p className="tool-sum" role="status"><span>About, each year</span><strong>{span(sum(1), sum(2))}</strong></p>
    </div>
  );
}

const asks: [string, string[]][] = [
  ["What does it have to do?", ["Sell products", "Bring me calls, bookings or enquiries", "Let people log in and use something"]],
  ["Who looks after updates?", ["I'd rather not think about them", "I want control, and I'll get help if I need it"]],
  ["Do you already have a website?", ["No, or I'm not happy with the tool", "Yes, and I'm comfortable using it"]],
];
const choose = ([job, care, have]: number[]): [string, string] => {
  if (job === 2) return ["None of the four", "Logins and custom features usually need a small web app. Start with the few screens that prove the idea."];
  if (have === 1) return ["Stay where you are", "Knowing your tool is worth a lot. Improve the design and the words before you think about moving."];
  if (job === 0) return care === 0 ? ["Shopify", "You pay monthly, and payments, stock and updates are handled for you."] : ["WordPress with WooCommerce", "No monthly platform fee and full control. It does need looking after."];
  return care === 0 ? ["Wix or Squarespace", "Updates happen by themselves and small edits are easy. Pick the editor you like using."] : ["WordPress", "It's yours, it can grow in any direction and you can move it to any host."];
};
export function PlatformTool() {
  const [pick, setPick] = useState([1, 1, 0]);
  const [name, why] = choose(pick);
  return (
    <div className="tool">
      {asks.map(([q, options], n) => (
        <fieldset key={q}>
          <legend>{q}</legend>
          {options.map((o, i) => (
            <label key={o} className="road-check tool-round"><input type="radio" name={`ask-${n}`} checked={pick[n] === i} onChange={() => setPick(pick.map((x, k) => (k === n ? i : x)))} /><span>{o}</span></label>
          ))}
        </fieldset>
      ))}
      <p className="tool-sum" role="status"><span>I&apos;d suggest</span><strong>{name}</strong><span>{why}</span></p>
    </div>
  );
}
