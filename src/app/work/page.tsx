import { Opening, Onward, Page, Piece } from "@/components/site/ui";
import { meta } from "@/lib/meta";
import { projects } from "@/lib/projects";

export const metadata = meta("/work", "Websites I've made", "Websites for a solar repair company, spas, a lifestyle writer, apartments, online stores and more, designed and built by Jehan Zaib.");

export default function Work() {
  return (
    <Page>
      <Opening title="Websites I've made" lead="Solar repair, spas, an author, apartments, shops. Find the one closest to yours and see how it was done." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <div className="work-grid" style={{ marginTop: 0 }}>
            {projects.map((p) => <Piece key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
      <Onward to={[
        ["/pricing", "What one costs", "Prices for building it and for running it."],
        ["/#guide", "Help me choose", "Start with what's bothering you."],
      ]} />
    </Page>
  );
}
