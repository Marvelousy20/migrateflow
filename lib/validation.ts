export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function required(value: string, label: string): string | null {
  return value.trim() ? null : `${label} is required.`;
}
