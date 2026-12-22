const it = document.documentElement.lang === "it";
const dialogue = it
  ? [
      "Pausa ai Quattro Cantoni?",
      "Hai già toccato la luna?",
      "Prova a toccare il rosone!",
      "Un ultimo commit e dormo.",
      "L’ho detto tre commit fa.",
    ]
  : [
      "Coffee at Quattro Cantoni?",
      "Have you tapped the moon?",
      "Try tapping the rose window!",
      "One last commit, then bed.",
      "I said that three commits ago.",
    ];

// Audio starts only on an explicit opt-in. The page never needs an audio file.
function setupSound() {
  const toggle = document.querySelector<HTMLButtonElement>(".sound-toggle")!;
  let audio: AudioContext | undefined;
  let enabled = false;

  function play(notes: number[]) {
    if (!enabled || !audio) return;
    let time = audio.currentTime;
    for (const frequency of notes) {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "square";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.025, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(time);
      oscillator.stop(time + 0.14);
      time += 0.085;
    }
  }

  if ("AudioContext" in window) {
    toggle.hidden = false;
    toggle.addEventListener("click", async () => {
      try {
        audio ??= new AudioContext();
        enabled = !enabled;
        toggle.setAttribute("aria-pressed", String(enabled));
        if (enabled) {
          await audio.resume();
          play([523, 659, 784]);
        } else {
          await audio.suspend();
        }
      } catch {
        enabled = false;
        toggle.hidden = true;
      }
    });
    document
      .querySelectorAll('a[href^="#"], .views input')
      .forEach((element) => {
        element.addEventListener("click", () => play([523, 784]));
      });
  }
  return play;
}

export function setupScene(reduced: MediaQueryList) {
  const play = setupSound();
  const scene = document.querySelector<HTMLElement>(".scene")!;
  const line = scene.querySelector<HTMLElement>(".line")!;
  const status = scene.querySelector<HTMLElement>('[role="status"]')!;
  const sky = scene.querySelector<HTMLElement>(".sky")!;
  const coder = scene.querySelector<HTMLButtonElement>(".coder")!;
  const basilica = scene.querySelector<HTMLButtonElement>(".basilica")!;
  const moon = scene.querySelector<HTMLButtonElement>(".moon")!;
  let next = 0;
  let timeout: number;
  let active: HTMLButtonElement | undefined;

  function reset() {
    active?.classList.remove("active");
    line.textContent = "";
    status.textContent = "";
    sky.querySelectorAll(".burst").forEach((element) => element.remove());
  }

  function respond(
    target: HTMLButtonElement,
    message: string,
    notes: number[],
  ) {
    clearTimeout(timeout);
    reset();
    active = target;
    active.classList.add("active");
    const caption = document.createElement("span");
    caption.textContent = status.textContent = message;
    line.replaceChildren(caption);
    play(notes);
    timeout = window.setTimeout(reset, 4200);
  }

  coder.addEventListener("click", () => {
    respond(coder, dialogue[next], [659, 880]);
    next = (next + 1) % dialogue.length;
  });
  basilica.addEventListener("click", () => {
    const time = new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", {
      timeZone: "Europe/Rome",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
    respond(basilica, `L’Aquila · ${time}`, [523, 392, 659]);
  });
  moon.addEventListener("click", () => {
    respond(
      moon,
      it ? "Esprimi un desiderio!" : "Make a wish!",
      [523, 659, 784, 1047, 1319],
    );
    if (reduced.matches) return;
    for (let i = 0; i < 10; i++) {
      const star = document.createElement("i");
      star.className = "meteor burst";
      star.style.left = `${52 + Math.random() * 38}%`;
      star.style.top = `${Math.random() * 12}%`;
      star.style.animationDelay = `${i * 170}ms`;
      sky.append(star);
    }
  });
  scene
    .querySelectorAll<HTMLButtonElement>(".hotspot")
    .forEach((button) => (button.hidden = false));
}
