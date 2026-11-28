import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const menu = document.querySelector<HTMLElement>("#mobile-menu");
function closeMenu() {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation");
  menu.hidden = true;
}
toggle?.addEventListener("click", () => {
  if (!menu) return;
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  toggle.setAttribute(
    "aria-label",
    expanded ? "Open navigation" : "Close navigation",
  );
  menu.hidden = expanded;
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    toggle?.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    toggle.focus();
  }
});
menu
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const media = gsap.matchMedia();
media.add("(prefers-reduced-motion: no-preference)", () => {
  const cleanup: Array<() => void> = [];
  document.body.classList.add("motion-enabled");
  const hero = document.querySelector(".hero");
  if (hero) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(
        ".hero-content .eyebrow",
        { y: 14, opacity: 0, duration: 0.7 },
        0.05,
      )
      .from(
        ".hero-line",
        { y: 45, opacity: 0, duration: 1.1, stagger: 0.16 },
        0.15,
      )
      .from(".hero-description", { y: 20, opacity: 0, duration: 0.8 }, 0.5)
      .from(".hero-actions", { y: 18, opacity: 0, duration: 0.8 }, 0.65)
      .from(
        ".hero-car",
        { scale: 1.05, opacity: 0, duration: 1.5, ease: "power2.out" },
        0.3,
      )
      .from(".hero-caption, .hero-foot", { opacity: 0, duration: 0.8 }, 1.1);
    gsap.to(".hero-car", {
      y: 65,
      scale: 1.04,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      y: 32,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 92%", once: true },
    });
  });
  const ribbon = document.querySelector(".ribbon-track");
  if (ribbon) {
    // Scroll-driven rather than an unpausable perpetual animation.
    gsap.to(ribbon, {
      x: -200,
      ease: "none",
      scrollTrigger: {
        trigger: ".care-ribbon",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }
  gsap.to(".ceramic-ring", {
    rotation: 90,
    ease: "none",
    scrollTrigger: {
      trigger: ".ceramic-feature",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
  // Short, fully readable arrivals: package selection never waits for a reveal.
  gsap.utils.toArray<HTMLElement>(".compact-catalog").forEach((grid) => {
    const cards = grid.querySelectorAll<HTMLElement>(".catalog-card");
    gsap.from(cards, {
      y: 22,
      opacity: 0.62,
      duration: 0.65,
      stagger: 0.07,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: grid, start: "top 96%", once: true },
    });
  });
  gsap.utils.toArray<HTMLElement>(".membership-grid").forEach((grid) => {
    gsap.from(grid.children, {
      y: 38,
      opacity: 0.6,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: grid, start: "top 92%", once: true },
    });
  });
  if (document.querySelector(".page-hero-compact")) {
    gsap.from(".page-hero-compact h1", {
      x: -16,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "transform",
    });
  }
  gsap.utils.toArray<HTMLElement>(".standard-image img").forEach((image) => {
    gsap.fromTo(
      image,
      { yPercent: -5, scale: 1.12 },
      {
        yPercent: 5,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: image.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      },
    );
  });
  // Only fine pointers get tilt and magnetic feedback; touch scrolling stays native.
  const pointerMedia = gsap.matchMedia();
  pointerMedia.add("(hover: hover) and (pointer: fine)", () => {
    const removeListeners: Array<() => void> = [];
    document
      .querySelectorAll<HTMLElement>(".catalog-card, .membership-card")
      .forEach((card) => {
        gsap.set(card, {
          transformPerspective: 1100,
          transformOrigin: "center center",
        });
        const rotateX = gsap.quickTo(card, "rotationX", {
          duration: 0.5,
          ease: "power3.out",
        });
        const rotateY = gsap.quickTo(card, "rotationY", {
          duration: 0.5,
          ease: "power3.out",
        });
        const lift = gsap.quickTo(card, "y", {
          duration: 0.45,
          ease: "power3.out",
        });
        const move = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          rotateX((0.5 - y) * 5);
          rotateY((x - 0.5) * 5);
          card.style.setProperty("--spot-x", `${x * 100}%`);
          card.style.setProperty("--spot-y", `${y * 100}%`);
        };
        const enter = () => lift(-4);
        const leave = () => {
          rotateX(0);
          rotateY(0);
          lift(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        removeListeners.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointerleave", leave);
          card.style.removeProperty("--spot-x");
          card.style.removeProperty("--spot-y");
        });
      });
    document
      .querySelectorAll<HTMLElement>(
        ".hero-actions .button, .booking-panel .button",
      )
      .forEach((button) => {
        const xTo = gsap.quickTo(button, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(button, "y", {
          duration: 0.45,
          ease: "power3.out",
        });
        const move = (event: PointerEvent) => {
          const bounds = button.getBoundingClientRect();
          xTo((event.clientX - bounds.left - bounds.width / 2) * 0.1);
          yTo((event.clientY - bounds.top - bounds.height / 2) * 0.15);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", leave);
        removeListeners.push(() => {
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", leave);
        });
      });
    return () => removeListeners.forEach((remove) => remove());
  });
  cleanup.push(() => pointerMedia.revert());
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  document.querySelectorAll("img").forEach((image) => {
    if (!image.complete)
      image.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });
  });
  return () => {
    document.body.classList.remove("motion-enabled");
    cleanup.forEach((remove) => remove());
  };
});
// Reading progress is useful without adding motion to page content.
gsap.to(".scroll-progress", {
  scaleX: 1,
  ease: "none",
  scrollTrigger: {
    trigger: document.documentElement,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
  },
});

const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
filters.forEach((button) =>
  button.addEventListener("click", () => {
    filters.forEach((filter) =>
      filter.setAttribute("aria-pressed", String(filter === button)),
    );
    const selected = button.dataset.filter;
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-category]"),
    );
    const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    const state = motionAllowed ? Flip.getState(cards) : null;
    document
      .querySelectorAll<HTMLElement>("[data-category]")
      .forEach((card) => {
        card.hidden = selected !== "All" && card.dataset.category !== selected;
      });
    const count = document.querySelector("#filter-count");
    const visible = document.querySelectorAll(
      "[data-category]:not([hidden])",
    ).length;
    if (count) count.textContent = `${visible} packages shown`;
    if (state) {
      Flip.from(state, {
        targets: cards.filter((card) => !card.hidden),
        duration: 0.55,
        ease: "power3.inOut",
        scale: true,
        stagger: 0.035,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0.3, scale: 0.96 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              clearProps: "opacity,transform",
            },
          ),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
    ScrollTrigger.refresh();
  }),
);
