import { useEffect } from 'react';
import { initPage } from '../scripts/pageEffects';

/** Runs the original page script once, after all sections have mounted. */
export function usePageEffects(): void {
  useEffect(() => {
    initPage();
  }, []);
}
