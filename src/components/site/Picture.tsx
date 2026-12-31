import type { Sample } from "@/lib/packages";

/** A small made-up picture of what a service hands over. Always labelled as an example. */
export default function Picture({ s }: { s: Sample }) {
  const top = s.kind === "bars" ? Math.max(...s.rows.map((r) => r[1])) : 1;
  return (
    <figure className="sample" data-kind={s.kind}>
      <figcaption>Example</figcaption>
      {s.kind === "logo" ? (
        <div className="sample-logo"><p>{s.title}</p><p>{s.title}</p></div>
      ) : (
        <p className="sample-title">{s.title}</p>
      )}
      {s.kind === "bars" && (
        <>
          <dl>{s.rows.map(([k, n]) => <div key={k}><dt>{k}</dt><dd>{n}</dd><i style={{ width: `${(n / top) * 100}%` }} /></div>)}</dl>
          <p>{s.note}</p>
        </>
      )}
      {s.kind === "facts" && <dl>{s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {s.kind === "chat" && (
        <>
          {s.lines.map(([who, t]) => <p key={t} className="sample-line" data-who={who}><span className="sr-only">{who === "them" ? "Customer: " : "Reply: "}</span>{t}</p>)}
          {s.note && <p>{s.note}</p>}
        </>
      )}
      {s.kind === "place" && (
        <>
          <p>{s.about}</p>
          <p className="sample-actions">{s.actions.map((a) => <span key={a}>{a}</span>)}</p>
        </>
      )}
    </figure>
  );
}
