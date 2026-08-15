import Lenis from 'lenis';

export function initSmoothScroll() {
  return new Lenis({
    autoRaf: true,
    anchors: true,
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
  });
}
