import { Onward, Opening, Page } from "@/components/site/ui";
import { AnswerList } from "@/components/site/Answers";
import { answerGroups } from "@/lib/answers";
import { meta } from "@/lib/meta";

export const metadata = meta("/answers", "Straight answers about websites", "Plain answers to the questions small business owners ask about websites: cost, time, domains, hosting, Google, broken forms and who owns what.");

export default function Answers() {
  const groups = answerGroups.map((g) => ({ name: g.name, lead: g.lead, items: g.items.map(({ slug, q, short, words, about }) => ({ slug, q, short, find: `${q} ${words} ${about}`.toLowerCase() })) }));
  return (
    <Page title="Still have a question?" body="Ask me. There's no silly one, and I'll answer in plain English.">
      <Opening title="Straight answers" lead="These are the questions people ask me most before, during and after getting a website. Each answer starts with the short version." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}><div className="wrap"><AnswerList groups={groups} /></div></section>
      <Onward to={[
        ["/roadmap", "After your website is live", "The road from first customer to $1 million, one stage at a time."],
        ["/pricing", "What it costs", "Prices for building it and for running it."],
      ]} />
    </Page>
  );
}
