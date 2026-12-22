// Opening sequence: a short "boot" screen, then the screen dissolves into
// pixels (ordered dither + diagonal wave) while the landscape resolves from
// coarse blocks to full resolution. It is skippable and only runs when the
// inline <head> script has set `px-intro` (i.e. no reduced motion).

const BG = "#080c11";
const INK = "#fff9eb";
const FRINGE = ["#ffcc74", "#f46632", "#e83d21", "#a45724", "#fff3cc"];
const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

const BOOT = 1100; // ms of boot screen
const DISSOLVE = 1500; // ms of pixel dissolve
const SETTLE = 1900; // ms after the dissolve starts until entrance animations end
const EDGE = 0.07; // width of the coloured fringe, in threshold units
const BLOCKS = [48, 32, 24, 16, 12, 8, 6, 4, 3, 2, 1];

const root = document.documentElement;
const ease = (t: number) => 1 - Math.pow(1 - t, 2.2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function clearClasses() {
  root.classList.remove("px-intro", "px-run", "px-play");
}

export async function playPixelIntro() {
  if (!root.classList.contains("px-intro")) return;

  const canvas = document.createElement("canvas");
  canvas.className = "px-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  const landscape = document.querySelector<HTMLImageElement>(".scene .landscape");
  if (!ctx) return clearClasses();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = innerWidth;
  const height = innerHeight;
  const cell = Math.max(8, Math.round(width / 120));
  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const thresholds = new Float32Array(cols * rows);
  const colors = new Uint8Array(cols * rows);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // Diagonal wave from the bottom left, broken up by an 8x8 Bayer matrix.
      const wave = (x / cols + 1 - y / rows) / 2;
      const dither = BAYER[y % 8][x % 8] / 64;
      const i = y * cols + x;
      thresholds[i] = wave * 0.62 + dither * 0.38;
      colors[i] = (x * 7 + y * 13 + ((x * y) % 5)) % FRINGE.length;
    }
  }
  document.body.append(canvas);

  // The landscape gets its own canvas so the real <img> stays untouched.
  let scene: HTMLCanvasElement | undefined;
  let sceneCtx: CanvasRenderingContext2D | null = null;
  let small: HTMLCanvasElement | undefined;
  let sceneBlock = 0;

  function prepareScene() {
    if (!landscape || !landscape.complete || !landscape.naturalWidth) return;
    const box = landscape.getBoundingClientRect();
    if (!box.width || !box.height) return;
    scene = document.createElement("canvas");
    scene.className = "landscape px-scene";
    scene.setAttribute("aria-hidden", "true");
    const scale = Math.min(dpr, 1.5);
    scene.width = Math.round(box.width * scale);
    scene.height = Math.round(box.height * scale);
    sceneCtx = scene.getContext("2d");
    small = document.createElement("canvas");
    landscape.after(scene);
    landscape.style.visibility = "hidden";
    drawScene(BLOCKS[0]);
  }

  function drawScene(block: number) {
    if (!scene || !sceneCtx || !small || !landscape || block === sceneBlock) return;
    sceneBlock = block;
    const w = Math.max(1, Math.round(scene.width / block));
    const h = Math.max(1, Math.round(scene.height / block));
    small.width = w;
    small.height = h;
    small.getContext("2d")!.drawImage(landscape, 0, 0, w, h);
    sceneCtx.imageSmoothingEnabled = block === 1;
    sceneCtx.drawImage(small, 0, 0, w, h, 0, 0, scene.width, scene.height);
  }

  // Wait briefly for the pixel font so the title never flashes a fallback.
  await Promise.race([
    document.fonts.load('400 64px "Jersey 10"').catch(() => []),
    new Promise((resolve) => setTimeout(resolve, 600)),
  ]);

  let raf = 0;
  let done = false;
  let playing = false;
  const start = performance.now();
  let dissolveStart = 0;
  const face = '"Jersey 10", "Pixel fallback", sans-serif';

  function drawBoot(t: number) {
    const c = ctx!;
    const size = Math.round(Math.min(96, Math.max(48, width / 9)) / 8) * 8;
    const cx = width / 2;
    const cy = height / 2;
    c.textBaseline = "alphabetic";
    c.textAlign = "left";
    c.font = `400 ${size}px ${face}`;
    const title = "TitanGra";
    const full = title + "16";
    const left = cx - c.measureText(full).width / 2;
    // Typed in whole letters with a block cursor.
    const letters = Math.min(full.length, Math.floor(t / 70));
    const head = full.slice(0, Math.min(letters, title.length));
    const tail = full.slice(title.length, letters);
    const lead = c.measureText(title).width;
    c.fillStyle = "#85796b";
    c.fillText(head, left, cy + 4);
    c.fillStyle = INK;
    c.fillText(head, left, cy);
    if (tail) {
      c.fillStyle = "#a45724";
      c.fillText(tail, left + lead, cy + 4);
      c.fillStyle = FRINGE[0];
      c.fillText(tail, left + lead, cy);
    }
    if (Math.floor(t / 240) % 2 === 0 || letters < full.length) {
      c.fillStyle = FRINGE[0];
      c.fillRect(left + c.measureText(full.slice(0, letters)).width + 6, cy - size * 0.1, size * 0.34, size * 0.1);
    }

    // Chunky segmented loading bar.
    const segs = 16;
    const seg = Math.max(10, Math.round(size / 6));
    const gap = 4;
    const barW = segs * (seg + gap) + gap;
    const barX = Math.round(cx - barW / 2);
    const barY = Math.round(cy + size * 0.55);
    c.fillStyle = "#32363a";
    c.fillRect(barX - 4, barY - 4, barW + 8, seg + 8 + gap);
    c.fillStyle = BG;
    c.fillRect(barX - 2, barY - 2, barW + 4, seg + 4 + gap);
    const filled = Math.floor(ease(clamp((t - 250) / (BOOT - 350))) * segs);
    for (let i = 0; i < filled; i++) {
      c.fillStyle = i % 4 === 3 ? "#e83d21" : FRINGE[0];
      c.fillRect(barX + gap + i * (seg + gap), barY + gap / 2, seg, seg);
    }
    c.textAlign = "center";
    c.font = `400 ${Math.round(size / 3)}px ${face}`;
    c.fillStyle = "#cdcac1";
    const label = root.lang === "it" ? "CARICAMENTO" : "LOADING";
    c.fillText(label + ".".repeat(1 + (Math.floor(t / 200) % 3)), cx, barY + seg + size * 0.5);
  }

  function frame(now: number) {
    if (done) return;
    const t = now - start;
    const c = ctx!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, width, height);

    const assetsReady = !landscape || (landscape.complete && landscape.naturalWidth > 0);
    if (!playing && t >= BOOT && (assetsReady || t >= BOOT + 900)) {
      playing = true;
      dissolveStart = now;
      prepareScene();
      root.classList.add("px-play");
    }

    const p = playing ? clamp((now - dissolveStart) / DISSOLVE) : 0;
    c.fillStyle = BG;
    c.fillRect(0, 0, width, height);
    drawBoot(Math.min(t, BOOT));

    if (p > 0) {
      const front = ease(p) * (1 + EDGE * 2) - EDGE; // threshold being eaten now
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const th = thresholds[i];
          if (th < front - EDGE * 0.2) {
            c.clearRect(x * cell, y * cell, cell, cell);
          } else if (th < front + EDGE) {
            c.clearRect(x * cell, y * cell, cell, cell);
            // The fringe shrinks into smaller blocks, so it reads as sparkling pixels.
            const inset = Math.round(cell * clamp((th - front) / EDGE) * 0.5);
            c.fillStyle = FRINGE[colors[i]];
            c.fillRect(x * cell + inset, y * cell + inset, cell - inset * 2, cell - inset * 2);
          }
        }
      }
      const index = Math.min(BLOCKS.length - 1, Math.floor(clamp((p - 0.1) / 0.8) * BLOCKS.length));
      drawScene(BLOCKS[index]);
    }

    if (playing && p >= 1) {
      drawScene(1);
      canvas.remove();
      scene?.remove();
      if (landscape) landscape.style.visibility = "";
      window.setTimeout(end, Math.max(0, SETTLE - DISSOLVE));
      done = true;
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function end() {
    cancelAnimationFrame(raf);
    canvas.remove();
    scene?.remove();
    if (landscape) landscape.style.visibility = "";
    removeEventListener("keydown", skip);
    removeEventListener("pointerdown", skip);
    removeEventListener("wheel", skip);
    removeEventListener("resize", skip);
    clearClasses();
  }

  function skip() {
    done = true;
    end();
  }
  addEventListener("keydown", skip);
  addEventListener("pointerdown", skip);
  addEventListener("wheel", skip, { passive: true });
  addEventListener("resize", skip);

  root.classList.add("px-run");
  raf = requestAnimationFrame(frame);
}
