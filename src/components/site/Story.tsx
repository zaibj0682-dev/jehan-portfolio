import Link from "next/link";
import { project, stories } from "@/lib/projects";
import { Crumb, Page, Stage } from "./ui";

export default function Story({ slug }: { slug: string }) {
  const p = project(slug);
  const s = p.story!;
  const next = stories[(stories.indexOf(p) + 1) % stories.length];
  return (
    <Page title="Want one like this?">
      <Crumb up="/work" label="Work" here={p.name} />
      <section className="open">
        <div className="wrap">
          <h1 className="d1">{p.name}</h1>
          <p className="t1">{s.intro}</p>
          {p.live && <div className="row"><a href={p.live} target="_blank" rel="noopener noreferrer" className="link">Visit the website</a></div>}
        </div>
      </section>
      <Stage p={p} />
      <section className="band">
        <div className="wrap">
          <dl className="facts">{s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="split" style={{ marginTop: "clamp(64px, 8vw, 130px)" }}>
            <h2 className="d2">Where they were</h2>
            <div className="t1" style={{ display: "grid", gap: 20 }}>{s.problem.map((t) => <p key={t}>{t}</p>)}</div>
          </div>
          <div className="split" style={{ marginTop: "clamp(64px, 8vw, 130px)" }}>
            <h2 className="d2 stick">What I did</h2>
            <div className="lines">
              {s.work.map((w) => <div key={w.title}><h3 className="t2">{w.title}</h3><p className="soft">{w.body}</p></div>)}
            </div>
          </div>
        </div>
      </section>
      {s.gallery.length > 0 && <section>
        <div className="wrap shots">
          {s.gallery.map((g) => (
            <figure key={g.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" />
              <figcaption className="small soft">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>}
      <section className="band">
        <div className="wrap split">
          <h2 className="d2">How it turned out</h2>
          <div>
            <p className="t1">{s.result}</p>
            {s.quote && (
              <figure style={{ marginTop: 48 }}>
                <blockquote className="d3">&ldquo;{s.quote.text}&rdquo;</blockquote>
                <figcaption className="soft" style={{ marginTop: 14 }}>{s.quote.by}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>
      <Link href={`/work/${next.slug}`} style={{ display: "block", background: next.field, color: next.ink }}>
        <div className="wrap band-tight">
          <p className="t1">Next story</p>
          <p className="d2">{next.name}</p>
        </div>
      </Link>
    </Page>
  );
}
