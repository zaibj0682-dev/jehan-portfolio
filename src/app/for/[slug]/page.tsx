import { BigQuote, Crumb, Fiverr, Onward, Opening, Page, Piece, Stage } from "@/components/site/ui";
import { audiences } from "@/lib/content";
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
  return meta(`/for/${a.slug}`, `Websites for ${a.name.charAt(0).toLowerCase()}${a.name.slice(1)}`, a.lead);
}

export default async function AudiencePage(props: Props) {
  const a = await find(props);
  const p = project(a.project);
  return (
    <Page>
      <Crumb up="/services" label="Services" here={a.name} />
      <Opening title={a.title} lead={a.lead}><Fiverr /></Opening>
      <Stage p={p} />
      <div className="wrap">
        <p className="small" style={{ paddingTop: 14 }}>
          {p.name}. {p.line}{" "}
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>Visit it</a>}
        </p>
      </div>
      <section className="band">
        <div className="wrap split">
          <h2 className="d2 stick">{a.asksTitle}</h2>
          <div className="lines">{a.asks.map(([q, t]) => <div key={q}><h3 className="d3">{q}</h3><p className="t1 soft">{t}</p></div>)}</div>
        </div>
      </section>
      <section className="band" style={{ background: p.field, color: p.ink, ["--rule" as string]: "color-mix(in srgb, currentColor 28%, transparent)" }}>
        <div className="wrap split">
          <div>
            <h2 className="d2">The pages I&apos;d start with</h2>
            <p className="t1 measure" style={{ marginTop: 24 }}>A site this size starts from $500. You can add more when you need them.</p>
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
      {a.also && (
        <section className="band">
          <div className="wrap split" style={{ alignItems: "center" }}>
            <h2 className="d2">Another one in your line of work</h2>
            <Piece p={project(a.also)} />
          </div>
        </section>
      )}
      <Onward to={[["/pricing", "What it costs", "Prices for building it and for running it."], ["/services", "Not quite you?", "See everything I do."]]} />
    </Page>
  );
}
