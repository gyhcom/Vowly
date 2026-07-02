import { headers } from "next/headers";
import Link from "next/link";
import { Mail, MessageSquareText, UsersRound, Utensils } from "lucide-react";
import { Brand } from "@/components/brand";
import { DashboardActions } from "@/components/dashboard-actions";
import { calculateDashboardStats, formatEventDate, getCoupleName } from "@/lib/events";
import { buildDashboardExportData, buildSupabaseExportResponses } from "@/lib/export/builders";
import { createSupabaseServerClient, hasSupabaseEnv } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ key?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;

  if (!hasSupabaseEnv()) {
    return <DashboardError title="Supabase is not configured" body="Add Supabase environment variables, run the schema SQL, then create an event." />;
  }

  const supabase = createSupabaseServerClient();
  const { data: event, error: eventError } = await supabase.from("events").select("*").eq("slug", slug).single();

  if (eventError || !event) {
    return <DashboardError title="Event not found" body="This dashboard link does not match an active wedding event." />;
  }

  if (!query?.key || query.key !== event.owner_token) {
    return <DashboardError title="This dashboard link is private." body="Use the private dashboard link created for the couple to view responses." />;
  }

  const { data: responseRows, error: responsesError } = await supabase
    .from("responses")
    .select("*")
    .eq("event_id", event.id)
    .order("created_at", { ascending: false });

  const responses = responseRows ?? [];
  const stats = calculateDashboardStats(responses);
  const coupleName = getCoupleName(event);
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const publicLink = `${protocol}://${host}/rsvp/${event.slug}`;

  const statCards = [
    { label: "Total responses", value: stats.totalResponses, helper: "submitted replies", tone: "bg-ink text-ivory" },
    { label: "Attending", value: stats.attending, helper: "confirmed yes", tone: "bg-sage text-white" },
    { label: "Declined", value: stats.declined, helper: "cannot attend", tone: "bg-rose/25 text-ink" },
    { label: "Unsure", value: stats.unsure, helper: "need follow-up", tone: "bg-champagne/25 text-ink" },
    { label: "Plus ones", value: stats.plusOnes, helper: "extra guests", tone: "bg-white text-ink" },
  ];

  const exportData = buildDashboardExportData({
    event: {
      slug: event.slug,
      coupleName,
      weddingDate: event.wedding_date,
      venueName: event.venue_name,
    },
    responses: buildSupabaseExportResponses(responses),
    summary: {
      totalResponses: stats.totalResponses,
      attending: stats.attending,
      declined: stats.declined,
      unsure: stats.unsure,
      plusOneTotal: stats.plusOnes,
    },
    mealCounts: stats.meals,
    messages: [],
  });

  return (
    <main className="min-h-screen bg-[#f7f1e7] text-ink">
      <header className="border-b border-champagne/25 bg-ivory/85">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Brand />
          <div className="flex flex-wrap items-center gap-3">
            <DashboardActions publicLink={publicLink} dashboardLink={`${protocol}://${host}/dashboard/${event.slug}?key=${event.owner_token}`} exportData={exportData} />
            <Link
              href={`/rsvp/${event.slug}`}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-champagne/45 px-4 text-sm font-semibold text-ink hover:bg-linen"
            >
              View RSVP Page
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8">
        {responsesError ? (
          <div className="mb-6 rounded-2xl bg-rose/15 px-4 py-3 text-sm font-medium text-ink">
            Could not load responses: {responsesError.message}
          </div>
        ) : null}

        <div className="mb-6 rounded-[1.35rem] border border-champagne/30 bg-white/70 px-5 py-4 text-sm font-medium leading-6 text-ink/70">
          Save this private dashboard link. Anyone with this link can view RSVP responses.
        </div>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-serif text-5xl font-semibold sm:text-6xl">{coupleName}</h1>
            <p className="mt-3 text-sm text-ink/60">
              {formatEventDate(event.wedding_date)} · {event.venue_name || "Venue to be announced"}
            </p>
          </div>
          <div className="rounded-2xl border border-champagne/25 bg-white/70 px-4 py-3 text-sm text-ink/65">
            Public link: <span className="font-semibold text-ink">{publicLink}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {statCards.map((stat) => (
            <article key={stat.label} className={`rounded-[1.35rem] border border-champagne/20 p-5 shadow-sm ${stat.tone}`}>
              <p className="text-sm opacity-70">{stat.label}</p>
              <p className="mt-3 font-serif text-5xl font-semibold">{stat.value}</p>
              <p className="mt-2 text-xs opacity-55">{stat.helper}</p>
            </article>
          ))}
        </div>

        {responses.length === 0 ? (
          <section className="mt-8 rounded-[1.75rem] border border-champagne/25 bg-white/72 p-8 text-center">
            <h2 className="font-serif text-4xl font-semibold">No responses yet</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ink/62">
              Share the RSVP link with guests. Their replies, meal choices, plus-ones, and messages will appear here.
            </p>
          </section>
        ) : (
          <>
            <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[0.88fr_1.12fr]">
              <section className="min-w-0 rounded-[1.75rem] border border-champagne/25 bg-ivory/75 p-5">
                <div className="mb-5 flex items-center gap-3">
                  <Utensils className="text-sage" size={22} />
                  <h2 className="font-serif text-3xl font-semibold">Meal count</h2>
                </div>
                <div className="grid gap-4">
                  {stats.meals.length ? stats.meals.map((item) => (
                    <div key={item.meal}>
                      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                        <span className="truncate font-medium" title={item.meal}>{item.meal}</span>
                        <span className="text-ink/55">{item.count}</span>
                      </div>
                      <div className="h-3 rounded-full bg-white">
                        <div
                          className="h-3 rounded-full bg-sage"
                          style={{ width: `${Math.max(10, Math.round((item.count / Math.max(1, stats.attending)) * 100))}%` }}
                        />
                      </div>
                    </div>
                  )) : <p className="text-sm text-ink/55">No meal selections yet.</p>}
                </div>
              </section>

              <section className="min-w-0 rounded-[1.75rem] border border-champagne/25 bg-white/72 p-5">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <UsersRound className="text-sage" size={22} />
                    <h2 className="font-serif text-3xl font-semibold">Guest responses</h2>
                  </div>
                  <Mail size={18} className="text-champagne" />
                </div>
                <div className="max-w-full overflow-x-auto">
                  <table className="w-full min-w-[620px] table-fixed border-separate border-spacing-y-2 text-left text-sm">
                    <colgroup>
                      <col className="w-[25%]" />
                      <col className="w-[19%]" />
                      <col className="w-[15%]" />
                      <col className="w-[41%]" />
                    </colgroup>
                    <thead className="text-xs uppercase tracking-[0.14em] text-ink/42">
                      <tr>
                        <th className="px-3 py-2 font-semibold">Guest</th>
                        <th className="px-3 py-2 font-semibold">Status</th>
                        <th className="px-3 py-2 font-semibold">Plus-one</th>
                        <th className="px-3 py-2 font-semibold">Meal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {responses.map((response) => (
                        <tr key={response.id} className="bg-ivory/80">
                          <td className="rounded-l-2xl px-3 py-3 font-semibold">{response.guest_name}</td>
                          <td className="px-3 py-3 capitalize text-ink/65">{response.status}</td>
                          <td className="px-3 py-3 text-ink/65">{response.plus_one_count ?? 0}</td>
                          <td className="rounded-r-2xl px-3 py-3 text-ink/65" title={response.meal_option ?? "Pending"}>
                            <span className="block truncate">{response.meal_option ?? "Pending"}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            <section className="mt-6 grid gap-4 md:grid-cols-3">
              {["attending", "declined", "unsure"].map((status) => (
                <div key={status} className="rounded-[1.5rem] border border-champagne/25 bg-white/65 p-5">
                  <h3 className="font-serif text-2xl font-semibold capitalize">{status}</h3>
                  <div className="mt-4 grid gap-2">
                    {responses
                      .filter((response) => response.status === status)
                      .slice(0, 4)
                      .map((response) => (
                        <p key={response.id} className="rounded-2xl bg-ivory/80 px-3 py-2 text-sm font-medium text-ink/70">
                          {response.guest_name}
                        </p>
                      ))}
                  </div>
                </div>
              ))}
            </section>

            <section className="mt-6 rounded-[1.75rem] border border-champagne/25 bg-ivory/75 p-5">
              <div className="mb-5 flex items-center gap-3">
                <MessageSquareText className="text-rose" size={22} />
                <h2 className="font-serif text-3xl font-semibold">Guest messages</h2>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {stats.messages.length ? stats.messages.map((response) => (
                  <blockquote key={response.id} className="rounded-[1.35rem] bg-white/72 p-5">
                    <p className="text-sm leading-6 text-ink/70">&ldquo;{response.message}&rdquo;</p>
                    <footer className="mt-4 text-sm font-semibold">{response.guest_name}</footer>
                  </blockquote>
                )) : <p className="text-sm text-ink/55">No guest messages yet.</p>}
              </div>
            </section>
          </>
        )}
      </section>
    </main>
  );
}

function DashboardError({ title, body }: { title: string; body: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-5 text-ink">
      <div className="max-w-md rounded-[2rem] border border-champagne/35 bg-white/75 p-8 text-center shadow-[0_24px_80px_rgba(36,33,29,0.10)]">
        <h1 className="font-serif text-5xl font-semibold">{title}</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">{body}</p>
        <Link href="/create" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-ivory">
          Create event
        </Link>
      </div>
    </main>
  );
}
