// Utilidades de interfaz compartidas para la SPA.
// Centraliza la carga de componentes, el montaje de vistas y los cambios de título.

export async function loadComponent(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`No se pudo cargar el componente ${path}`);
  }

  return response.text();
}

export function mountComponent(rootId, markup) {
  const root = document.getElementById(rootId);
  if (!root) {
    throw new Error(`No se encontró el contenedor ${rootId}`);
  }

  root.innerHTML = markup;
}

export function renderView(mainRoot, markup, title) {
  if (!mainRoot) {
    throw new Error('No se encontró el contenedor principal para renderizar la vista.');
  }

  mainRoot.innerHTML = markup;
  document.title = `PlanificaRD AI · ${title}`;
}

export function setDocumentTitle(title) {
  document.title = `PlanificaRD AI · ${title}`;
}
