import { CalendarDays, MapPin } from "lucide-react";
import { submitRsvpAction } from "@/app/actions";
import { RsvpForm } from "@/components/rsvp-form";
import { formatEventDate, getCoupleName } from "@/lib/events";
import { weddingEvent } from "@/lib/mock-data";
import { createSupabaseServerClient, hasSupabaseEnv } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function RsvpPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!hasSupabaseEnv()) {
    return <RsvpError title="Supabase is not configured" body="Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to run live RSVP pages." />;
  }

  const supabase = createSupabaseServerClient();
  const { data: event, error } = await supabase.from("events").select("*").eq("slug", slug).single();

  if (error || !event) {
    return <RsvpError title="Invitation not found" body="This RSVP link does not match an active wedding event." />;
  }

  const coupleName = getCoupleName(event);
  const submitAction = submitRsvpAction.bind(null, event.id);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d8a49b33,transparent_32%),linear-gradient(135deg,#fbf7ef,#f2eadc)] px-4 py-4 text-ink sm:px-8 sm:py-8">
      <section className="mx-auto grid w-full max-w-5xl gap-4 lg:grid-cols-[0.86fr_1fr] lg:items-center">
        <article className="relative overflow-hidden rounded-[2rem] border border-champagne/40 bg-ivory p-5 shadow-[0_30px_100px_rgba(36,33,29,0.13)] sm:rounded-[2.5rem] sm:p-10">
          <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-champagne/30" />
          <div className="ornament mx-auto hidden h-7 w-44 opacity-75 min-[430px]:block sm:h-9 sm:w-52" />
          <div className="relative py-4 text-center sm:py-14">
            <p className="font-serif text-5xl font-semibold leading-none sm:text-7xl">{coupleName}</p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-ink/62 sm:mt-6 sm:leading-7">
              {event.greeting_message || "Together with their families, invite you to an evening of vows, dinner, and dancing."}
            </p>
            <div className="mx-auto my-4 h-px w-28 bg-champagne/60 sm:my-8 sm:w-32" />
            <div className="grid gap-2 text-sm text-ink/70 sm:gap-4">
              <p className="flex items-center justify-center gap-2 leading-6">
                <CalendarDays size={16} className="text-sage" />
                {formatEventDate(event.wedding_date)}
              </p>
              <p className="flex items-center justify-center gap-2 leading-6">
                <MapPin size={16} className="text-sage" />
                {[event.venue_name, event.venue_address].filter(Boolean).join(", ") || "Venue to be announced"}
              </p>
            </div>
          </div>
          <div className="ornament mx-auto hidden h-9 w-52 rotate-180 opacity-75 sm:block" />
        </article>

        <div>
          <p className="mb-3 text-center font-serif text-4xl font-semibold lg:text-left">Kindly reply</p>
          <RsvpForm coupleName={coupleName} mealOptions={weddingEvent.mealOptions} submitAction={submitAction} />
        </div>
      </section>
    </main>
  );
}

function RsvpError({ title, body }: { title: string; body: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-5 text-ink">
      <div className="max-w-md rounded-[2rem] border border-champagne/35 bg-white/75 p-8 text-center shadow-[0_24px_80px_rgba(36,33,29,0.10)]">
        <h1 className="font-serif text-5xl font-semibold">{title}</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">{body}</p>
      </div>
    </main>
  );
}
