export function startStudyMotion() {
  const study = document.querySelector<HTMLElement>(".study")!;
  const paper = study.querySelector<HTMLElement>(".paper")!;
  const model = study.querySelector<HTMLElement>(".model")!;
  const plan = study.querySelector<HTMLInputElement>('input[value="plan"]')!;
  const events = new AbortController();
  const { signal } = events;
  const layer = new Image();
  layer.alt = "";
  layer.className = "plan-layer";

  let decoded: Promise<void> | undefined;
  async function selectProjection() {
    if (!plan.checked) {
      study.dataset.projection = "oblique";
      return;
    }
    if (!decoded) {
      layer.src = "/studies/plan.webp";
      decoded = layer.decode();
    }
    try {
      await decoded;
      if (signal.aborted || !plan.checked) return;
      if (!layer.isConnected) model.append(layer);
      study.dataset.projection = "plan";
    } catch {
      // Preserve the native radio/CSS view if the optional image decode fails.
      if (!signal.aborted) delete study.dataset.projection;
      decoded = undefined;
    }
  }

  study.dataset.projection = "oblique";
  void selectProjection();
  study.addEventListener("change", selectProjection, { signal });

  let frame = 0;
  let x = 0;
  let y = 0;
  function resetTilt() {
    cancelAnimationFrame(frame);
    frame = 0;
    model.style.removeProperty("rotate");
  }

  paper.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = paper.getBoundingClientRect();
        const dx = (x - rect.left) / rect.width - 0.5;
        const dy = (y - rect.top) / rect.height - 0.5;
        const angle = Math.min(7, Math.hypot(dx, dy) * 12);
        model.style.rotate = angle ? `${-dy} ${dx} 0 ${angle}deg` : "none";
      });
    },
    { signal, passive: true },
  );
  paper.addEventListener("pointerleave", resetTilt, { signal });
  paper.addEventListener("pointercancel", resetTilt, { signal });

  return () => {
    events.abort();
    resetTilt();
    delete study.dataset.projection;
    layer.remove();
    // CSS transitions already in flight can outlive a media-query change.
    for (const animation of model.getAnimations({ subtree: true }))
      animation.cancel();
  };
}
