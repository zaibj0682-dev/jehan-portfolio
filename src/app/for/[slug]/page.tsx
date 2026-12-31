import Link from "next/link";
import { BigQuote, Crumb, Fiverr, LiveExamples, Onward, Opening, Page, Piece, Stage } from "@/components/site/ui";
import { audiences, needs } from "@/lib/content";
import { meta } from "@/lib/meta";
import { project } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => audiences.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return audiences.find((a) => a.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const a = await find(props);
  return meta(`/for/${a.slug}`, `For ${a.name.charAt(0).toLowerCase()}${a.name.slice(1)}`, a.lead);
}

export default async function AudiencePage(props: Props) {
  const a = await find(props);
  const p = project(a.project);
  return (
    <Page message={a.message}>
      <Crumb up="/services" label="Services" here={a.name} />
      <Opening title={a.title} lead={a.lead}><Fiverr /><a href="#next" className="link">I already have a website</a></Opening>
      <Stage p={p} />
      <div className="wrap">
        <p className="small" style={{ paddingTop: 14 }}>
          {p.kind}. {p.line}
        </p>
      </div>
      <section className="band">
        <div className="wrap split">
          <h2 className="d2 stick">{a.asksTitle}</h2>
          <div className="lines">{a.asks.map(([q, t]) => <div key={q}><h3 className="d3">{q}</h3><p className="t1 soft">{t}</p></div>)}</div>
        </div>
      </section>
      <section className="band on-panel" id="next">
        <div className="wrap split">
          <div className="stick">
            <h2 className="d2">Once your website is live</h2>
            <p className="t1 soft measure" style={{ margin: "24px 0" }}>Three things I&apos;d look at first for a business like yours. You don&apos;t need all of them.</p>
            <Link href="/plan" className="btn">Make my plan</Link>
          </div>
          <div className="lines">
            {a.next.map(([slug, t, why]) => {
              const s = needs.find((n) => n.slug === slug)!;
              return <div key={slug}><h3 className="d3">{t}</h3><p className="t1 soft">{why}</p><p className="row" style={{ marginTop: 14 }}><Link href={s.href} className="link">{s.name}</Link><span>{s.price}</span></p></div>;
            })}
          </div>
        </div>
      </section>
      <section className="band" style={{ background: p.field, color: p.ink, ["--rule" as string]: "color-mix(in srgb, currentColor 28%, transparent)" }}>
        <div className="wrap split">
          <div>
            <h2 className="d2">Still need the website?</h2>
            <p className="t1 measure" style={{ marginTop: 24 }}>These are the pages I&apos;d start with. A site this size starts from $500, and you can add more when you need them.</p>
          </div>
          <dl className="lines">{a.pages.map(([n, t]) => <div key={n}><dt className="t2">{n}</dt><dd>{t}</dd></div>)}</dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2 className="d3">One thing you can do today</h2>
          <p className="d3" style={{ fontWeight: 500 }}>{a.tip}</p>
        </div>
      </section>
      <BigQuote id={a.review} />
      <section className="band">
        <div className="wrap">
          <h2 className="d2">More in your line of work</h2>
          <div className="work-more" data-n={a.also.length}>{a.also.map((x) => <Piece key={x} p={project(x)} />)}</div>
          <LiveExamples />
        </div>
      </section>
      <Onward to={[["/pricing", "What it costs", "Every price in one place, by the month or by the job."], ["/services", "Not quite you?", "See everything I do."]]} />
    </Page>
  );
}
