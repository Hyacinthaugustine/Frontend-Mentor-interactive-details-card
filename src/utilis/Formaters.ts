export function formatCardHolderName(value: string): string {
  return value.replace(/[^a-zA-Z\s]/g, "");
}

export function formatCardNumber(value: string): string {
  return (value = value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim());
}

export function formatMonth(value: string): string {
  return value.replace(/[^0-9]/g, "").slice(0, 2);
}

export function formatYear(value: string): string {
  return value.replace(/[^0-9]/g, "").slice(0, 2);
}

export function formatCVC(value: string): string {
  return value.replace(/[^0-9]/g, "").slice(0, 3);
}
