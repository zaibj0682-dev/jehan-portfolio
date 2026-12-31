import type { Metadata } from "next";
import CarePlans from "./CarePlans";

const title = "WordPress Care Plans: Monthly Website Maintenance | Jehan Zaib";
const description =
  "Monthly WordPress maintenance from $100. Updates, backups, security and form checks, small edits, and a clear report of what was done.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/care-plans" },
  openGraph: { title, description, url: "/care-plans", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Page() {
  return <CarePlans />;
}
