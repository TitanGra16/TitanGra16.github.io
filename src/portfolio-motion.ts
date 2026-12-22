import { animate } from "motion/mini";
import { startStudyMotion } from "./study-motion";

export function startMotion() {
  const stopStudy = startStudyMotion();
  const running = new Set<ReturnType<typeof animate>>();
  const observer = new IntersectionObserver(
    (entries) => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const animation = animate(
          entry.target,
          {
            translate: ["0 14px", "0 0"],
          },
          {
            duration: 0.45,
            delay,
            ease: [0.2, 0.75, 0.25, 1],
          },
        );
        delay += 0.06;
        running.add(animation);
        void animation.finished.then(() => running.delete(animation));
      }
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".projects article, .about h2, .contact h2")
    .forEach((element) => observer.observe(element));

  return () => {
    stopStudy();
    observer.disconnect();
    for (const animation of running) animation.complete();
    running.clear();
  };
}
