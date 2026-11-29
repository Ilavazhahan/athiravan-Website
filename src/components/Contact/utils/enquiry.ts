export const capKg = (slider: number): number =>
  Math.round(Math.pow(10, (slider / 100) * Math.log10(3000)));

export const fmtKg = (k: number): string =>
  k >= 1000
    ? (k / 1000).toFixed(k >= 2000 ? 1 : 2).replace(/\.?0+$/, '') + ' t'
    : k + ' kg';

export const capHint = (k: number): string =>
  k <= 3
    ? 'jewellery & lab'
    : k <= 40
      ? 'counter goods'
      : k <= 120
        ? 'poultry & crates'
        : k <= 600
          ? 'sacks & livestock'
          : 'pallets & drums';

export const phoneOk = (s: string): boolean => s.replace(/\D/g, '').length >= 10;
export const emailOk = (s: string): boolean => !s || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export const maskPhone = (p: string): string => {
  const dg = p.replace(/\D/g, '');
  return dg.slice(0, 5) + ' ••' + dg.slice(-3);
};
