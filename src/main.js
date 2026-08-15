import './style.css';
import { initNav } from './js/nav.js';
import { initReveal } from './js/reveal.js';
import { initCounters } from './js/counters.js';
import { initProjectsFilter, initFeaturedProjects } from './js/projects-filter.js';
import { initContactForm } from './js/contact-form.js';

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
});
