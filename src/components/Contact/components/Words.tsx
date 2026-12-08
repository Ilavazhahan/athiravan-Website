import type { CSSVars } from '../types';

/**
 * Renders text as masked words (`.wd > span` with `--i`) so the heading reveal
 * in 05-text-reveal.css can stagger them. `start` continues the word index when
 * a heading is built from several <Words/> blocks.
 */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  let i = start;
  const parts = text.split(/(\s+)/).filter(Boolean);
  return (
    <>
      {parts.map((w, k) =>
        /^\s+$/.test(w) ? (
          w
        ) : (
          <span className="wd" key={k}>
            <span style={{ '--i': i++ } as CSSVars}>{w}</span>
          </span>
        ),
      )}
    </>
  );
}
