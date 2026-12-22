import type { Language } from "../content";
import Icon from "./Icon";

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
            ? "Giuseppe al portatile con un gatto, sopra le luci dell’Aquila e le montagne al crepuscolo."
            : "Giuseppe and a cat overlooking L’Aquila and the mountains at dusk, laptop open."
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
        className="hotspot cat"
        hidden
        aria-label={it ? "Accarezza il gatto" : "Pet the cat"}
      >
        <Icon name="heart" />
      </button>
      <button
        className="hotspot moon"
        hidden
        aria-label={it ? "Fai cadere le stelle" : "Make a meteor shower"}
      />
      <button
        className="hotspot tower"
        hidden
        aria-label={
          it ? "Che ore sono all’Aquila?" : "What time is it in L’Aquila?"
        }
      />
      <span className="visually-hidden" role="status" />
    </div>
  );
}
