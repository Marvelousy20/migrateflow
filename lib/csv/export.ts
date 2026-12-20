const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function sanitizeCsvCell(value: string): string {
  let next = value;
  if (FORMULA_PREFIX.test(next)) {
    next = `'${next}`;
  }
  if (/[",\n\r]/.test(next) || next.startsWith("'")) {
    return `"${next.replace(/"/g, '""')}"`;
  }
  return next;
}

export function toCsv(headers: string[], rows: string[][]): string {
  const lines = [
    headers.map(sanitizeCsvCell).join(","),
    ...rows.map((row) => headers.map((_, index) => sanitizeCsvCell(row[index] ?? "")).join(",")),
  ];
  return `${lines.join("\r\n")}\r\n`;
}

export function downloadTextFile(filename: string, contents: string, type: string) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
