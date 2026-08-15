import './style.css';
import { initNav } from './js/nav.js';
import { initReveal } from './js/reveal.js';
import { initCounters } from './js/counters.js';
import { initProjectsFilter, initFeaturedProjects } from './js/projects-filter.js';
import { initContactForm } from './js/contact-form.js';
import { initSmoothScroll } from './js/smooth-scroll.js';
import { initHeroSlideshow } from './js/hero-slideshow.js';

function initYear() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initYear();
  initFeaturedProjects();
  initProjectsFilter();
  initCounters();
  initContactForm();
  initReveal();
  initSmoothScroll();
  initHeroSlideshow();
});
