import { projects } from '../data/projects.js';

const CATEGORY_LABELS = {
  all: 'All Projects',
  residential: 'Residential',
  commercial: 'Commercial',
  industrial: 'Industrial',
  infrastructure: 'Infrastructure',
  renovation: 'Renovation',
};

function pinIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-7.58 7-13a7 7 0 1 0-14 0c0 5.42 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/></svg>';
}

function tagIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>';
}

function cardTemplate(project) {
  return `
    <article class="project-card reveal" data-category="${project.category}">
      <div class="project-card__media">
        <div class="media media--wide">
          <span class="media__tag">${tagIcon()} Placeholder image</span>
        </div>
      </div>
      <div class="project-card__body">
        <div class="project-card__meta">
          <span class="badge badge--accent">${project.categoryLabel}</span>
          <span class="badge">${project.type}</span>
        </div>
        <h3 class="project-card__title t-headline-sm">${project.name}</h3>
        <p class="project-card__loc">${pinIcon()} ${project.location}</p>
        <p class="project-card__scope">${project.scope}</p>
        <div class="project-card__foot">
          <a class="link-arrow" href="project-detail.html">
            View Project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        </div>
      </div>
    </article>
  `;
}

export function initProjectsFilter() {
  const grid = document.querySelector('[data-project-grid]');
  const filterRow = document.querySelector('[data-project-filters]');
  const emptyState = document.querySelector('[data-project-empty]');
  const countEl = document.querySelector('[data-project-count]');
  if (!grid || !filterRow) return;

  function render(category) {
    const filtered = category === 'all' ? projects : projects.filter((p) => p.category === category);

    grid.innerHTML = filtered.map(cardTemplate).join('');

    if (emptyState) emptyState.hidden = filtered.length > 0;
    if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'project' : 'projects'}`;

    grid.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  filterRow.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterRow.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      render(btn.dataset.filter);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const initial = params.get('category') && CATEGORY_LABELS[params.get('category')] ? params.get('category') : 'all';
  const initialBtn = filterRow.querySelector(`[data-filter="${initial}"]`);
  if (initialBtn) {
    filterRow.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
    initialBtn.classList.add('is-active');
  }

  render(initial);
}

export function initFeaturedProjects() {
  const grid = document.querySelector('[data-featured-grid]');
  if (!grid) return;

  const featured = projects.filter((p) => p.featured);
  grid.innerHTML = featured.map(cardTemplate).join('');
}
