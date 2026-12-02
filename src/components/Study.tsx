import type { Language } from "../content";

export default function Study({ lang }: { lang: Language }) {
  const it = lang === "it";
  return (
    <figure className="study">
      <div className="paper">
        <span className="register top" aria-hidden="true" />
        <div className="model">
          <img
            src="/studies/oblique.webp"
            width="880"
            height="630"
            fetchPriority="high"
            alt={
              it
                ? "Nodo a trifoglio in tre dimensioni, disegnato con una maglia color rame."
                : "Three-dimensional trefoil knot with a copper wire mesh."
            }
          />
        </div>
        <span className="register bottom" aria-hidden="true" />
      </div>
      <figcaption>
        <span className="caption-title">
          {it ? "Nodo a trifoglio" : "Trefoil knot"}
        </span>
        <fieldset className="views">
          <legend className="visually-hidden">
            {it ? "Proiezione del nodo" : "Knot projection"}
          </legend>
          <label>
            <input
              type="radio"
              name="projection"
              value="oblique"
              defaultChecked
            />
            <span>{it ? "Obliqua" : "Oblique"}</span>
          </label>
          <label>
            <input type="radio" name="projection" value="plan" />
            <span>{it ? "Pianta" : "Plan"}</span>
          </label>
        </fieldset>
      </figcaption>
    </figure>
  );
}
