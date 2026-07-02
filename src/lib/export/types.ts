export type ExportEvent = {
  slug: string;
  coupleName: string;
  weddingDate: string | null;
  venueName: string | null;
};

export type ExportResponse = {
  guestName: string;
  status: string;
  plusOneCount: number;
  mealOption: string | null;
  message: string | null;
  createdAt: string | null;
};

export type ExportSummary = {
  totalResponses: number;
  attending: number;
  declined: number;
  unsure: number;
  plusOneTotal: number;
};

export type ExportMealCount = {
  meal: string;
  count: number;
};

export type ExportMessage = {
  guestName: string;
  message: string;
  createdAt: string | null;
};

// XLSX Pro can reuse this normalized shape to produce Summary, Guest List,
// Meal Count, and Messages sheets without touching dashboard rendering code.
export type DashboardExportData = {
  event: ExportEvent;
  responses: ExportResponse[];
  summary: ExportSummary;
  mealCounts: ExportMealCount[];
  messages: ExportMessage[];
};
