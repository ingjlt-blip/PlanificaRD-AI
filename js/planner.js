// Módulo base para la vista de planner.
// Se deja preparado para crecer con planificación, cronogramas y tareas.

import { renderView } from './ui.js';
import { loadComponent } from './ui.js';

export async function renderPlannerView(mainRoot) {
  const plannerMarkup = await loadComponent('components/planner.html');
  renderView(mainRoot, plannerMarkup, 'Planner');
}
