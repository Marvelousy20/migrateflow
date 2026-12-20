export type FieldMapping = {
  source: string;
  target: string;
};

export type TargetField = {
  name: string;
  required: boolean;
};

export type RowIssue = {
  row: number;
  field?: string;
  severity: "error" | "warning";
  message: string;
};

export type DuplicateGroup = {
  key: string;
  rows: number[];
};

export type ValidationResult = {
  accepted: number;
  rejected: number;
  unmapped: number;
  issues: RowIssue[];
  duplicates: DuplicateGroup[];
  mappedRows: string[][];
  mappedHeaders: string[];
};

const DATE_PATTERNS: { id: string; regex: RegExp }[] = [
  { id: "iso", regex: /^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2})?)?$/ },
  { id: "dmy-slash", regex: /^\d{1,2}\/\d{1,2}\/\d{4}$/ },
  { id: "dmy-dash", regex: /^\d{1,2}-\d{1,2}-\d{4}$/ },
  { id: "ymd-slash", regex: /^\d{4}\/\d{1,2}\/\d{1,2}$/ },
];

function looksLikeDateHeader(header: string): boolean {
  return /(date|created|updated|due|issued|opened|closed)/i.test(header);
}

function detectDateFormat(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  return DATE_PATTERNS.find((pattern) => pattern.regex.test(trimmed))?.id ?? "unrecognized";
}

export function validateMappedData({
  headers,
  rows,
  mapping,
  targetFields,
}: {
  headers: string[];
  rows: string[][];
  mapping: FieldMapping[];
  targetFields: TargetField[];
}): ValidationResult {
  const sourceIndex = new Map(headers.map((header, index) => [header, index]));
  const activeMapping = mapping.filter((item) => item.source && item.target);
  const mappedHeaders = activeMapping.map((item) => item.target);
  const mappedSources = new Set(activeMapping.map((item) => item.source));
  const unmapped = headers.filter((header) => !mappedSources.has(header)).length;
  const issues: RowIssue[] = [];
  const mappedRows: string[][] = [];
  const rejectedRows = new Set<number>();

  const requiredTargets = targetFields.filter((field) => field.required).map((field) => field.name);
  for (const required of requiredTargets) {
    if (!mappedHeaders.includes(required)) {
      issues.push({
        row: 1,
        field: required,
        severity: "error",
        message: `Required destination field “${required}” is not mapped.`,
      });
    }
  }

  const dateColumns = [
    ...activeMapping.filter((item) => looksLikeDateHeader(item.source) || looksLikeDateHeader(item.target)),
    ...headers
      .filter((header) => looksLikeDateHeader(header) && !activeMapping.some((item) => item.source === header))
      .map((header) => ({ source: header, target: header })),
  ];
  const formatsByColumn = new Map<string, Set<string>>();

  rows.forEach((row, index) => {
    const sourceRow = index + 2;
    const mapped = activeMapping.map((item) => {
      const column = sourceIndex.get(item.source);
      return column === undefined ? "" : (row[column] ?? "");
    });
    mappedRows.push(mapped);

    for (const required of requiredTargets) {
      const targetIndex = mappedHeaders.indexOf(required);
      if (targetIndex >= 0 && !mapped[targetIndex]?.trim()) {
        issues.push({
          row: sourceRow,
          field: required,
          severity: "error",
          message: `Required field “${required}” is empty.`,
        });
        rejectedRows.add(sourceRow);
      }
    }

    for (const column of dateColumns) {
      const sourceIdx = sourceIndex.get(column.source);
      const value = sourceIdx === undefined ? "" : (row[sourceIdx] ?? "");
      if (!value.trim()) continue;
      const format = detectDateFormat(value);
      if (!format) continue;
      const set = formatsByColumn.get(column.source) ?? new Set<string>();
      set.add(format);
      formatsByColumn.set(column.source, set);
      if (format === "unrecognized") {
        issues.push({
          row: sourceRow,
          field: column.source,
          severity: "warning",
          message: `Date value in “${column.source}” does not match a recognized format.`,
        });
      }
    }
  });

  for (const [column, formats] of formatsByColumn) {
    const recognized = [...formats].filter((format) => format !== "unrecognized");
    if (recognized.length > 1) {
      issues.push({
        row: 1,
        field: column,
        severity: "warning",
        message: `Column “${column}” contains mixed date formats.`,
      });
    }
  }

  const duplicateMap = new Map<string, number[]>();
  mappedRows.forEach((row, index) => {
    const key = row.map((value) => value.trim().toLowerCase()).join("\u0001");
    if (!key.replace(/\u0001/g, "")) return;
    const list = duplicateMap.get(key) ?? [];
    list.push(index + 2);
    duplicateMap.set(key, list);
  });

  const duplicates = [...duplicateMap.entries()]
    .filter(([, groupRows]) => groupRows.length > 1)
    .map(([key, groupRows]) => ({ key, rows: groupRows }));

  for (const group of duplicates) {
    for (const row of group.rows) {
      issues.push({
        row,
        severity: "warning",
        message: "Exact duplicate candidate. Records are not merged automatically.",
      });
    }
  }

  const rejected = rejectedRows.size;
  const accepted = Math.max(rows.length - rejected, 0);

  return {
    accepted,
    rejected,
    unmapped,
    issues,
    duplicates,
    mappedRows,
    mappedHeaders,
  };
}

export function validationReportCsv(result: ValidationResult): string {
  const headers = ["row", "field", "severity", "message"];
  const rows = result.issues.map((issue) => [
    String(issue.row),
    issue.field ?? "",
    issue.severity,
    issue.message,
  ]);
  const lines = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")),
  ];
  return `${lines.join("\r\n")}\r\n`;
}
