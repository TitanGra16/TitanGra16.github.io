import type { Language } from "../content";

export default function Study({lang}: {lang: Language}) {
  const it = lang === "it";
  return <figure className="study">
    <div className="paper"><img src="/studies/oblique.webp" width="880" height="630" alt={it ? "Nodo a trifoglio in tre dimensioni, disegnato con una maglia color rame." : "Three-dimensional trefoil knot with a copper wire mesh."}/></div>
    <figcaption>{it ? "Studio geometrico / Nodo a trifoglio" : "Geometry study / Trefoil knot"}</figcaption>
  </figure>;
}
