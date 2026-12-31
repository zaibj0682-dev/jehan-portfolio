import { Doors, Extras, Opening, Onward, Page, Whos } from "@/components/site/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/services", "Services", "Google visibility, adverts, social media, email, booking, AI agents and monthly care for small businesses with a website. New websites, stores and apps too.");

export default function Services() {
  return (
    <Page>
      <Opening title="What should your website do next?" lead="Bring people in, answer them faster or simply keep working. Start with the closest one, copy the message and send it to me." />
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
        </div>
      </section>
      <Onward to={[
        ["/plan", "Not sure where to start?", "Six questions, and a plan that fits your budget."],
        ["/pricing", "What it costs", "Every price in one place, by the month or by the job."],
      ]} />
    </Page>
  );
}
