import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

const HEADER_OFFSET = 80;

function layoutTop(element: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type ScrollToOptions = {
  duration?: number;
  immediate?: boolean;
};

export function scrollToSection(id: string, options: ScrollToOptions = {}) {
  const target = document.getElementById(id);
  if (!target) return;

  const top = Math.max(layoutTop(target) - (id === "home" || id === "build" ? 0 : HEADER_OFFSET), 0);
  const instant = options.immediate || prefersReducedMotion();

  if (lenisInstance) {
    lenisInstance.scrollTo(top, instant ? { immediate: true } : { duration: options.duration ?? 1.15 });
    return;
  }

  window.scrollTo({
    top,
    behavior: instant ? "auto" : "smooth",
  });
}

export function lockScroll(locked: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("is-locked", locked);
  if (locked) {
    lenisInstance?.stop();
  } else {
    lenisInstance?.start();
  }
}
