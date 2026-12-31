import Link from "next/link";
import { Fragment } from "react";
import { CopyText, CostTool, PlatformTool, YearlyTool } from "@/components/site/Answers";
import { Crumb, Onward, Page } from "@/components/site/ui";
import { anchor, answers, checked, checkedOn, minutes, type Block } from "@/lib/answers";
import { meta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => answers.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return answers.find((a) => a.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const a = await find(props);
  return meta(`/answers/${a.slug}`, a.q, a.about);
}

const tools = { cost: CostTool, yearly: YearlyTool, platform: PlatformTool };

/** Turns [words](/address) into a link. */
function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : <Fragment key={i}>{part}</Fragment>;
  });
}

function Piece({ b }: { b: Block }) {
  if (typeof b === "string") return <p><Text>{b}</Text></p>;
  if ("h" in b) return <h2 className="d3" id={anchor(b.h)}>{b.h}</h2>;
  if ("list" in b) return <ul className="art-list">{b.list.map((x) => <li key={x}><Text>{x}</Text></li>)}</ul>;
  if ("steps" in b) return <ol className="art-steps">{b.steps.map((x) => <li key={x}><Text>{x}</Text></li>)}</ol>;
  if ("rows" in b) return <dl className="art-rows">{b.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Text>{v}</Text></dd></div>)}</dl>;
  if ("note" in b) return <p className="art-note"><Text>{b.note}</Text></p>;
  if ("copy" in b) return <CopyText text={b.copy} label={b.label} />;
  const Tool = tools[b.tool];
  return <Tool />;
}

export default async function AnswerPage(props: Props) {
  const a = await find(props);
  const heads = a.body.flatMap((b) => (typeof b === "object" && "h" in b ? [b.h] : []));
  const next = a.next.map((slug) => answers.find((x) => x.slug === slug)!);
  const url = `https://jehanzaib007.com/answers/${a.slug}`;
  const data = {
    "@context": "https://schema.org", "@type": "Article", headline: a.q, description: a.about, url, mainEntityOfPage: url,
    datePublished: checkedOn, dateModified: checkedOn, inLanguage: "en",
    author: { "@type": "Person", name: "Jehan Zaib", url: "https://jehanzaib007.com/about" },
  };
  return (
    <Page title="Want me to look at yours?" body="Tell me a little and I'll give you an honest answer, even if you don't need me." message={a.message}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <Crumb up="/answers" label="Answers" here={a.q} />
      <article>
        <header className="open art-open">
          <div className="wrap">
            <h1 className="d1">{a.q}</h1>
            <p className="small soft">By Jehan Zaib. {minutes(a)} minute read. Checked {checked}.</p>
          </div>
        </header>
        <div className="art-short"><div className="wrap"><p className="small">The short answer</p><p className="d3">{a.short}</p></div></div>
        <div className="wrap art">
          <nav aria-label="In this answer" className="art-nav">
            <p className="small soft">In this answer</p>
            <ul>{heads.map((h) => <li key={h}><a href={`#${anchor(h)}`}>{h}</a></li>)}</ul>
            <Link href={a.service[0]} className="link">{a.service[1]}</Link>
          </nav>
          <div className="art-body">
            {a.body.map((b, i) => <Piece key={i} b={b} />)}
            <p className="art-end"><Link href={a.service[0]} className="link">{a.service[1]}</Link></p>
          </div>
        </div>
      </article>
      <Onward to={next.map((n) => [`/answers/${n.slug}`, n.q, "Read the answer"])} />
    </Page>
  );
}
