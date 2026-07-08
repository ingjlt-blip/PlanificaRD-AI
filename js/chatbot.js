// Módulo base para la vista del asistente IA.
// Se deja preparado para incorporar conversaciones, prompts y respuestas.

import { renderView } from './ui.js';
import { loadComponent } from './ui.js';

export async function renderChatbotView(mainRoot) {
  const chatbotMarkup = await loadComponent('components/chatbot.html');
  renderView(mainRoot, chatbotMarkup, 'Asistente IA');
}
