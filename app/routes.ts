import { route } from '@tanstack/virtual-file-routes';
import type { VirtualRouteNode } from '@tanstack/virtual-file-routes';

// Custom pages. Each entry needs its file in app/routes/.
export const routes: VirtualRouteNode[] = [route('/frame-finder', 'frame-finder.tsx')];
