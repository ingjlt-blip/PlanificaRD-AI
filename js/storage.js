// Capa de datos local y configuración base de la aplicación.
// Se deja preparada para futuras integraciones con almacenamiento persistente.

export function getAppConfig() {
  return {
    defaultRoute: '#/dashboard',
    routes: ['dashboard', 'planner', 'chatbot']
  };
}

export function getDashboardData() {
  return {
    cards: [
      { title: 'Progreso general', value: '84%', detail: 'Avance del trimestre' },
      { title: 'Tareas activas', value: '24', detail: 'Pendientes de revisión' },
      { title: 'Tiempo ahorrado', value: '12h', detail: 'Esta semana' },
      { title: 'Decisiones IA', value: '6', detail: 'Sugerencias aprobadas' }
    ],
    activity: [
      { title: 'Revisión de roadmap', meta: 'Equipo de producto', tag: 'Hoy' },
      { title: 'Sincronización mensual', meta: 'Operaciones', tag: 'Mañana' }
    ],
    suggestions: [
      { title: 'Priorizar sprint', meta: 'Basado en riesgos', tag: 'Alta' },
      { title: 'Distribuir carga', meta: 'Equipo', tag: 'Media' }
    ],
    calendar: [
      { title: 'Checklist de lanzamiento', meta: '08:30', tag: 'Plan' },
      { title: 'Reunión de estrategia', meta: '16:00', tag: 'IA' }
    ]
  };
}
