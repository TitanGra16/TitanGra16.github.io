const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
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
