export function formatCardHolderName(value: string): string {
  return value.replace(/[^a-zA-Z\s]/g, "");
}
