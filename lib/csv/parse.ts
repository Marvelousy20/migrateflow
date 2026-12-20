export type MalformedRow = {
  row: number;
  reason: string;
};

export type ParsedCsv = {
  headers: string[];
  rows: string[][];
  malformed: MalformedRow[];
  delimiter: string;
};

function detectDelimiter(sample: string): string {
  const firstLine = sample.split(/\r\n|\n|\r/, 1)[0] ?? "";
  const candidates = [",", ";", "\t"];
  let best = ",";
  let bestCount = -1;
  for (const delimiter of candidates) {
    const count = firstLine.split(delimiter).length;
    if (count > bestCount) {
      best = delimiter;
      bestCount = count;
    }
  }
  return best;
}

export function parseCsv(text: string): ParsedCsv {
  const input = text.replace(/^\uFEFF/, "");
  const delimiter = detectDelimiter(input);
  const rows: string[][] = [];
  const malformed: MalformedRow[] = [];
  let field = "";
  let row: string[] = [];
  let inQuotes = false;
  let i = 0;
  let physicalRow = 1;

  const pushField = () => {
    row.push(field);
    field = "";
  };

  const pushRow = () => {
    const isEmpty = row.every((value) => value.trim() === "");
    if (!isEmpty) rows.push(row);
    row = [];
  };

  while (i < input.length) {
    const char = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (next === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      if (char === "\n") physicalRow += 1;
      field += char;
      i += 1;
      continue;
    }

    if (char === '"') {
      if (field.length === 0) {
        inQuotes = true;
        i += 1;
        continue;
      }
      malformed.push({
        row: physicalRow,
        reason: "Unexpected quote inside an unquoted field.",
      });
      field += char;
      i += 1;
      continue;
    }

    if (char === delimiter) {
      pushField();
      i += 1;
      continue;
    }

    if (char === "\r" || char === "\n") {
      pushField();
      pushRow();
      if (char === "\r" && next === "\n") i += 1;
      physicalRow += 1;
      i += 1;
      continue;
    }

    field += char;
    i += 1;
  }

  if (inQuotes) {
    malformed.push({
      row: physicalRow,
      reason: "Unclosed quoted field at the end of the file.",
    });
  }

  if (field.length > 0 || row.length > 0) {
    pushField();
    pushRow();
  }

  if (rows.length === 0) {
    return { headers: [], rows: [], malformed, delimiter };
  }

  const headers = rows[0].map((header, index) => header.trim() || `column_${index + 1}`);
  const dataRows = rows.slice(1);
  const width = headers.length;
  const normalized: string[][] = [];

  dataRows.forEach((dataRow, index) => {
    const sourceRow = index + 2;
    if (dataRow.length !== width) {
      malformed.push({
        row: sourceRow,
        reason: `Expected ${width} columns, found ${dataRow.length}.`,
      });
    }
    const padded = [...dataRow];
    while (padded.length < width) padded.push("");
    normalized.push(padded.slice(0, Math.max(width, padded.length)));
  });

  return { headers, rows: normalized, malformed, delimiter };
}
