"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { audiences, care, FIVERR, services } from "@/lib/content";
import { projects } from "@/lib/projects";
import CopyMessage from "./CopyMessage";

const main = [
  ["/work", "Work"],
  ["/pricing", "Pricing"],
  ["/how-it-works", "How it works"],
  ["/reviews", "Reviews"],
  ["/about", "About"],
];
const needs = [...services.map((s) => ({ href: `/services/${s.slug}`, ...s })), { href: "/care-plans", ...care }];

/** The right-hand side of the menu: shows what the link under the pointer leads to. */
function Preview({ href, onPointerEnter }: { href: string; onPointerEnter: () => void }) {
  const need = needs.find((n) => n.href === href);
  const who = audiences.find((a) => `/for/${a.slug}` === href);
  const p = projects.find((x) => x.slug === (need?.project ?? who?.project));
  if (!need && !who) {
    return (
      <div className="menu-peek menu-start">
        <p className="d3">Not sure what you need?</p>
        <p>Most people aren&apos;t. Pick the problem and I&apos;ll show you the fix and the price.</p>
      </div>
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
      <p className={p ? "t2" : "d3"}>{need ? need.hook : who!.title}</p>
      <p className="soft">{need ? need.teaser : who!.who}</p>
      <div className="menu-act">
        {need && <p className="t2">{need.price}</p>}
        <CopyMessage plain message={(need ?? who!).message} about={(need ?? who!).name} />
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
              <div className="menu-needs">
                <p className="menu-title">What you need</p>
                <ul>
                  {needs.map((n) => (
                    <li key={n.href}><Link href={n.href} onClick={close} aria-current={here(n.href)} {...hover(n.href)}>{n.name}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="menu-title">Your kind of business</p>
                <ul>
                  {audiences.map((a) => (
                    <li key={a.slug}><Link href={`/for/${a.slug}`} onClick={close} aria-current={here(`/for/${a.slug}`)} {...hover(`/for/${a.slug}`)}>{a.name}</Link></li>
                  ))}
                </ul>
              </div>
              <Preview href={peek} onPointerEnter={() => clearTimeout(peekTimer.current)} />
              <p className="menu-foot">
                <Link href="/#guide" onClick={close} className="link">Help me choose</Link>
                <Link href="/services" onClick={close} className="link">See all services and prices</Link>
              </p>
            </div>
          </div>
          <div className="menu-shade" aria-hidden />
        </>
      )}

      {open === "sheet" && (
        <div className="sheet" data-lenis-prevent>
          <nav className="wrap" aria-label="Menu">
            {([["services", "Services", needs.map((n) => [n.href, n.name])], ["who", "Your kind of business", audiences.map((a) => [`/for/${a.slug}`, a.name])]] as [string, string, string[][]][]).map(([id, label, links]) => (
              <div key={id} className="sheet-part">
                <button type="button" aria-expanded={part === id} onClick={() => setPart(part === id ? "" : id)}>{label}</button>
                {part === id && (
                  <ul>
                    {links.map(([href, name]) => <li key={href}><Link href={href} onClick={close} aria-current={here(href)}>{name}</Link></li>)}
                  </ul>
                )}
              </div>
            ))}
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
