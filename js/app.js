// Punto de entrada de la aplicación SPA.
// Este archivo coordina la carga inicial de la estructura base y prepara
// los módulos principales para crecer sin acoplamiento.

import { loadComponent, mountComponent, setDocumentTitle } from './ui.js';
import { getAppConfig } from './storage.js';
import { initRouter } from './router.js';

async function bootstrapApp() {
  const appConfig = getAppConfig();

  const [sidebarMarkup, topbarMarkup] = await Promise.all([
    loadComponent('components/sidebar.html'),
    loadComponent('components/topbar.html')
  ]);

  mountComponent('sidebar-root', sidebarMarkup);
  mountComponent('topbar-root', topbarMarkup);

  const mainRoot = document.getElementById('main-root');
  if (!mainRoot) {
    throw new Error('No se encontró el contenedor principal de la aplicación.');
  }

  const router = initRouter({ mainRoot, config: appConfig });
  await router(window.location.hash);
  setDocumentTitle('Dashboard');
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    bootstrapApp().catch((error) => {
      console.error('No fue posible inicializar PlanificaRD AI.', error);
    });
  });
}
