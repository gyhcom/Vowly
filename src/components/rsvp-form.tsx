"use client";

import { useActionState, useState } from "react";
import { Check, Heart, Send, Sparkles } from "lucide-react";
import { weddingEvent } from "@/lib/mock-data";
import type { RsvpActionState } from "@/app/actions";
import { Field, inputClass } from "./ui";

const statuses = [
  { value: "attending", label: "Attending" },
  { value: "declined", label: "Declined" },
  { value: "unsure", label: "Unsure" },
] as const;

type RsvpFormProps = {
  coupleName?: string;
  mealOptions?: string[];
  submitAction?: (state: RsvpActionState, formData: FormData) => Promise<RsvpActionState>;
};

export function RsvpForm({
  coupleName = weddingEvent.couple,
  mealOptions = weddingEvent.mealOptions,
  submitAction,
}: RsvpFormProps) {
  const [status, setStatus] = useState<(typeof statuses)[number]["value"]>("attending");
  const [guestName, setGuestName] = useState("Hana Lee");
  const [localSubmitted, setLocalSubmitted] = useState(false);
  const [dismissedSuccess, setDismissedSuccess] = useState(false);
  const [state, formAction, isPending] = useActionState<RsvpActionState, FormData>(
    submitAction ?? (async () => ({ ok: true })),
    { ok: false },
  );
  const firstName = guestName.trim().split(/\s+/)[0] || "Hana";
  const submitted = localSubmitted || (state.ok && !dismissedSuccess);

  if (submitted) {
    return (
      <div className="rounded-[2rem] border border-champagne/35 bg-white/85 p-7 text-center shadow-[0_24px_80px_rgba(36,33,29,0.10)]">
        <div className="ornament mx-auto mb-6 h-8 w-40 opacity-70" />
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-sage/15 text-sage">
          <Check size={26} />
        </div>
        <h2 className="font-serif text-5xl font-semibold leading-none text-ink">Thank you</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-ink/65">
          Thank you, {firstName}. Your response has been sent to {coupleName}.
        </p>
        <p className="mx-auto mt-5 flex items-center justify-center gap-2 text-xs font-medium text-champagne">
          <Sparkles size={14} />
          We cannot wait to celebrate together.
        </p>
        <button
          onClick={() => {
            setLocalSubmitted(false);
            setDismissedSuccess(true);
          }}
          className="mt-6 min-h-11 rounded-full border border-champagne/45 px-5 text-sm font-semibold text-ink transition hover:bg-linen"
        >
          Edit another response
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        setDismissedSuccess(false);
        if (!submitAction) {
          event.preventDefault();
          setLocalSubmitted(true);
        }
      }}
      action={formAction}
      className="rounded-[2rem] border border-champagne/35 bg-white/85 p-4 shadow-[0_24px_80px_rgba(36,33,29,0.10)] sm:p-7"
    >
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.24em] text-champagne">Choose your reply</p>
      <div className="grid grid-cols-3 gap-2 rounded-3xl bg-linen/70 p-2">
        {statuses.map((item) => (
          <button
            type="button"
            key={item.value}
            onClick={() => {
              setStatus(item.value);
              setDismissedSuccess(false);
            }}
            className={`min-h-12 rounded-2xl px-3 text-xs font-semibold transition sm:text-sm ${
              status === item.value ? "bg-ink text-ivory shadow-sm" : "text-ink/65 hover:bg-white/70"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <input type="hidden" name="status" value={status} />

      <div className="mt-5 grid gap-4">
        <Field label="Your name">
          <input
            className={inputClass}
            name="guestName"
            value={guestName}
            onChange={(event) => {
              setGuestName(event.target.value);
              setDismissedSuccess(false);
            }}
            placeholder="Hana Lee"
            required
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Plus-one count">
            <input className={inputClass} min="0" max="4" name="plusOneCount" type="number" defaultValue="0" />
          </Field>
          <Field label="Meal option">
            <select className={inputClass} name="mealOption" defaultValue={mealOptions[0] ?? ""}>
              {mealOptions.map((meal) => (
                <option key={meal}>{meal}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Short message">
          <textarea className={`${inputClass} min-h-24 py-3`} name="message" placeholder="Leave a note for the couple" />
        </Field>
      </div>

      {state.error ? (
        <p className="mt-4 rounded-2xl bg-rose/15 px-4 py-3 text-sm font-medium text-ink">{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-white transition hover:bg-[#6f846f] disabled:cursor-not-allowed disabled:opacity-65"
      >
        <Send size={16} />
        {isPending ? "Sending..." : "Send RSVP"}
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-ink/45">
        <Heart size={13} className="text-rose" />
        No app needed. Your response goes directly to the couple.
      </p>
    </form>
  );
}
