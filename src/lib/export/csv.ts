import type { DashboardExportData } from "./types";

const CSV_HEADERS = [
  "guest_name",
  "status",
  "plus_one_count",
  "total_party_size",
  "meal_option",
  "message",
  "created_at",
];

function escapeCsvValue(value: string | number | null) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export function dashboardResponsesCsv(data: DashboardExportData) {
  const rows = data.responses.map((response) => [
    response.guestName,
    response.status,
    response.plusOneCount,
    1 + response.plusOneCount,
    response.mealOption,
    response.message,
    response.createdAt,
  ]);

  const csvBody = [CSV_HEADERS, ...rows]
    .map((row) => row.map((cell) => escapeCsvValue(cell)).join(","))
    .join("\r\n");

  return `\uFEFF${csvBody}`;
}

export function dashboardResponsesCsvFilename(data: DashboardExportData) {
  return `vowly-${data.event.slug}-responses.csv`;
}
