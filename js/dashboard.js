// Módulo de renderizado del dashboard.
// Mantiene la vista principal separada del router y del punto de entrada.

import { renderView } from './ui.js';
import { loadComponent } from './ui.js';
import { getDashboardData } from './storage.js';

function renderCards(container, cards) {
  if (!container) return;

  const markup = cards
    .map(
      (card) => `
        <article class="metric-card">
          <div class="detail">${card.title}</div>
          <div class="value">${card.value}</div>
          <div class="detail">${card.detail}</div>
        </article>
      `
    )
    .join('');

  container.innerHTML = markup;
}

function renderList(container, items, modifier) {
  if (!container) return;

  const markup = items
    .map(
      (item) => `
        <li class="list-item">
          <div>
            <strong>${item.title}</strong>
            <div class="detail">${item.meta}</div>
          </div>
          <span class="detail">${item.tag}</span>
        </li>
      `
    )
    .join('');

  container.innerHTML = markup;
}

export async function renderDashboardView(mainRoot) {
  const [dashboardMarkup, data] = await Promise.all([
    loadComponent('components/dashboard.html'),
    Promise.resolve(getDashboardData())
  ]);

  renderView(mainRoot, dashboardMarkup, 'Dashboard');

  const cardsContainer = mainRoot.querySelector('[data-cards]');
  const activityContainer = mainRoot.querySelector('[data-activity]');
  const suggestionsContainer = mainRoot.querySelector('[data-suggestions]');
  const calendarContainer = mainRoot.querySelector('[data-calendar]');

  renderCards(cardsContainer, data.cards);
  renderList(activityContainer, data.activity, 'activity');
  renderList(suggestionsContainer, data.suggestions, 'suggestions');
  renderList(calendarContainer, data.calendar, 'calendar');
}
