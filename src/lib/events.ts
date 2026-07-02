import type { Database } from "@/lib/database.types";

export type EventRow = Database["public"]["Tables"]["events"]["Row"];
export type ResponseRow = Database["public"]["Tables"]["responses"]["Row"];
export type ResponseStatus = ResponseRow["status"];

export type DashboardStats = {
  totalResponses: number;
  attending: number;
  declined: number;
  unsure: number;
  plusOnes: number;
  meals: Array<{ meal: string; count: number }>;
  messages: ResponseRow[];
};

export function formatEventDate(date: string | null) {
  if (!date) return "Date to be announced";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date(date));
}

export function getCoupleName(event: Pick<EventRow, "couple_name" | "bride_name" | "groom_name">) {
  if (event.couple_name) return event.couple_name;
  return [event.bride_name, event.groom_name].filter(Boolean).join(" & ") || "The couple";
}

export function slugifyEventName(brideName: string, groomName: string) {
  const base = `${brideName}-${groomName}`
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 48);

  return `${base || "wedding"}-${Math.random().toString(36).slice(2, 7)}`;
}

export function calculateDashboardStats(responses: ResponseRow[]): DashboardStats {
  const mealMap = new Map<string, number>();

  for (const response of responses) {
    if (response.meal_option) {
      mealMap.set(response.meal_option, (mealMap.get(response.meal_option) ?? 0) + 1);
    }
  }

  return {
    totalResponses: responses.length,
    attending: responses.filter((response) => response.status === "attending").length,
    declined: responses.filter((response) => response.status === "declined").length,
    unsure: responses.filter((response) => response.status === "unsure").length,
    plusOnes: responses.reduce((total, response) => total + (response.plus_one_count ?? 0), 0),
    meals: Array.from(mealMap, ([meal, count]) => ({ meal, count })),
    messages: responses.filter((response) => response.message),
  };
}
