import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '',           renderMode: RenderMode.Prerender },
  { path: 'services',   renderMode: RenderMode.Prerender },
  { path: 'experience', renderMode: RenderMode.Prerender },
  { path: 'stack',      renderMode: RenderMode.Prerender },
  { path: 'ai-lab',     renderMode: RenderMode.Prerender },
  { path: 'contact',    renderMode: RenderMode.Prerender },
  { path: '**',         renderMode: RenderMode.Prerender },
];
