import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const root = document.querySelector<HTMLElement>(".finish-studio");
if (root) {
  const sticky = root.querySelector<HTMLElement>(".studio-sticky")!;
  const panels = Array.from(
    root.querySelectorAll<HTMLElement>("[data-studio-panel]"),
  );
  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-studio-step]"),
  );
  const images = Array.from(
    root.querySelectorAll<HTMLImageElement>("[data-studio-image]"),
  );
  const word = root.querySelector<HTMLElement>(".studio-word")!;
  const imageLabel = root.querySelector<HTMLElement>(
    "[data-studio-image-label]",
  )!;
  const status = root.querySelector<HTMLElement>("#studio-status")!;
  const labels = ["The finish", "Wash", "Refine", "Protect"];
  const words = ["PRECISION", "CLEAN", "REFLECT", "PROTECT"];
  const imageLabels = [
    "CONCEPTUAL BRAND IMAGE",
    "EDITORIAL DETAILING IMAGE",
    "EDITORIAL VEHICLE IMAGE",
    "CONCEPTUAL PAINT DETAIL",
  ];
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shortScreen = window.matchMedia(
    "(max-width: 767px) and (max-height: 740px)",
  );
  const state = { phase: 0 };
  let active = -1;
  let scroll: ScrollTrigger | undefined;
  let stageTween: gsap.core.Tween | undefined;
  let manualTween: gsap.core.Tween | undefined;

  function setStage(index: number, immediate = false) {
    if (index === active) return;
    active = index;
    root!.dataset.stage = String(index);
    panels.forEach((panel, i) => {
      panel.setAttribute("aria-hidden", String(i !== index));
      panel.inert = i !== index;
    });
    buttons.forEach((button, i) =>
      button.setAttribute("aria-pressed", String(i === index)),
    );
    word.textContent = words[index];
    imageLabel.textContent = imageLabels[index];
    status.textContent = `Finish Studio: ${labels[index]}`;
    if (!preference.matches && !immediate) {
      gsap.fromTo(
        panels[index].children,
        { opacity: 0.35, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.035,
          ease: "power2.out",
          overwrite: true,
          clearProps: "opacity,transform",
        },
      );
      gsap.fromTo(
        word,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, overwrite: true },
      );
    }
  }
  function update() {
    const phase = gsap.utils.clamp(0, 3, state.phase);
    const base = Math.floor(phase);
    const fraction = phase - base;
    const blend = fraction * fraction * (3 - 2 * fraction);
    // Keep the lower photograph opaque while the next dissolves above it.
    // This avoids a dark flash at the midpoint of the transition.
    images.forEach((image, i) => {
      image.style.opacity = String(i === base ? 1 : i === base + 1 ? blend : 0);
    });
    setStage(Math.min(3, Math.floor(phase + 0.5)));
    root!.style.setProperty("--studio-progress", String(phase / 3));
  }
  function configureScroll() {
    scroll?.kill();
    stageTween?.kill();
    manualTween?.kill();
    root!.classList.add("studio-enhanced");
    root!.classList.toggle("studio-manual", shortScreen.matches);
    root!.classList.toggle("studio-reduced", preference.matches);
    if (preference.matches) {
      const text = [
        word,
        ...panels.flatMap((panel) => Array.from(panel.children)),
      ];
      gsap.killTweensOf(text);
      gsap.set(text, { clearProps: "opacity,transform" });
      state.phase = Math.round(state.phase);
      update();
    } else if (!shortScreen.matches) {
      const phaseTo = gsap.quickTo(state, "phase", {
        duration: 0.55,
        ease: "power2.out",
        onUpdate: update,
      });
      stageTween = phaseTo.tween;
      scroll = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${Math.max(1, root!.offsetHeight - sticky.offsetHeight)}`,
        onUpdate: (trigger) => phaseTo(trigger.progress * 3),
        onRefresh: (trigger) => {
          state.phase = trigger.progress * 3;
          update();
        },
      });
      state.phase = scroll.progress * 3;
      update();
    }
  }
  buttons.forEach((button, index) =>
    button.addEventListener("click", () => {
      if (preference.matches) {
        state.phase = index;
        setStage(index, true);
        update();
        return;
      }
      if (shortScreen.matches) {
        manualTween?.kill();
        manualTween = gsap.to(state, {
          phase: index,
          duration: 0.8,
          ease: "power2.inOut",
          onUpdate: update,
        });
        return;
      }
      const top = window.scrollY + root!.getBoundingClientRect().top;
      window.scrollTo({
        top:
          top +
          Math.max(0, root!.offsetHeight - sticky.offsetHeight) * (index / 3),
        behavior: "smooth",
      });
    }),
  );
  const refreshLayout = () => {
    configureScroll();
    ScrollTrigger.refresh();
  };
  preference.addEventListener("change", refreshLayout);
  shortScreen.addEventListener("change", refreshLayout);
  const restorePage = () => ScrollTrigger.refresh();
  window.addEventListener("pageshow", restorePage);
  window.addEventListener("pagehide", (event) => {
    if (event.persisted) return;
    scroll?.kill();
    stageTween?.kill();
    manualTween?.kill();
    gsap.killTweensOf([
      word,
      ...panels.flatMap((panel) => Array.from(panel.children)),
    ]);
    preference.removeEventListener("change", refreshLayout);
    shortScreen.removeEventListener("change", refreshLayout);
    window.removeEventListener("pageshow", restorePage);
  });
  update();
  configureScroll();
}
