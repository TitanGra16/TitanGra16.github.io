import { animate } from "motion/mini";
import { startStudyMotion } from "./study-motion";

export function startMotion() {
  const stopStudy = startStudyMotion();
  const running = new Set<ReturnType<typeof animate>>();

  function play(
    element: Element,
    frames: Parameters<typeof animate>[1],
    duration: number,
    delay = 0,
  ) {
    const animation = animate(element, frames, {
      duration,
      delay,
      ease: [0.2, 0.75, 0.25, 1],
    });
    running.add(animation);
    void animation.finished.then(() => running.delete(animation));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);

        if (element.matches(".terminal")) {
          element.querySelectorAll("code, .terminal-row").forEach((row, i) => {
            play(
              row,
              { opacity: [0, 1], transform: ["translateX(-9px)", "none"] },
              0.35,
              i * 0.17,
            );
          });
        } else if (element.matches(".schema")) {
          const connector = element.querySelector(".tables i");
          if (connector)
            play(
              connector,
              { transform: ["scaleX(0)", "scaleX(1)"] },
              0.45,
              0.14,
            );
          element.querySelectorAll(".tables > div").forEach((table, i) => {
            play(
              table,
              {
                opacity: [0.3, 1],
                translate: [i === 0 ? "-12px 0" : "12px 0", "0 0"],
              },
              0.48,
              i * 0.2,
            );
          });
        } else {
          play(element, { translate: ["0 14px", "0 0"] }, 0.52);
        }
      }
    },
    { threshold: 0.18 },
  );

  document
    .querySelectorAll(".preview, .project-copy, .about h2, .contact h2")
    .forEach((element) => observer.observe(element));

  return () => {
    stopStudy();
    observer.disconnect();
    for (const animation of running) animation.complete();
    running.clear();
  };
}
