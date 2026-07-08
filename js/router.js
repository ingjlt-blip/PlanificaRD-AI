// Router ligero para la SPA.
// Gestiona la navegación interna entre vistas sin recargar la página.

import { renderView } from './ui.js';
import { renderDashboardView } from './dashboard.js';
import { renderPlannerView } from './planner.js';
import { renderChatbotView } from './chatbot.js';

export function initRouter({ mainRoot, config }) {
  return async function navigate(hash = window.location.hash) {
    const route = hash.replace('#', '') || config.defaultRoute.replace('#', '');
    const normalizedRoute = route.startsWith('/') ? route.slice(1) : route;

    switch (normalizedRoute) {
      case 'planner':
        renderPlannerView(mainRoot);
        break;
      case 'chatbot':
        renderChatbotView(mainRoot);
        break;
      case 'dashboard':
      default:
        renderDashboardView(mainRoot);
        break;
    }
  };
}
