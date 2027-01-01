"use client";
import { serviceIcon } from "@/lib/icons";
import Icon from "./Icon";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { needs } from "@/lib/content";
import { kinds, meets, online, stages, ways, type KindId } from "@/lib/roadmap";

/* What the reader has chosen, kept in their own browser and shared by every part of the page. */
type State = { kind: KindId; sale: number; done: string[] };
const from = (id: KindId): Omit<State, "done"> => {
  const k = kinds.find((x) => x.id === id)!;
  return { kind: id, sale: k.sale };
};
const first: State = { ...from("trades"), done: [] };
const KEY = "roadmap";
let now: State | undefined;
const ears = new Set<() => void>();
const read = (): State => {
  if (now) return now;
  let kept: Partial<State> = {};
  try { kept = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch {}
  // jehanzaib007.com/roadmap?for=shop opens with that kind of business chosen
  const asked = kinds.find((k) => k.id === new URLSearchParams(location.search).get("for"))?.id;
  const id = asked ?? kinds.find((k) => k.id === kept.kind)?.id ?? first.kind;
  const good = (n: unknown, or: number) => (id === kept.kind && typeof n === "number" && n > 0 ? n : or);
  const base = from(id);
  return (now = {
    kind: id,
    sale: good(kept.sale, base.sale),
    done: Array.isArray(kept.done) ? kept.done.filter((d) => typeof d === "string") : [],
  });
};
const set = (part: Partial<State>) => {
  now = { ...read(), ...part };
  try { localStorage.setItem(KEY, JSON.stringify(now)); } catch {}
  ears.forEach((f) => f());
};
const useRoad = () => useSyncExternalStore((f) => { ears.add(f); return () => { ears.delete(f); }; }, read, () => first);

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const key = (stage: number, check: number) => `${stages[stage].id}-${check}`;

/** "I run a ___." The tips below follow from this. */
export function RoadStart() {
  const s = useRoad();
  // A link to something folded, such as /roadmap#numbers, opens it.
  useEffect(() => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    const fold = el && el.closest("details");
    if (!fold) return;
    fold.open = true;
    fold.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className="road-start">
      <p className="d3">I run{" "}
        <label>
          <span className="sr-only">Kind of business</span>
          <select value={s.kind} onChange={(e) => set(from(e.target.value as KindId))}>
            {kinds.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
      </p>
    </div>
  );
}

const left = (n: number, done: string[]) => stages[n].checks.filter((_, c) => !done.includes(key(n, c))).length;

/** The boxes to tick for one stage, with a tip for this kind of business. */
function Checks({ n, legend }: { n: number; legend: string }) {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const todo = left(n, s.done);
  const toggle = (id: string) => {
    const { done } = read();
    set({ done: done.includes(id) ? done.filter((d) => d !== id) : [...done, id] });
  };
  return (
    <>
      <fieldset>
        <legend className="t2">{legend} <span className="soft" aria-live="polite">{todo ? `${todo} to go` : "All done"}</span></legend>
        {stages[n].checks.map((c, i) => (
          <label key={c} className="road-check">
            <input type="checkbox" checked={s.done.includes(key(n, i))} onChange={() => toggle(key(n, i))} />
            <span>{meets(s.kind) ? c : online[c] ?? c}</span>
          </label>
        ))}
      </fieldset>
      <p className="road-you t1" key={k.id}><mark>For you</mark> {k.lines[n]}</p>
    </>
  );
}

function Help({ n }: { n: number }) {
  const { kind } = useRoad();
  const list = stages[n].help.filter(([slug]) => !(stages[n].id === "first" && slug === "google-maps" && !meets(kind)));
  return (
    <div className="road-help">
      <p className="small soft">When you&apos;d rather have help</p>
      {list.map(([slug, why]) => {
        const it = needs.find((x) => x.slug === slug)!;
        return (
          <Link key={slug} href={it.href}>
            <Icon name={serviceIcon[slug]} size={40} />
            <strong className="t2">{it.name}</strong><span className="soft">{why}</span><span className="road-price">{it.price}</span>
          </Link>
        );
      })}
    </div>
  );
}

/** The five things to do in the first week. */
export function RoadFirst() {
  return <div className="road-stage"><Checks n={0} legend="Your first five" /><Help n={0} /></div>;
}

/** The later stages, each folded until it's needed. */
export function RoadLater() {
  const { done } = useRoad();
  return (
    <div className="road-later">
      {stages.slice(1).map((g, i) => {
        const todo = left(i + 1, done);
        return (
          <details key={g.id} className="fold">
            <summary className="d3"><span>{g.name}{todo < g.checks.length && <small className="soft">{todo ? `${todo} to go` : "All done"}</small>}</span></summary>
            <div id={g.id} className="road-stage">
              <h3 className="t2">{g.title}</h3>
              <p className="soft">{g.body}</p>
              <Checks n={i + 1} legend="Do these" />
              <p className="road-trap"><strong>The usual mistake.</strong> {g.trap}</p>
              <div className="road-add">
                <h4 className="t2">Worth adding now</h4>
                <dl>{g.add.map(([name, why]) => <div key={name}><dt>{name}</dt><dd className="soft">{why}</dd></div>)}</dl>
              </div>
              <Help n={i + 1} />
            </div>
          </details>
        );
      })}
    </div>
  );
}

/** Ways to be found, in the order that suits this kind of business. */
export function RoadWays() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const mark = (i: number) => (i < 2 ? "Start here" : i < 4 ? "Then" : "Later, if at all");
  return (
    <>
      <p className="t1 road-why" aria-live="polite">{k.why}</p>
      <ol className="road-ways" key={k.id}>
        {k.ways.filter((id) => id !== "profile" || meets(k.id)).map((id, i) => {
          const w = ways[id];
          return (
            <li key={id} data-top={i < 2 || undefined} style={{ ["--i" as string]: i }}>
              <p className="road-when">{mark(i)}</p>
              <div>
                <h3 className="t2">{w.name}</h3>
                <p>{w.body}</p>
                {w.href && <Link href={w.href} className="link">{w.link}</Link>}
              </div>
              <dl className="small"><dt className="soft">How soon</dt><dd>{w.soon}</dd><dt className="soft">What it costs</dt><dd>{w.cost}</dd></dl>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/** Three numbers any owner can find, and which of them to work on. */
export function RoadNumbers() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const [n, setN] = useState({ visits: 400, asks: 12, won: 4 });
  const ask = n.visits ? n.asks / n.visits : 0;
  const win = n.asks ? n.won / n.asks : 0;
  const pct = (x: number) => `${x > 0 && x < 0.1 ? (x * 100).toFixed(1).replace(/\.0$/, "") : Math.round(x * 100)}%`;
  const shop = k.id === "shop";
  const wrong = n.asks > n.visits || n.won > n.asks;
  const [what, why, href, link] = wrong
    ? ["Check the numbers", "Each one should be smaller than the one before it.", "", ""]
    : n.visits < 100
      ? ["Bring more people first", "With so few visitors, one busy day changes everything. Work on being found, then look again.", "#ways", "Ways to be found"]
      : ask < 0.02
        ? ["Fix the website first", shop ? "People come and don't start buying. Look at your photos, prices and delivery costs before you pay for more visitors." : "People come and don't get in touch. Make the offer, the proof and the next step clearer before you pay for more visitors.", "/services/redesign", "How I'd improve it"]
        : win < (shop ? 0.5 : 0.3)
          ? ["Stop losing the ones you have", shop ? "People fill a basket and leave. Look at delivery costs, checkout and a friendly reminder." : "People ask, and don't become customers. Reply sooner, follow up, and check that you're attracting the right ones.", "/services/booking-and-follow-up", "Booking and follow-up"]
          : ["Now bring more people", "Your website and your replies are doing their job. This is the time to put money into being found.", "#ways", "Ways to be found"];
  const field = (id: keyof typeof n, label: string, where: string) => (
    <label key={id}>
      <span className="t2">{label}</span>
      <input type="text" inputMode="numeric" value={n[id]} onChange={(e) => setN({ ...n, [id]: Math.min(9_999_999, +e.target.value.replace(/\D/g, "")) })} />
      <span className="small soft">{where}</span>
    </label>
  );
  return (
    <div className="nums">
      <div className="nums-in">
        {field("visits", "Visitors last month", "In Google Analytics, under Users")}
        <p className="nums-step" aria-hidden="true"><strong>{pct(ask)}</strong> {shop ? "filled a basket" : "got in touch"}</p>
        {field("asks", shop ? "Baskets filled" : "Calls, forms and messages", shop ? "In your shop's reports" : "In your inbox and phone, or from tracking")}
        <p className="nums-step" aria-hidden="true"><strong>{pct(win)}</strong> {shop ? "paid" : "became customers"}</p>
        {field("won", "New customers", shop ? "Paid orders" : "In your bookings or invoices")}
        <label>
          <span className="t2">What one {k.one} is worth, in dollars</span>
          <input type="text" inputMode="numeric" value={s.sale || ""} onChange={(e) => set({ sale: Math.min(999_999, +e.target.value.replace(/\D/g, "")) })} />
          <span className="small soft">This is an example. Change it to yours.</span>
        </label>
      </div>
      <div className="nums-out" role="status">
        <p className="small">Work on this first</p>
        <p className="d3">{what}</p>
        <p className="t1">{why}</p>
        {href && (href[0] === "#" ? <a href={href} className="link">{link}</a> : <Link href={href} className="link">{link}</Link>)}
        {!wrong && n.won > 0 && <p className="nums-worth">At ${num(Math.max(1, s.sale))} for one {k.one}, {num(n.won)} new {n.won === 1 ? "customer is" : "customers are"} worth about <strong>${num(n.won * Math.max(1, s.sale))}</strong> the first time they buy. One more a month adds ${num(Math.max(1, s.sale) * 12)} a year.</p>}
      </div>
    </div>
  );
}
