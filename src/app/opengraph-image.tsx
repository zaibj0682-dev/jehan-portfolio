import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Jehan Zaib, help for small businesses after the website is live";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "src/app/og-portrait.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0c10", color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760, padding: "64px 0 60px 70px" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>Jehan Zaib</div>
          <div style={{ display: "flex", fontSize: 82, lineHeight: 1, letterSpacing: "-0.045em" }}>Your website is live. Now let’s bring people to it.</div>
          <div style={{ display: "flex", fontSize: 28, color: "#a5abb3" }}>5.0 from 2,400+ Fiverr reviews</div>
        </div>
        { }
        <img src={`data:image/jpeg;base64,${photo}`} width={440} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    size
  );
}
