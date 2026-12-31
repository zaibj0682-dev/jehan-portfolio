import { Doors, Extras, Opening, Onward, Page, Whos } from "@/components/site/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/services", "Website services", "Websites, landing pages, online stores, booking and follow-up, web apps, repairs, moves and monthly care for small businesses.");

export default function Services() {
  return (
    <Page>
      <Opening title="Which one sounds like you?" lead="Pick the closest. Copy the message next to it, fill in the brackets and send it to me." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <Doors />
          <h2 className="d2" style={{ marginTop: "clamp(72px, 8vw, 128px)" }}>Or start with what you do</h2>
          <Whos />
        </div>
      </section>
      <section className="band on-panel">
        <div className="wrap">
          <h2 className="d2">Small things I can add</h2>
          <Extras />
          <p className="t1 measure" style={{ marginTop: 40 }}>Full SEO campaigns, paid adverts and video editing need a specialist, so I don&apos;t sell them. I&apos;ll make sure your website is ready for whoever does them.</p>
        </div>
      </section>
      <Onward to={[
        ["/pricing", "What it costs", "Prices for building it and for running it."],
        ["/work", "See the work", "Websites I've made for businesses like yours."],
      ]} />
    </Page>
  );
}
