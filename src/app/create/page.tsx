import Link from "next/link";
import { Copy, Palette, Settings2, Timer, WandSparkles } from "lucide-react";
import { createEventAction } from "@/app/actions";
import { Brand } from "@/components/brand";
import { Field, inputClass } from "@/components/ui";
import { weddingEvent } from "@/lib/mock-data";

export default async function CreatePage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const error = params?.error;

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Brand />
        <Link href="/dashboard/demo" className="text-sm font-semibold text-ink/60 hover:text-ink">
          Dashboard demo
        </Link>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[0.78fr_1fr]">
        <div className="lg:pt-10">
          <h1 className="font-serif text-6xl font-semibold leading-none sm:text-7xl">Create your wedding event.</h1>
          <p className="mt-6 max-w-md text-base leading-7 text-ink/65">
            A short setup flow for the details guests need. The demo link is ready to preview immediately.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage/12 px-4 py-2 text-sm font-semibold text-sage">
            <Timer size={16} />
            Designed to finish in under 5 minutes
          </div>
          <div className="mt-8 rounded-[1.5rem] border border-champagne/30 bg-white/65 p-5">
            <div className="flex items-center gap-3">
              <WandSparkles className="text-champagne" size={20} />
              <p className="text-sm font-semibold">Generated public RSVP link</p>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-ivory">
              <span className="truncate text-sm">{weddingEvent.publicLink}</span>
              <Copy size={16} className="shrink-0 text-champagne" />
            </div>
          </div>
        </div>

        <form action={createEventAction} className="rounded-[2rem] border border-champagne/30 bg-white/78 p-5 shadow-[0_24px_80px_rgba(36,33,29,0.10)] sm:p-8">
          {error ? (
            <div className="mb-5 rounded-2xl bg-rose/15 px-4 py-3 text-sm font-medium text-ink">
              Could not create event: {decodeURIComponent(error)}
            </div>
          ) : null}
          <section>
            <h2 className="font-serif text-3xl font-semibold">Wedding details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Partner one">
                <input className={inputClass} name="brideName" defaultValue="Mina" required />
              </Field>
              <Field label="Partner two">
                <input className={inputClass} name="groomName" defaultValue="Joon" required />
              </Field>
              <Field label="Wedding date">
                <input className={inputClass} name="weddingDate" type="date" defaultValue="2026-09-19" />
              </Field>
              <Field label="Ceremony time">
                <input className={inputClass} name="ceremonyTime" type="time" defaultValue="16:30" />
              </Field>
              <Field label="Venue name">
                <input className={inputClass} name="venueName" defaultValue={weddingEvent.venue} />
              </Field>
              <Field label="Location">
                <input className={inputClass} name="venueAddress" defaultValue={weddingEvent.location} />
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Greeting message">
                <textarea
                  className={`${inputClass} min-h-24 py-3`}
                  name="greetingMessage"
                  defaultValue="Together with their families, invite you to an evening of vows, dinner, and dancing."
                />
              </Field>
            </div>
          </section>

          <section className="mt-7 rounded-[1.5rem] bg-linen/75 p-4">
            <div className="flex items-center gap-2">
              <Settings2 size={18} className="text-sage" />
              <h2 className="font-serif text-3xl font-semibold">RSVP options</h2>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-[0.72fr_1fr]">
              <Field label="Total invited">
                <input className={inputClass} type="number" defaultValue={weddingEvent.totalInvited} />
              </Field>
              <Field label="Meal choices">
                <input className={inputClass} defaultValue={weddingEvent.mealOptions.join(", ")} />
              </Field>
            </div>
          </section>

          <section className="mt-7 rounded-[1.5rem] border border-champagne/25 p-4">
            <div className="flex items-center gap-2">
              <Palette size={18} className="text-rose" />
              <h2 className="font-serif text-3xl font-semibold">Theme</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["Garden ivory", "Sage classic", "Soft rose"].map((theme, index) => (
                <label
                  key={theme}
                  className={`rounded-2xl border p-4 text-sm font-semibold ${
                    index === 0 ? "border-sage bg-sage/10 text-sage" : "border-champagne/30 bg-white/65 text-ink/65"
                  }`}
                >
                  <input className="sr-only" name="theme" type="radio" value={theme.toLowerCase().replaceAll(" ", "-")} defaultChecked={index === 0} />
                  {theme}
                </label>
              ))}
            </div>
          </section>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-ivory transition hover:bg-[#3a342d]"
            >
              Create RSVP link
            </button>
            <Link
              href="/dashboard/demo"
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-champagne/45 px-6 text-sm font-semibold text-ink transition hover:bg-linen"
            >
              View dashboard
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
