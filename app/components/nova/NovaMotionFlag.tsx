import { useEffect } from 'react';
import { useTheme } from '@salla.sa/twilight-theme-engine/hooks/useTheme';

/**
 * Renders nothing. Tells the stylesheet that the theme script is running (`n-js`) and whether the
 * merchant left animations on (`data-nova-motion`). Without it nothing is ever hidden for a reveal.
 */
export function NovaMotionFlag() {
  const { settings } = useTheme();
  const on = (settings as Record<string, unknown> | undefined)?.nova_motion !== false;
  useEffect(() => {
    document.body.classList.add('n-js');
    document.body.dataset.novaMotion = on ? 'on' : 'off';
    return () => {
      document.body.classList.remove('n-js');
    };
  }, [on]);
  return null;
}
