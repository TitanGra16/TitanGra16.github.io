import { setupScene } from "./scene";
import { playPixelIntro } from "./pixel-intro";

const menu = document.querySelector<HTMLButtonElement>(".nav-toggle")!;
const nav = document.querySelector<HTMLElement>("#nav")!;
const mast = document.querySelector<HTMLElement>(".mast")!;
menu.hidden = false;

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  if (menu.getAttribute("aria-expanded") === "true") return closeMenu();
  menu.setAttribute("aria-expanded", "true");
  nav.querySelector("a")?.focus({ preventScroll: true });
});
nav.addEventListener("click", closeMenu);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
function onOutside(event: Event) {
  if (event.target instanceof Node && !mast.contains(event.target)) closeMenu();
}
document.addEventListener("click", onOutside);
document.addEventListener("focusin", onOutside);
window.matchMedia("(max-width: 760px)").addEventListener("change", closeMenu);

const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
setupScene(preference);
void playPixelIntro();
let stopMotion: (() => void) | undefined;

async function syncMotion() {
  if (preference.matches) {
    stopMotion?.();
    stopMotion = undefined;
    return;
  }

  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  const { startMotion } = await import("./portfolio-motion");
  // The preference may have changed while the optional chunk was loading.
  if (!preference.matches && !stopMotion) stopMotion = startMotion();
}

preference.addEventListener("change", syncMotion);
void syncMotion();
