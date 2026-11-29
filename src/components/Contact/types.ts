import type { CSSProperties } from 'react';

/** Style object that also allows CSS custom properties, e.g. { '--dl': '150ms' } */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };
