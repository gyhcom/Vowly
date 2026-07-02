"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { slugifyEventName } from "@/lib/events";

export type RsvpActionState = {
  ok: boolean;
  error?: string;
};

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function createEventAction(formData: FormData) {
  const brideName = getString(formData, "brideName");
  const groomName = getString(formData, "groomName");
  const weddingDate = getString(formData, "weddingDate");
  const ceremonyTime = getString(formData, "ceremonyTime");
  const venueName = getString(formData, "venueName");
  const venueAddress = getString(formData, "venueAddress");
  const greetingMessage = getString(formData, "greetingMessage");
  const theme = getString(formData, "theme") || "classic-ivory";

  if (!brideName || !groomName) {
    redirect("/create?error=names");
  }

  const slug = slugifyEventName(brideName, groomName);
  const ownerToken = randomBytes(32).toString("base64url");
  const weddingDateTime = weddingDate
    ? new Date(`${weddingDate}T${ceremonyTime || "16:30"}:00`).toISOString()
    : null;

  let errorMessage: string | null = null;

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("events").insert({
      slug,
      owner_token: ownerToken,
      bride_name: brideName,
      groom_name: groomName,
      couple_name: `${brideName} & ${groomName}`,
      wedding_date: weddingDateTime,
      venue_name: venueName || null,
      venue_address: venueAddress || null,
      greeting_message: greetingMessage || "Together with their families, invite you to an evening of vows, dinner, and dancing.",
      theme,
    });

    errorMessage = error?.message ?? null;
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Unable to create event.";
  }

  if (errorMessage) {
    redirect(`/create?error=${encodeURIComponent(errorMessage)}`);
  }

  redirect(`/dashboard/${slug}?key=${ownerToken}`);
}

export async function submitRsvpAction(
  eventId: string,
  _state: RsvpActionState,
  formData: FormData,
): Promise<RsvpActionState> {
  const guestName = getString(formData, "guestName");
  const status = getString(formData, "status");
  const plusOneCount = Number(getString(formData, "plusOneCount") || "0");
  const mealOption = getString(formData, "mealOption");
  const message = getString(formData, "message");

  if (!guestName) {
    return { ok: false, error: "Please enter your name." };
  }

  if (!["attending", "declined", "unsure"].includes(status)) {
    return { ok: false, error: "Please choose your RSVP status." };
  }

  let errorMessage: string | null = null;

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("responses").insert({
      event_id: eventId,
      guest_name: guestName,
      status: status as "attending" | "declined" | "unsure",
      plus_one_count: Number.isFinite(plusOneCount) ? Math.max(0, plusOneCount) : 0,
      meal_option: mealOption || null,
      message: message || null,
    });

    errorMessage = error?.message ?? null;
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Unable to submit RSVP.";
  }

  if (errorMessage) {
    return { ok: false, error: errorMessage };
  }

  return { ok: true };
}
