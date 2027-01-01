"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { budgets, makePlan, planMessage, questions, type Answers } from "@/lib/plan";
import { known, rating, reviews } from "@/lib/content";
import Starter from "./Starter";

const money = (n: number) => (n ? `$${n.toLocaleString("en-US")}` : "Nothing yet");
const goalAt = questions.findIndex((q) => q.id === "goal");
const last = questions.length; // the budget is the final question
type Draft = { kind?: string; goal?: string; channel?: string; stage?: string; have: string[]; budget?: number };

/** The homepage can answer one question already: /plan?goal=trust. */
const goalIn = () => {
  const id = new URLSearchParams(window.location.search).get("goal");
  return questions.find((q) => q.id === "goal")!.options.some((o) => o.id === id) ? id! : "";
};
const still = () => () => {};

/** Six quick questions, then a six month plan that changes with the monthly amount. Nothing is saved or sent from here. */
export default function Planner() {
  const [a, setA] = useState<Draft>({ have: [] });
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(false);
  const [again, setAgain] = useState(false);
  const linked = useSyncExternalStore(still, goalIn, () => "");
  const skip = linked && !again ? 1 : 0; // one question fewer
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const step = done ? "plan" : at;

  // Someone may have tapped an answer before the page was ready (see app/plan/page.tsx).
  useEffect(() => {
    const w = window as unknown as { planReady?: boolean; planTap?: number };
    const tap = w.planTap;
    w.planReady = true;
    w.planTap = undefined;
    if (tap !== undefined) top.current?.querySelectorAll<HTMLButtonElement>(".plan-options button")[tap]?.click();
  }, []);

  // After an answer, bring the next question to the top and tell screen readers about it.
  useEffect(() => {
    if (!moved.current) return;
    const box = top.current!;
    box.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true });
    const y = box.getBoundingClientRect().top;
    if (y < 70 || y > 130) window.scrollTo({ top: window.scrollY + y - 96, behavior: "instant" });
  }, [step]);

  const go = (next: number) => { moved.current = true; if (next > last) setDone(true); else { setDone(false); setAt(next); } };
  const q = questions[at];
  const full = a.kind && a.goal && a.channel && a.stage && a.budget !== undefined ? (a as Answers) : null;

  if (done && full) {
    const plan = makePlan(full);
    const starts = plan.months.filter((m) => m.start.length);
    const first = starts[0]?.start[0];
    const said = reviews[first?.review ?? "kathy"];
    const count = starts.reduce((t, m) => t + m.start.length, 0);
    const end = plan.months[plan.months.length - 1].running;
    const name = (id: "kind" | "goal" | "channel" | "stage") => questions.find((x) => x.id === id)!.options.find((o) => o.id === full[id])!.name;
    const at = (id: string) => questions.findIndex((x) => x.id === id);
    const has = questions[at("have")].options.filter((o) => full.have.includes(o.id)).map((o) => o.name).join(", ");
    const edit: [string, string, number][] = [["Right now", name("stage"), at("stage")], ["Your business", name("kind"), at("kind")], ["What would help", name("goal"), at("goal")], ["How to be found", name("channel"), at("channel")], ["Already have", has || "None of these", at("have")]];
    const free = <ul className="ticks plan-free">{plan.self.map((x) => <li key={x}>{x}</li>)}</ul>;
    return (
      <div className="planner" ref={top}>
        <h2 className="d2" data-title tabIndex={-1}>{full.budget ? `Your plan for ${money(full.budget)}${full.budget === budgets[budgets.length - 1] ? "+" : ""} a month` : "Start for free"}</h2>
        <div className="plan-money">
          <h3 className="t2" id="plan-money">Change the amount</h3>
          <div className="plan-amounts" role="group" aria-labelledby="plan-money">
            {budgets.map((b) => <button key={b} type="button" aria-pressed={b === full.budget} onClick={() => setA({ ...a, budget: b })}>{money(b)}{b === budgets[budgets.length - 1] && "+"}</button>)}
          </div>
        </div>
        <p className="t1 plan-count" role="status">{full.budget ? `${count} ${count === 1 ? "job" : "jobs"} in six months. Tap one to see more. Prices are estimates.` : "No money needed for these three."}</p>

        {first ? (
          <ol className="plan-months">
            {starts.map((m) => {
              const cost = m.start.reduce((t, j) => t + j.setup, 0) + m.running;
              return (
                <li key={m.n}>
                  <div className="plan-when"><h3 className="d3">Month {m.n}</h3><p>About {money(cost)}</p>{cost > full.budget && <p className="small soft">Uses money saved from earlier months</p>}</div>
                  <div>
                    {m.start.map((j) => (
                      <details key={j.id} className="plan-job">
                        <summary>
                          <span className="plan-name">{j === first && <mark>Start here</mark>}<strong>{j.name}</strong><span className="soft">{j.gain}</span></span>
                          <span className="plan-price">{[j.setup && money(j.setup), j.monthly && `${money(j.monthly)} a month`].filter(Boolean).join(" + ")}</span>
                        </summary>
                        <div className="plan-more">
                          <p>{j.what}</p>
                          {plan.because[j.id] && <p><strong>Why now?</strong> {plan.because[j.id]}</p>}
                          <p><strong>What I need from you.</strong> {j.you}</p>
                          {j.alone && <p><strong>Want to do it yourself?</strong> {j.alone}</p>}
                          <p><strong>Price.</strong> {j.price}. {j.href && <Link href={j.href}>See everything you get<span className="sr-only">: {j.name}</span></Link>}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </li>
              );
            })}
            <li>
              <div className="plan-when"><h3 className="d3">After that</h3></div>
              <p className="plan-end">{end ? `About ${money(end)} a month keeps the regular work going. You can stop whenever you like.` : "Nothing more to pay. These are one-time jobs."}</p>
            </li>
          </ol>
        ) : free}

        <div className="plan-send">
          <h3 className="d2">{first ? "Send me your plan" : "Want a second opinion?"}</h3>
          <p className="t1 soft measure">{first ? `I'll check it and give you an exact price. We start with one job, not all of them. ${known}` : "Send me this. I'll look at your website and tell you what I'd do first."}</p>
          <Starter message={planMessage(full, plan)} label="Add your website address. The rest is written for you." />
          <figure className="plan-proof">
            <blockquote>&ldquo;{said.text}&rdquo;</blockquote>
            <figcaption className="soft">{said.by}, {said.from}. Fiverr review.</figcaption>
            <p><strong>{rating}</strong></p>
          </figure>
        </div>

        {first && <details className="fold"><summary className="d3">Free things you can do yourself</summary>{free}</details>}
        {plan.later.length > 0 && (
          <details className="fold">
            <summary className="d3">What can wait</summary>
            <dl className="plan-later">{plan.later.map((l) => <div key={l.job.id}><dt>{l.job.name}</dt><dd className="soft">{l.why}</dd></div>)}</dl>
          </details>
        )}
        <details className="fold">
          <summary className="d3">Change my answers</summary>
          <dl className="plan-said">
            {edit.map(([k, v, n]) => <div key={k}><dt>{k}</dt><dd>{v} <button type="button" onClick={() => go(n)}>Change<span className="sr-only"> {k}</span></button></dd></div>)}
          </dl>
        </details>
        <p style={{ marginTop: 20 }}><button type="button" className="link" style={{ cursor: "pointer" }} onClick={() => { setAgain(true); setA({ have: [] }); go(0); }}>Start again</button></p>
      </div>
    );
  }

  const pick = (id: string) => {
    if (q.many) return setA({ ...a, have: a.have.includes(id) ? a.have.filter((x) => x !== id) : [...a.have, id] });
    const goal = again ? "" : goalIn(); // read here too, for a tap made before the page was ready
    if (q.id === "kind" && goal && !full) { setA({ ...a, kind: id, goal }); return go(at + 2); }
    setA({ ...a, [q.id]: id });
    go(full ? last + 1 : at + 1);
  };
  return (
    <div className="planner plan-ask" ref={top}>
      <div className="plan-bar">
        <p className="small">Question {at + 1 - (at > goalAt ? skip : 0)} of {last + 1 - skip}</p>
        <span aria-hidden="true">{Array.from({ length: last + 1 - skip }, (_, i) => <i key={i} data-on={i <= at - (at > goalAt ? skip : 0) || undefined} />)}</span>
        {at > 0 && <button type="button" onClick={() => go(at - 1 - (at === goalAt + 1 ? skip : 0))}>Back</button>}
      </div>
      {q ? (
        <div key={q.id} className="plan-q">
          <h2 className="d2" data-title tabIndex={-1} id="plan-q">{q.ask}</h2>
          {q.hint && <p className="t1 soft">{q.hint}</p>}
          <div className="plan-options" role="group" aria-labelledby="plan-q">
            {q.options.map((o) => {
              const on = q.many ? a.have.includes(o.id) : a[q.id as "kind" | "goal" | "channel" | "stage"] === o.id;
              return <button key={o.id} type="button" aria-pressed={on} data-many={q.many || undefined} onClick={() => pick(o.id)}>{o.name}</button>;
            })}
          </div>
          {q.many && <button type="button" className="btn" onClick={() => go(full ? last + 1 : at + 1)}>{a.have.length ? "Next" : "None of these"}</button>}
        </div>
      ) : (
        <div key="budget" className="plan-q">
          <h2 className="d2" data-title tabIndex={-1} id="plan-q">What can you spend each month?</h2>
          <p className="t1 soft">Everything together: my work, adverts and any tools. You can change it afterwards and watch the plan change.</p>
          <div className="plan-options plan-options-money" role="group" aria-labelledby="plan-q">
            {budgets.map((b) => <button key={b} type="button" aria-pressed={a.budget === b} onClick={() => { setA({ ...a, budget: b }); go(last + 1); }}>{money(b)}{b === budgets[budgets.length - 1] && " or more"}</button>)}
          </div>
        </div>
      )}
    </div>
  );
}
