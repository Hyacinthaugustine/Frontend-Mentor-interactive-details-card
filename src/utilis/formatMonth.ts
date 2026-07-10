export function formatMonth(value: string): string {
  return value.replace(/[^0-9]/g, "").slice(0, 2);
}
