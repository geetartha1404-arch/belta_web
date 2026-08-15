function applyResponsiveBackgrounds(slides) {
  const dpr = window.devicePixelRatio || 1;
  const targetWidth = Math.min(1920, Math.max(640, Math.ceil((window.innerWidth * dpr) / 160) * 160));

  slides.forEach((slide) => {
    const base = slide.dataset.bg;
    if (!base) return;
    const sized = base.replace(/([?&]w=)\d+/, `$1${targetWidth}`);
    slide.style.backgroundImage = `url('${sized}')`;
  });
}

export function initHeroSlideshow() {
  const root = document.querySelector('[data-hero-slideshow]');
  const slides = root ? Array.from(root.querySelectorAll('.hero__slide')) : [];
  const dots = document.querySelectorAll('[data-hero-dots] .hero__dot');
  if (!root || slides.length === 0) return;

  applyResponsiveBackgrounds(slides);

  if (slides.length < 2) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let index = 0;

  const show = (next) => {
    slides[index].classList.remove('is-active');
    dots[index]?.classList.remove('is-active');
    index = next;
    slides[index].classList.add('is-active');
    dots[index]?.classList.add('is-active');
  };

  setInterval(() => {
    show((index + 1) % slides.length);
  }, 5500);
}
