import type { DashboardExportData } from "./types";
import type { ResponseRow } from "@/lib/events";
import type { Guest } from "@/lib/mock-data";

export function buildDashboardExportData({
  event,
  responses,
  summary,
  mealCounts,
}: DashboardExportData) {
  return { event, responses, summary, mealCounts, messages: responsesToMessages(responses) };
}

export function buildSupabaseExportResponses(responses: ResponseRow[]) {
  return responses.map((response) => ({
    guestName: response.guest_name,
    status: response.status,
    plusOneCount: response.plus_one_count ?? 0,
    mealOption: response.meal_option,
    message: response.message,
    createdAt: response.created_at,
  }));
}

export function buildMockExportResponses(guests: Guest[]) {
  return guests.map((guest) => ({
    guestName: guest.name,
    status: guest.status,
    plusOneCount: guest.plusOnes,
    mealOption: guest.meal === "Pending" ? null : guest.meal,
    message: guest.message || null,
    createdAt: null,
  }));
}

function responsesToMessages(responses: DashboardExportData["responses"]) {
  return responses
    .filter((response) => response.message)
    .map((response) => ({
      guestName: response.guestName,
      message: response.message ?? "",
      createdAt: response.createdAt,
    }));
}
