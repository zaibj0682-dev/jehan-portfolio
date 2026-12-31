import Link from "next/link";
import { audiences, examplesMessage, extras, FIVERR, hello, needs, reviews, serviceGroups } from "@/lib/content";
import type { Project } from "@/lib/projects";
import Nav from "./Nav";
import Lit from "./Lit";
import Shot from "./Shot";
import CopyMessage from "./CopyMessage";
import Starter from "./Starter";
import "./site.css";

export function Fiverr({ children = "Message me on Fiverr" }: { children?: React.ReactNode }) {
  return <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="btn">{children}</a>;
}

export function Page({ children, title = "Tell me about your business.", body = "Send your website and what you'd like more of. I'll tell you what I'd do first and what it would cost.", message = hello, starter }: { children: React.ReactNode; title?: string; body?: string; message?: string; starter?: React.ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <section className="close on-night" id="contact">
        <div className="wrap">
          <div className="close-head">
            <h2 className="d1">{title}</h2>
            <p className="t1 soft">{body}</p>
          </div>
          {starter ?? <Starter message={message} />}
        </div>
      </section>
      <footer className="foot on-night">
        <div className="wrap">
          <div className="foot-grid small">
            <div>
              <p className="nav-name">Jehan Zaib</p>
              <p className="soft measure">Marketing, automation, care and websites for small businesses. Fiverr Pro and Top Rated.</p>
            </div>
            {serviceGroups.map((g) => (
              <div key={g.id}>
                <p className="foot-title">{g.name}</p>
                <ul>{g.items.map((s) => <li key={s.href}><Link href={s.href}>{s.name}</Link></li>)}</ul>
              </div>
            ))}
            <div>
              <p className="foot-title">Your kind of business</p>
              <ul>
              {audiences.map((a) => <li key={a.slug}><Link href={`/for/${a.slug}`}>{a.name}</Link></li>)}
              </ul>
            </div>
            <ul className="foot-pages">
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/how-it-works">How it works</Link></li>
              <li><Link href="/answers">Answers</Link></li>
              <li><Link href="/plan">Make a plan</Link></li>
              <li><Link href="/roadmap">Business roadmap</Link></li>
              <li><Link href="/case-study">A client story</Link></li>
              <li><Link href="/reviews">Reviews</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><a href={FIVERR} target="_blank" rel="noopener noreferrer">Fiverr profile</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

export function Opening({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <section className="open">
      <div className="wrap">
        <h1 className="d1">{title}</h1>
        <p className="t1">{lead}</p>
        {children && <div className="row">{children}</div>}
      </div>
    </section>
  );
}

/** Where you are, with a way back up. */
export function Crumb({ up, label, here }: { up: string; label: string; here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="crumb wrap">
      <Link href={up}>{label}</Link> <span aria-hidden>/</span> <span aria-current="page">{here}</span>
    </nav>
  );
}

/** The next sensible pages to read, so nobody reaches a dead end. */
export function Onward({ to }: { to: [href: string, title: string, body: string][] }) {
  return (
    <nav aria-label="Where to next" className="onward">
      {to.map(([href, title, body]) => (
        <Link key={href} href={href}><span className="d3">{title}</span><span className="soft">{body}</span></Link>
      ))}
    </nav>
  );
}

/** Full-width field in the client's own colour, with their site in it. */
export function Stage({ p }: { p: Project }) {
  return (
    <div className="stagebox" style={{ background: p.field }}>
      <Shot shot={p.shot} eager />
    </div>
  );
}

export function Piece({ p }: { p: Project }) {
  const inner = (
    <>
      <div className="piece-field" style={{ background: p.field }}><Shot shot={p.shot} /></div>
      <div className="piece-words">
        <h3 className="d3">{p.kind}</h3>
        <p className="measure" style={{ marginTop: 6 }}>{p.line}</p>
        {p.story && <span><span className="link">Read the story</span></span>}
      </div>
    </>
  );
  return p.story ? <Link href={`/work/${p.slug}`} className="piece">{inner}</Link> : <div className="piece">{inner}</div>;
}

/** Offers links to live websites in a private message, because client sites are never named or linked here. */
export function LiveExamples() {
  return (
    <div className="live-ask">
      <div>
        <h2 className="d3">Want to try some live ones?</h2>
        <p className="t1 soft">Send me this message and I&apos;ll reply with links to websites like yours.</p>
      </div>
      <CopyMessage message={examplesMessage} about="live examples" />
    </div>
  );
}

export function Asks({ title, items, children }: { title: string; items: [string, string][]; children?: React.ReactNode }) {
  return (
    <section className="band">
      <div className="wrap split">
        <h2 className="d2 stick">{title}</h2>
        <div className="asks">
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p className="soft">{a}</p>
            </details>
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}

export function BigQuote({ id, children }: { id: string; children?: React.ReactNode }) {
  const r = reviews[id];
  return (
    <section className="band on-panel">
      <div className="wrap">
        <figure>
          <Lit text={r.text} mark={r.key} />
          <figcaption className="soft" style={{ marginTop: 26 }}>{r.by}, {r.from}. Fiverr review.</figcaption>
        </figure>
        {children}
      </div>
    </section>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return <ul className="ticks">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

/** Services sorted by what the client is after, with buttons that stay in reach to jump between them. */
export function Doors() {
  return (
    <>
      <nav className="jump" aria-label="Services on this page">
        {serviceGroups.map((g) => <a key={g.id} href={`#${g.id}`} className="jump-link"><span>{g.name}</span></a>)}
        <a href="#your-business" className="jump-link"><span>Your kind of business</span></a>
      </nav>
      {serviceGroups.map((g) => (
        <section key={g.id} id={g.id} className="door-group">
          <h2 className="d2">{g.name}</h2>
          <p className="t1 soft">{g.lead}</p>
          <div className="doors">
            {g.items.map((s) => (
              <div key={s.href} className="door">
                <Link href={s.href} className="door-hook cover">{s.name}</Link>
                <div>
                  <strong className="t1">&ldquo;{s.hook}&rdquo;</strong>
                  <span className="soft door-body">{s.teaser}</span>
                </div>
                <div className="door-end">
                  <span className="door-price">{s.price}</span>
                  <CopyMessage message={s.message} about={s.name} />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

/** The kinds of business I know, each with its own page and first message. */
export function Whos() {
  return (
    <div className="whos">
      {audiences.map((a) => (
        <div key={a.slug} className="who">
          <Link href={`/for/${a.slug}`} className="d3 cover">{a.name}</Link>
          <p className="soft">{a.who}</p>
          <CopyMessage message={a.message} about={a.name} />
        </div>
      ))}
    </div>
  );
}

export function Extras() {
  return (
    <dl className="extras">
      {extras.map(([name, body, price]) => (
        <div key={name}>
          <dt className="t1"><strong>{name}</strong>{price && <span>{price}</span>}</dt>
          <dd className="soft">{body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Small first steps for someone just starting, cheapest first. */
export function Monthly() {
  const list: { slug: string; name: string; price: string; unit: string; from?: boolean; body: string; items: string[] }[] = [
    { slug: "moves-and-email", name: "Business email", price: "$50", unit: "once", from: true, body: "An address at your own web address.", items: ["Set up on your phone and computer", "Tested, so emails arrive", "In your name"] },
    { slug: "google-visibility", name: "Google Business Profile", price: "$80", unit: "once", body: "For businesses that meet customers in person.", items: ["Services, hours and photos added", "A link for asking for reviews", "In your own account"] },
    { slug: "care", name: "Monthly care", price: "$100", unit: "a month", from: true, body: "So the website isn't another job for you.", items: ["Updates and backups", "Regular checks", "Small edits"] },
    { slug: "booking-and-follow-up", name: "Booking and replies", price: "$250", unit: "once", from: true, body: "So people can say yes while you're busy.", items: ["A page with a form", "An automatic reply", "Tested with a pretend customer"] },
  ];
  return (
    <div className="prices prices-4">
      {list.map((p) => (
        <div key={p.slug} className="price">
          <h3 className="t2">{p.name}</h3>
          <p className="price-figure">{p.from && <span className="t1">From </span>}{p.price}</p>
          <p className="t1">{p.unit}</p>
          <p className="soft">{p.body}</p>
          <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <Link href={needs.find((n) => n.slug === p.slug)!.href} className="link" style={{ alignSelf: "flex-start" }}>See what you get</Link>
        </div>
      ))}
    </div>
  );
}

export function Prices() {
  const list = [
    { name: "One page", price: "$250", most: "$250 to $400", body: "For one offer, or a first step online.", items: ["Up to five sections", "One clear next step", "Works properly on phones", "Can grow into a full website"] },
    { name: "Business website", price: "$500", most: "$500 to $800", body: "What most small businesses need.", items: ["Up to five pages", "Designed for your business", "Works properly on phones", "Basic Google setup"] },
    { name: "Bigger website", price: "$650", most: "$650 to $900", body: "When you have more to explain.", items: ["Up to eight pages", "A page for each service", "Booking or email list connected", "Basic Google setup"] },
    { name: "Large website", price: "$900", most: "$900 to $1,800", body: "For many services, places or products.", items: ["Nine to twelve pages", "Menus that keep it easy to use", "Old content moved across", "Basic Google setup"] },
  ];
  return (
    <div className="prices prices-4">
      {list.map((p) => (
        <div key={p.name} className="price">
          <h3 className="t2">{p.name}</h3>
          <p className="price-figure"><span className="t1">From </span>{p.price}</p>
          <p className="t1">Most pay {p.most}</p>
          <p className="soft">{p.body}</p>
          <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <Fiverr>Ask about this</Fiverr>
        </div>
      ))}
    </div>
  );
}

export function Portrait({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="portrait on-night">
      <div className="portrait-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/profile.webp" width={1100} height={1723} alt="Jehan Zaib" loading="lazy" />
      </div>
      <div className="wrap band-tight" style={{ position: "relative" }}>
        <div className="portrait-words">
          {title}
          {children}
        </div>
      </div>
    </section>
  );
}
