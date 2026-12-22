import { startStudyMotion } from "./study-motion";

export function startMotion() {
  const stopStudy = startStudyMotion();
  const running = new Set<Animation>();
  const observer = new IntersectionObserver(
    (entries) => {
      let delay = 0; // ms
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Stepped easing keeps the reveal in the pixel language.
        const animation = entry.target.animate(
          [
            { translate: "0 18px", opacity: 0 },
            { translate: "0 0", opacity: 1 },
          ],
          { duration: 500, delay, easing: "steps(6, end)", fill: "backwards" },
        );
        delay += 60;
        entry.target.classList.remove("reveal-pending");
        running.add(animation);
        void animation.finished.then(() => running.delete(animation));
      }
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".projects article, .about h2, .contact h2")
    .forEach((element) => {
      // Hide only what is still below the fold, so nothing flashes.
      if (element.getBoundingClientRect().top > innerHeight * 0.9) {
        element.classList.add("reveal-pending");
      }
      observer.observe(element);
    });

  return () => {
    stopStudy();
    observer.disconnect();
    document
      .querySelectorAll(".reveal-pending")
      .forEach((element) => element.classList.remove("reveal-pending"));
    for (const animation of running) animation.finish();
    running.clear();
  };
}
