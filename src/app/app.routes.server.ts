import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'perfil',
    renderMode: RenderMode.Client,
  },
  {
    path: 'admin/inventario',
    renderMode: RenderMode.Client,
  },
  {
    path: 'recuperar-contrasena',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'terminos',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
