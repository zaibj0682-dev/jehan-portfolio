"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FIVERR, needs, nextGroups } from "@/lib/content";
import { projects } from "@/lib/projects";
import CopyMessage from "./CopyMessage";

const main = [
  ["/pricing", "Prices"],
  ["/case-study", "Client story"],
  ["/plan", "Make a plan"],
];

const more = [
  ["/roadmap", "Free checklist"],
  ["/services/repair", "Fix something"],
  ["/services#get-a-website", "Add a shop, page or app"],
  ["/services", "All services"],
];

/** The right-hand side of the menu: shows what the link under the pointer leads to. */
function Preview({ href, onPointerEnter, close }: { href: string; onPointerEnter: () => void; close: () => void }) {
  const need = needs.find((n) => n.href === href);
  const p = projects.find((x) => x.slug === need?.project);
  if (!need) {
    return (
      <Link href="/plan" onClick={close} className="menu-peek menu-start">
        <span className="d3">Not sure what comes next?</span>
        <span>Answer six questions. You&apos;ll see what to do first and what it costs.</span>
        <span className="t2">Make my plan &rarr;</span>
      </Link>
    );
  }
  return (
    <div className="menu-peek" key={href} onPointerEnter={onPointerEnter}>
      {p && (
        <div className="menu-shot" style={{ background: p.field }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.shot.src} alt="" width={p.shot.w} height={p.shot.h} />
        </div>
      )}
      <p className={p ? "t2" : "d3"}>{need.hook}</p>
      <p className="soft">{need.teaser}</p>
      <div className="menu-act">
        <p className="t2">{need.price}</p>
        <CopyMessage plain message={need.message} about={need.name} />
      </div>
    </div>
  );
}

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState<"" | "services" | "sheet">("");
  const [peek, setPeek] = useState("");
  const [part, setPart] = useState("");
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const peekTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(0);
  const pinned = useRef(false); // opened by a click, so it stays until closed on purpose

  const show = (to: "" | "services" | "sheet") => {
    clearTimeout(timer.current);
    clearTimeout(peekTimer.current);
    setPeek("");
    setPart(["/services", "/care-plans", "/for/"].some((x) => path.startsWith(x)) ? "services" : "");
    setOpen(to);
  };
  const close = () => show("");
  // The mouse can open the menu by resting on Services; leaving gives a moment to come back.
  const rest = (e: React.PointerEvent, to: "" | "services", ms: number) => {
    if (e.pointerType !== "mouse" || open === "sheet") return;
    clearTimeout(timer.current);
    if (to === open || (!to && pinned.current)) return;
    pinned.current = false;
    if (to) openedAt.current = e.timeStamp + ms;
    timer.current = setTimeout(() => show(to), ms);
  };

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen("");
      if (ref.current?.contains(document.activeElement)) ref.current.querySelector<HTMLElement>(open === "sheet" ? ".nav-toggle" : ".nav-services")?.focus();
    };
    const click = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen("");
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    if (open === "sheet") document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("click", click);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const at = (href: string) => path === href || path.startsWith(`${href}/`);
  const inServices = at("/services") || at("/for") || at("/care-plans");
  const here = (href: string) => (path === href ? ("page" as const) : undefined);
  // A short wait, so the preview doesn't change while the pointer crosses other links on its way there.
  const hover = (href: string) => ({
    onPointerEnter: () => {
      clearTimeout(peekTimer.current);
      peekTimer.current = setTimeout(() => setPeek(href), peek ? 130 : 0);
    },
    onFocus: () => setPeek(href),
  });

  return (
    <header
      className="nav"
      ref={ref}
      onPointerLeave={(e) => rest(e, "", 260)}
      onPointerEnter={() => open && clearTimeout(timer.current)}
      onBlur={(e) => open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <div className="wrap">
        <Link href="/" className="nav-name" onClick={close}>Jehan Zaib</Link>
        <nav className="nav-links" aria-label="Main">
          <button
            type="button"
            className="nav-services"
            aria-expanded={open === "services"}
            aria-controls="services-menu"
            data-here={inServices || undefined}
            onPointerEnter={(e) => rest(e, "services", 90)}
            onClick={(e) => {
              if (open === "services" && (pinned.current || e.timeStamp - openedAt.current > 500)) return close();
              pinned.current = true;
              if (open !== "services") show("services");
            }}
          >
            Services
          </button>
          {main.map(([href, label]) => (
            <Link key={href} href={href} onClick={close} onPointerEnter={(e) => rest(e, "", 160)} data-here={at(href) || undefined} aria-current={here(href)}>{label}</Link>
          ))}
        </nav>
        <div className="nav-end">
          <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="btn">Message me</a>
          <button type="button" className="nav-toggle" aria-expanded={open === "sheet"} onClick={() => show(open === "sheet" ? "" : "sheet")}>
            {open === "sheet" ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open === "services" && (
        <>
          <div className="menu" id="services-menu">
            <div className="wrap">
              {nextGroups.map((g) => (
                <div key={g.id} className="menu-col">
                  <p className="menu-title">{g.name}</p>
                  <ul>
                    {g.items.map((n) => (
                      <li key={n.href}><Link href={n.href} onClick={close} aria-current={here(n.href)} {...hover(n.href)}>{n.name}<small>{n.price}</small></Link></li>
                    ))}
                  </ul>
                </div>
              ))}
              <Preview href={peek} close={close} onPointerEnter={() => clearTimeout(peekTimer.current)} />
              <p className="menu-foot">
                {more.map(([href, label]) => <Link key={href} href={href} onClick={close} className="link">{label}</Link>)}
              </p>
            </div>
          </div>
          <div className="menu-shade" aria-hidden />
        </>
      )}

      {open === "sheet" && (
        <div className="sheet" data-lenis-prevent>
          <nav className="wrap" aria-label="Menu">
            <div className="sheet-part">
              <button type="button" aria-expanded={part === "services"} onClick={() => setPart(part ? "" : "services")}>Services</button>
              {part && (
                <div className="sheet-list">
                  {nextGroups.map((g) => (
                    <div key={g.id}>
                      <p className="menu-title">{g.name}</p>
                      <ul>{g.items.map((n) => <li key={n.href}><Link href={n.href} onClick={close} aria-current={here(n.href)}>{n.name}<small>{n.price}</small></Link></li>)}</ul>
                    </div>
                  ))}
                  <div>
                    <p className="menu-title">Something else</p>
                    <ul>{more.map(([href, label]) => <li key={href}><Link href={href} onClick={close}>{label}</Link></li>)}</ul>
                  </div>
                </div>
              )}
            </div>
            {main.map(([href, label]) => <Link key={href} href={href} onClick={close} className="sheet-link" aria-current={here(href)}>{label}</Link>)}
          </nav>
          <div className="sheet-go">
            <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="btn">Message me on Fiverr</a>
            <p className="small soft">I usually reply within the hour.</p>
          </div>
        </div>
      )}
    </header>
  );
}
