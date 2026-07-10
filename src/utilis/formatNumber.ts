export function formatCardNumber(value: string): string {
  return (value = value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim());
}
