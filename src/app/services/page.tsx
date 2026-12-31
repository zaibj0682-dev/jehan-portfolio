import { Doors, Extras, Opening, Onward, Page, Whos } from "@/components/site/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/services", "Website services", "Websites, landing pages, online stores, booking and follow-up, web apps, repairs, monthly care, local Google visibility and Google Ads for small businesses.");

export default function Services() {
  return (
    <Page>
      <Opening title="What do you need?" lead="Start with the closest one. Copy the message next to it, fill in the brackets and send it to me." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <Doors />
          <div id="your-business" className="door-group">
            <h2 className="d2">Your kind of business</h2>
            <p className="t1 soft">See what people like your customers look for.</p>
            <Whos />
          </div>
        </div>
      </section>
      <section className="band on-panel">
        <div className="wrap">
          <h2 className="d2">Small things I can add</h2>
          <Extras />
          <p className="t1 measure" style={{ marginTop: 40 }}>I don&apos;t edit videos, run social media accounts or manage Facebook adverts. Your website will be ready for whoever does.</p>
        </div>
      </section>
      <Onward to={[
        ["/pricing", "What it costs", "Prices for building it and for running it."],
        ["/work", "See the work", "Websites I've made for businesses like yours."],
      ]} />
    </Page>
  );
}
