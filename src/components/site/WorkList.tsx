"use client";
import { useState } from "react";
import { Piece } from "@/components/site/ui";
import { groups, projects, type Group } from "@/lib/projects";

/** Every project, with buttons to show only one kind of business. */
export default function WorkList() {
  const [on, setOn] = useState<Group | null>(null);
  const list = on ? projects.filter((p) => p.group === on) : projects;
  const button = (label: string, value: Group | null, count: number) => (
    <button key={label} type="button" className="chip" aria-pressed={on === value} onClick={() => setOn(value)}>
      {label} <span className="chip-count">{count}</span>
    </button>
  );
  return (
    <>
      <div className="chips chips-row" role="group" aria-label="Show websites for">
        {button("All", null, projects.length)}
        {groups.map((g) => button(g, g, projects.filter((p) => p.group === g).length))}
      </div>
      <p className="sr-only" aria-live="polite">{on ? `Showing ${list.length} websites: ${on}` : ""}</p>
      <div className="work-grid">
        {list.map((p) => <Piece key={p.slug} p={p} />)}
      </div>
    </>
  );
}
