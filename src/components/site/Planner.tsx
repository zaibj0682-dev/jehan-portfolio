"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { budgets, makePlan, planMessage, questions, type Answers } from "@/lib/plan";
import Starter from "./Starter";

const money = (n: number) => (n ? `$${n.toLocaleString("en-US")}` : "Nothing yet");
const last = questions.length; // the budget is the final question
type Draft = { kind?: string; goal?: string; channel?: string; stage?: string; have: string[]; budget?: number };

/** Six short questions, then a six month plan that changes as the monthly amount changes. Nothing is saved or sent from here. */
export default function Planner() {
  const [a, setA] = useState<Draft>({ have: [] });
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(false);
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
    const end = plan.months[plan.months.length - 1].running;
    const name = (id: "kind" | "goal" | "channel" | "stage") => questions.find((x) => x.id === id)!.options.find((o) => o.id === full[id])!.name;
    const at = (id: string) => questions.findIndex((x) => x.id === id);
    const has = questions[at("have")].options.filter((o) => full.have.includes(o.id)).map((o) => o.name).join(", ");
    const edit: [string, string, number][] = [["Right now", name("stage"), at("stage")], ["Building", name("kind"), at("kind")], ["First fix", name("goal"), at("goal")], ["How to be found", name("channel"), at("channel")], ["Already have", has || "None of these", at("have")]];
    return (
      <div className="planner" ref={top}>
        <h2 className="d2" data-title tabIndex={-1}>{plan.title}</h2>
        <dl className="plan-said">
          {edit.map(([k, v, n]) => <div key={k}><dt>{k}</dt><dd>{v} <button type="button" onClick={() => go(n)}>Change<span className="sr-only"> {k}</span></button></dd></div>)}
        </dl>
        <div className="plan-money">
          <h3 className="t2" id="plan-money">What can you spend each month?</h3>
          <div className="plan-amounts" role="group" aria-labelledby="plan-money">
            {budgets.map((b) => <button key={b} type="button" aria-pressed={b === full.budget} onClick={() => setA({ ...a, budget: b })}>{money(b)}{b === budgets[budgets.length - 1] && "+"}</button>)}
          </div>
          <p className="soft" role="status">{full.budget ? `${starts.reduce((t, m) => t + m.start.length, 0)} ${starts.reduce((t, m) => t + m.start.length, 0) === 1 ? "job" : "jobs"} fit in six months. ${end ? `By month six, about $${end.toLocaleString("en-US")} a month is in regular work.` : "They're one-time jobs, so nothing keeps charging you."}` : "That's fine. Start with the free jobs below."}</p>
        </div>

        <div className="plan-grid">
          {starts.length > 0 && (
            <ol className="plan-months">
              {starts.map((m) => (
                <li key={m.n}>
                  <p className="plan-when">Month {m.n}</p>
                  <div>
                    {m.start.map((j) => (
                      <article key={j.id} className="plan-job">
                        <div className="plan-head"><h3 className="d3">{j.name}</h3><p>{j.price}</p></div>
                        <p>{j.what}</p>
                        {plan.because[j.id] && <p className="plan-because">{plan.because[j.id]}</p>}
                        <ul>{j.get.map((g) => <li key={g}>{g}</li>)}</ul>
                        {j.href && <Link href={j.href} className="guide-more">How it works<span className="sr-only">: {j.name}</span></Link>}
                      </article>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          )}
          <aside className="plan-side">
            <div className="plan-self">
              <h3 className="t2">Free, and you can do it this week</h3>
              <ul>{plan.self.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            {plan.later.length > 0 && (
              <div>
                <h3 className="t2">Not yet</h3>
                <dl className="plan-later">{plan.later.map((l) => <div key={l.job.id}><dt>{l.job.name}</dt><dd className="soft">{l.why}</dd></div>)}</dl>
              </div>
            )}
          </aside>
        </div>

        <div className="plan-send">
          <h3 className="d2">Send me your plan</h3>
          <p className="t1 soft measure">I&apos;ll read it, tell you what I&apos;d change and give you an exact price. The amounts here are estimates.</p>
          <Starter message={planMessage(full, plan)} label="Add your website address. The rest is written for you." />
        </div>
      </div>
    );
  }

  const pick = (id: string) => {
    if (q.many) return setA({ ...a, have: a.have.includes(id) ? a.have.filter((x) => x !== id) : [...a.have, id] });
    setA({ ...a, [q.id]: id });
    go(full ? last + 1 : at + 1);
  };
  return (
    <div className="planner plan-ask" ref={top}>
      <div className="plan-bar">
        <p className="small">Question {at + 1} of {last + 1}</p>
        <span aria-hidden="true">{Array.from({ length: last + 1 }, (_, i) => <i key={i} data-on={i <= at || undefined} />)}</span>
        {at > 0 && <button type="button" onClick={() => go(at - 1)}>Back</button>}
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
