import type { Language } from "../content";

export default function Scene({ lang }: { lang: Language }) {
  const it = lang === "it";
  return (
    <div className="scene">
      <img
        className="landscape"
        width="1774"
        height="887"
        fetchPriority="high"
        src="/gran-sasso.webp"
        alt={
          it
            ? "Giuseppe al portatile davanti alla Basilica di Santa Maria di Collemaggio. Le foglie rosse incorniciano i tetti dell’Aquila e il Gran Sasso al crepuscolo."
            : "Giuseppe working on his laptop by the Basilica of Santa Maria di Collemaggio, with red maple leaves framing the rooftops of L’Aquila and the Gran Sasso mountains at dusk."
        }
      />
      <div className="sky" aria-hidden="true">
        <i className="star" />
        <i className="star" />
        <i className="star" />
        <i className="star" />
        <i className="firefly" />
        <i className="firefly" />
        <i className="firefly" />
        <i className="firefly" />
        <i className="meteor" />
        <i className="leaf" />
        <i className="leaf" />
      </div>
      <button
        className="hotspot coder"
        hidden
        aria-label={it ? "Parla con Giuseppe" : "Talk to Giuseppe"}
      >
        <span className="bubble" aria-hidden="true">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="line" />
        </span>
      </button>
      <button
        className="hotspot moon"
        hidden
        aria-label={it ? "Fai cadere le stelle" : "Make a meteor shower"}
      />
      <button
        className="hotspot basilica"
        hidden
        aria-label={
          it
            ? "Collemaggio · Mostra l’ora all’Aquila"
            : "Collemaggio · Show the time in L’Aquila"
        }
      />
      <span className="visually-hidden" role="status" />
    </div>
  );
}
