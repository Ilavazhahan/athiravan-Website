/** Current time shifted to IST (UTC+5:30), independent of the visitor's time zone. */
export function istNow(): Date {
  const now = new Date();
  return new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
}

export const pad2 = (n: number): string => (n < 10 ? '0' : '') + n;
