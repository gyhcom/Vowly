import { CalendarDays, MapPin } from "lucide-react";
import { RsvpForm } from "@/components/rsvp-form";
import { weddingEvent } from "@/lib/mock-data";

export default function RsvpDemoPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d8a49b33,transparent_32%),linear-gradient(135deg,#fbf7ef,#f2eadc)] px-4 py-4 text-ink sm:px-8 sm:py-8">
      <section className="mx-auto grid w-full max-w-5xl gap-4 lg:grid-cols-[0.86fr_1fr] lg:items-center">
        <article className="relative overflow-hidden rounded-[2rem] border border-champagne/40 bg-ivory p-5 shadow-[0_30px_100px_rgba(36,33,29,0.13)] sm:rounded-[2.5rem] sm:p-10">
          <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-champagne/30" />
          <div className="ornament mx-auto hidden h-7 w-44 opacity-75 min-[430px]:block sm:h-9 sm:w-52" />
          <div className="relative py-4 text-center sm:py-14">
            <p className="font-serif text-5xl font-semibold leading-none sm:text-7xl">{weddingEvent.couple}</p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-ink/62 sm:mt-6 sm:leading-7">
              Together with their families, invite you to an evening of vows, dinner, and dancing.
            </p>
            <div className="mx-auto my-4 h-px w-28 bg-champagne/60 sm:my-8 sm:w-32" />
            <div className="grid gap-2 text-sm text-ink/70 sm:gap-4">
              <p className="flex items-center justify-center gap-2 leading-6">
                <CalendarDays size={16} className="text-sage" />
                {weddingEvent.date} at {weddingEvent.time}
              </p>
              <p className="flex items-center justify-center gap-2 leading-6">
                <MapPin size={16} className="text-sage" />
                {weddingEvent.venue}, {weddingEvent.location}
              </p>
            </div>
          </div>
          <div className="ornament mx-auto hidden h-9 w-52 rotate-180 opacity-75 sm:block" />
        </article>

        <div>
          <p className="mb-3 text-center font-serif text-4xl font-semibold lg:text-left">Kindly reply</p>
          <RsvpForm />
        </div>
      </section>
    </main>
  );
}
