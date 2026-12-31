"use client";
import Link from "next/link";
import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { needs } from "@/lib/content";
import { agents, kinds, scenes, stages, ways, type KindId } from "@/lib/roadmap";
import Starter from "./Starter";

/* What the reader has chosen, kept in their own browser and shared by every part of the page. */
type State = { kind: KindId; sale: number; customers: number; times: number; done: string[] };
const from = (id: KindId): Omit<State, "done"> => {
  const k = kinds.find((x) => x.id === id)!;
  return { kind: id, sale: k.sale, customers: k.customers, times: k.times };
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
    customers: good(kept.customers, base.customers),
    times: good(kept.times, base.times),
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
/** The first stage with something left to do. */
const at = (done: string[]) => {
  const i = stages.findIndex((s, n) => s.checks.some((_, c) => !done.includes(key(n, c))));
  return i < 0 ? stages.length - 1 : i;
};
const WEEKS = 50;
const pace = (sales: number, sale: number, k: (typeof kinds)[number]) => {
  if (!sales) return "No sales yet. Everyone starts here.";
  const say = (n: number, per: string) => `About ${num(n)} ${Math.round(n) === 1 ? k.one : k.many} a ${per}`;
  const year = sales / Math.max(1, sale);
  const week = year / WEEKS;
  return week >= 1.5 ? say(week, "week") : year >= 18 ? say(year / 12, "month") : say(Math.max(1, year), "year");
};

/** "I run a ___ and one job is usually $___." Everything below follows from this. */
export function RoadStart() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  return (
    <div className="road-start">
      <p className="d3">
        <span className="road-line">I run{" "}
        <label>
          <span className="sr-only">Kind of business</span>
          <select value={s.kind} onChange={(e) => set(from(e.target.value as KindId))}>
            {kinds.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label></span>
        <span className="road-line">One {k.one} is usually worth{" "}
        <label className="road-money">
          <span className="sr-only">What one {k.one} is worth in dollars</span>$
          <input
            type="text" inputMode="numeric" value={s.sale || ""} style={{ width: `${Math.max(2, String(s.sale || "").length)}ch` }}
            onChange={(e) => set({ sale: Math.min(999_999, +e.target.value.replace(/\D/g, "")) })}
          />
        </label></span>
      </p>
      <p className="small soft">The amount is only an example. Change it to yours, and the numbers on this page change with it.</p>
    </div>
  );
}

function Money({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const was = useRef(0);
  const still = useReducedMotion();
  useEffect(() => {
    const write = (n: number) => { was.current = n; if (ref.current) ref.current.textContent = `$${num(n)}`; };
    if (still) return write(to);
    const run = animate(was.current, to, { duration: 0.9, ease: [0.2, 0.7, 0.2, 1], onUpdate: write });
    return () => run.stop();
  }, [to, still]);
  return <span ref={ref} aria-hidden="true">$0</span>;
}

/** Six stages. The panel beside them climbs from nothing to a million as you read. */
export function Road() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const eye = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.n))),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    list.current?.querySelectorAll("[data-n]").forEach((el) => eye.observe(el));
    return () => eye.disconnect();
  }, []);
  // Drawn twice, white on dark and dark on yellow. The yellow copy is uncovered as the reader climbs.
  const face = (lit: boolean) => (
    <div className="road-face" data-lit={lit || undefined} aria-hidden={lit || undefined}>
      <p className="road-now"><span>Stage {on + 1} of {stages.length}</span> {stages[on].name}</p>
      <div>
        <p className="road-sum"><Money to={stages[on].sales} />{!lit && <span className="sr-only">${num(stages[on].sales)}</span>}</p>
        <p className="road-pace"><span className="road-year">in sales a year. </span>{pace(stages[on].sales, s.sale, k)}{stages[on].sales > 0 && "."}</p>
      </div>
    </div>
  );
  const toggle = (id: string) => {
    const { done } = read();
    set({ done: done.includes(id) ? done.filter((d) => d !== id) : [...done, id] });
  };
  return (
    <div className="road">
      <aside className="road-panel on-night" style={{ ["--up" as string]: on / (stages.length - 1) }} aria-label="Where you are on the road">
        {face(false)}
        {face(true)}
      </aside>
      <ol className="road-list" ref={list}>
        {stages.map((g, n) => {
          const left = g.checks.filter((_, c) => !s.done.includes(key(n, c))).length;
          return (
            <li key={g.id} id={g.id} data-n={n} className="road-stage">
              <p className="road-tag">{g.name}<span className="soft">{g.sales ? `Up to $${num(g.sales)} a year` : "Week one"}</span></p>
              <h2 className="d2">{g.title}</h2>
              <p className="t1">{g.body}</p>
              <p className="road-you t1" key={k.id}><mark>For you</mark> {k.lines[n]}</p>
              <fieldset>
                <legend className="t2">Do these first <span className="soft" aria-live="polite">{left ? `${left} to go` : "All done"}</span></legend>
                {g.checks.map((c, i) => (
                  <label key={c} className="road-check">
                    <input type="checkbox" checked={s.done.includes(key(n, i))} onChange={() => toggle(key(n, i))} />
                    <span>{c}</span>
                  </label>
                ))}
              </fieldset>
              <p className="road-trap"><strong>The usual mistake.</strong> {g.trap}</p>
              <div className="road-add">
                <h3 className="t2">Worth adding now</h3>
                <dl>{g.add.map(([name, why]) => <div key={name}><dt>{name}</dt><dd className="soft">{why}</dd></div>)}</dl>
                {g.id === "team" && <a href="#agents" className="link">See what an agent does</a>}
                {(g.id === "open" || g.id === "found") && <a href="#numbers" className="link">See which numbers matter</a>}
              </div>
              <div className="road-help">
                <p className="small soft">When you&apos;d rather have help</p>
                {g.help.map(([slug, why]) => {
                  const it = needs.find((x) => x.slug === slug)!;
                  return (
                    <Link key={slug} href={it.href}>
                      <strong className="t2">{it.name}</strong><span className="soft">{why}</span><span className="road-price">{it.price}</span>
                    </Link>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Six ways to be found, in the order that suits this kind of business. */
export function RoadWays() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const mark = (i: number) => (i < 2 ? "Start here" : i < 4 ? "Then" : "Later, if at all");
  return (
    <>
      <div className="kinds road-kinds" role="group" aria-label="Kind of business">
        {kinds.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === k.id} onClick={() => set(from(x.id))}><span>{x.short}</span></button>
        ))}
      </div>
      <p className="t1 road-why" aria-live="polite">{k.why}</p>
      <ol className="road-ways" key={k.id}>
        {k.ways.map((id, i) => {
          const w = ways[id];
          return (
            <li key={id} data-top={i < 2 || undefined} style={{ ["--i" as string]: i }}>
              <p className="road-when">{mark(i)}</p>
              <div>
                <h3 className="d3">{w.name}</h3>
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
      </div>
      <div className="nums-out" role="status">
        <p className="small">Work on this first</p>
        <p className="d2">{what}</p>
        <p className="t1">{why}</p>
        {href && <Link href={href} className="link">{link}</Link>}
        {!wrong && n.won > 0 && <p className="nums-worth">At ${num(Math.max(1, s.sale))} for one {k.one}, {num(n.won)} new {n.won === 1 ? "customer is" : "customers are"} worth about <strong>${num(n.won * Math.max(1, s.sale))}</strong> the first time they buy. One more a month adds ${num(Math.max(1, s.sale) * 12)} a year.</p>}
      </div>
    </div>
  );
}

/** The same evening with and without an agent, then the kinds of agent and when each makes sense. */
export function RoadAgents() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const [helped, setHelped] = useState(true);
  const scene = scenes[k.id];
  return (
    <>
      <div className="scene">
        <div className="scene-side">
          <p className="soft">{k.short}</p>
          <p className="d3">It&apos;s {scene.time}.</p>
          <div className="scene-pick" role="group" aria-label="Show the evening">
            <button type="button" aria-pressed={!helped} onClick={() => setHelped(false)}>On your own</button>
            <button type="button" aria-pressed={helped} onClick={() => setHelped(true)}>With an agent</button>
          </div>
          <p className="small soft">An example, not a real customer. It changes with the business you chose at the top.</p>
        </div>
        <div className="scene-talk" key={`${k.id}${helped}`} aria-live="polite">
          {helped ? (
            <>
              {scene.talk.map(([who, text], i) => (
                <p key={text} data-who={who} style={{ ["--i" as string]: i }}><span className="sr-only">{who === "them" ? "Customer: " : "Agent: "}</span>{text}</p>
              ))}
              <p className="scene-end" style={{ ["--i" as string]: scene.talk.length }}>{scene.end}</p>
            </>
          ) : scene.alone.map((text, i) => <p key={text} className="scene-line" style={{ ["--i" as string]: i }}>{text}</p>)}
        </div>
      </div>
      <ul className="agents">
        {agents.map((a) => (
          <li key={a.name}>
            <h3 className="d3">{a.name}</h3>
            <p>{a.does}</p>
            <p className="soft"><strong>Hands to you:</strong> {a.hand}</p>
            <a href={`#${a.stage}`} className="small">Makes sense from &ldquo;{stages.find((g) => g.id === a.stage)!.name}&rdquo;</a>
          </li>
        ))}
      </ul>
    </>
  );
}

// Sliders move in even steps of proportion, so small and large numbers are equally easy to reach.
const scale = (min: number, max: number) => ({
  to: (v: number) => Math.round((Math.log(Math.min(max, Math.max(min, v)) / min) / Math.log(max / min)) * 200),
  of: (p: number) => {
    const v = min * (max / min) ** (p / 200);
    const step = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1);
    return Math.round(v / step) * step;
  },
});
const many = scale(5, 10_000);
const worth = scale(10, 20_000);

/** A million is customers times price times how often they buy. Move any of the three. */
export function RoadMaths() {
  const s = useRoad();
  const k = kinds.find((x) => x.id === s.kind)!;
  const sale = Math.max(1, s.sale);
  const total = s.customers * sale * s.times;
  const need = 1_000_000;
  const often = (n: number) => (n === 1 ? "once" : n === 2 ? "twice" : `${n} times`);
  return (
    <div className="maths">
      <div className="maths-dials">
        <label>
          <span>Customers a year</span><output>{num(s.customers)}</output>
          <input type="range" min={0} max={200} value={many.to(s.customers)} aria-valuetext={num(s.customers)} onChange={(e) => set({ customers: many.of(+e.target.value) })} />
        </label>
        <label>
          <span>What one {k.one} is worth</span><output>${num(sale)}</output>
          <input type="range" min={0} max={200} value={worth.to(sale)} aria-valuetext={`$${num(sale)}`} onChange={(e) => set({ sale: worth.of(+e.target.value) })} />
        </label>
        <label>
          <span>How often each one buys in a year</span><output>{s.times}</output>
          <input type="range" min={1} max={24} step={0.5} value={s.times} aria-valuetext={often(s.times)} onChange={(e) => set({ times: +e.target.value })} />
        </label>
      </div>
      <div className="maths-sum">
        <p className="road-sum">${num(total)}</p>
        <div className="maths-bar" aria-hidden="true"><i style={{ scale: `${Math.min(1, total / need)} 1` }} /></div>
        <p className="t1">
          {total >= need
            ? "There's your million. Now ask which of the three is hardest to keep up, because that's where the work is."
            : <>To reach $1 million from here, change just one: <strong>{num(Math.ceil(need / (sale * s.times)))} customers</strong>, <strong>${num(Math.ceil(need / (s.customers * s.times)))} each time</strong>, or <strong>{num(Math.ceil(need / (s.customers * sale)))} times a year</strong>.</>}
        </p>
        <p className="soft">You rarely need to. Improve all three by a tenth and sales go up by a third.</p>
      </div>
    </div>
  );
}

/** The closing message, already knowing which stage the reader has reached. */
export function RoadStarter() {
  const s = useRoad();
  const n = at(s.done);
  const g = stages[n];
  const next = g.checks.find((_, c) => !s.done.includes(key(n, c)));
  const message = `Hi Jehan. I've been through your roadmap. I run a [type of business] in [place]. My website: [address, or none yet]. I'm at the "${g.name}" stage, and I'd like help with [one sentence]. What would you do first, and what would it cost?`;
  return (
    <>
      <div className="road-next">
        <p className="small soft">{s.done.length ? "Your next step" : "Your first step"}</p>
        <p className="d3">{next ?? "You've ticked everything. Tell me what you'd like to do more of."}</p>
        {s.done.length > 0 && <a href={`#${g.id}`} className="link">Back to &ldquo;{g.name}&rdquo;</a>}
      </div>
      <Starter key={g.id} message={message} label="Want a second opinion on it? Fill in what you can. It writes the message for you." />
    </>
  );
}
