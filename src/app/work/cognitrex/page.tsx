import type { Metadata } from "next";
import Story from "@/components/site/Story";

const title = "Cognitrex and Hana Dhanji: two launch websites | Jehan Zaib";
const description = "A 26-page company website and a personal website, finished in time for a national press launch.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true }, // client names stay out of Google
  alternates: { canonical: "/work/cognitrex" },
  openGraph: { title, description, url: "/work/cognitrex" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Story slug="cognitrex" />;
}
