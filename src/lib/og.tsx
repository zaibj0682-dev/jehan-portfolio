import { ImageResponse } from "next/og";
import { project } from "@/lib/projects";

export const ogSize = { width: 1200, height: 630 };

/** Share image for a case study, in the client's own colours. */
export function storyImage(slug: string) {
  const p = project(slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 70px", background: p.field, color: p.ink }}>
        <div style={{ display: "flex", fontSize: 32 }}>{p.kind}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, lineHeight: 1, letterSpacing: "-0.05em" }}>{p.name}</div>
          <div style={{ display: "flex", fontSize: 36, lineHeight: 1.35, marginTop: 28, maxWidth: 900 }}>{p.line}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>Website by Jehan Zaib</div>
      </div>
    ),
    ogSize
  );
}
