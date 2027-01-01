import Link from "next/link";
import Picture from "@/components/site/Picture";
import { Alone, Asks, BigQuote, Crumb, Fiverr, Onward, Opening, Page, Stage, Ticks } from "@/components/site/ui";
import { nextAfter, serviceGroups, services } from "@/lib/content";
import { serviceIcon } from "@/lib/icons";
import { meta } from "@/lib/meta";
import { project } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return services.find((s) => s.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const s = await find(props);
  return meta(`/services/${s.slug}`, s.name, s.lead);
}

export default async function ServicePage(props: Props) {
  const s = await find(props);
  const group = serviceGroups.find((g) => g.items.some((x) => x.slug === s.slug))!;
  const next = nextAfter(s.slug);
  const p = s.project ? project(s.project) : null;
  return (
    <Page message={s.message}>
      <Crumb up={`/services#${group.id}`} label={group.name} here={s.name} />
      <Opening title={s.title} lead={s.lead} icon={serviceIcon[s.slug]}>
        <Fiverr>Send me the details</Fiverr>
        <a href="#price" className="link">What it costs</a>
      </Opening>
      {p && <><Stage p={p} /><div className="wrap"><p className="small soft" style={{ paddingTop: 14 }}>{p.kind}.</p></div></>}
      <section className={p ? "band" : "band on-panel"}>
        <div className="wrap split">
          <div className="stick">
            <h2 className="d2">{s.signsTitle}</h2>
            {s.sample && <div className="sign-sample"><Picture s={s.sample} /></div>}
          </div>
          <div className="lines">{s.signs.map(([t, b]) => <div key={t}><h3 className="d3">{t}</h3><p className="t1 soft">{b}</p></div>)}</div>
        </div>
      </section>
      {s.ways && (
        <section className={p ? "band on-panel" : "band"}>
          <div className="wrap"><h2 className="d2">Do it yourself, or I&apos;ll do it</h2><Alone rows={s.ways} /></div>
        </section>
      )}
      <section className="band on-night" id="price">
        <div className="wrap split">
          <div>
            <h2 className="t2">Price</h2>
            <p className="d1" style={{ margin: "12px 0 20px" }}>{s.price}</p>
            <p className="t1 soft measure">{s.priceNote}</p>
            <p style={{ marginTop: 20 }}><Link href="/pricing" className="link">How pricing works</Link></p>
          </div>
          <div>
            <h2 className="d3" style={{ marginBottom: 24 }}>{s.getTitle}</h2>
            <Ticks items={s.get} />
          </div>
        </div>
      </section>
      <BigQuote id={s.review} />
      <Asks title="Before you ask" items={s.faqs} />
      <Onward to={[...(group.id === "get-a-website" ? [["/work", "Websites I've made", "Find the ones closest to your business."] as [string, string, string]] : []), [next.href, `A good next step: ${next.name}`, next.teaser], ["/plan", "Not sure what comes next?", "Answer six quick questions and get a plan that fits what you can spend."]]} />
    </Page>
  );
}
