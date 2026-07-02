import Link from "next/link";
import { Mail, MessageSquareText, UsersRound, Utensils } from "lucide-react";
import { Brand } from "@/components/brand";
import { DashboardActions } from "@/components/dashboard-actions";
import { buildDashboardExportData, buildMockExportResponses } from "@/lib/export/builders";
import { dashboardStats, guests, weddingEvent } from "@/lib/mock-data";

const statCards = [
  { label: "Total invited", value: weddingEvent.totalInvited, helper: "guest list size", tone: "bg-ink text-ivory" },
  { label: "Attending", value: dashboardStats.attending, helper: "confirmed yes", tone: "bg-sage text-white" },
  { label: "Declined", value: dashboardStats.declined, helper: "cannot attend", tone: "bg-rose/25 text-ink" },
  { label: "Unsure", value: dashboardStats.unsure, helper: "need follow-up", tone: "bg-champagne/25 text-ink" },
  { label: "Pending", value: dashboardStats.pending, helper: "not replied yet", tone: "bg-linen text-ink" },
  { label: "Plus ones", value: dashboardStats.plusOnes, helper: "extra guests", tone: "bg-white text-ink" },
];

export default function DashboardDemoPage() {
  const exportResponses = buildMockExportResponses(guests);
  const exportData = buildDashboardExportData({
    event: {
      slug: "demo",
      coupleName: weddingEvent.couple,
      weddingDate: weddingEvent.date,
      venueName: weddingEvent.venue,
    },
    responses: exportResponses,
    summary: {
      totalResponses: guests.length,
      attending: dashboardStats.attending,
      declined: dashboardStats.declined,
      unsure: dashboardStats.unsure,
      plusOneTotal: dashboardStats.plusOnes,
    },
    mealCounts: dashboardStats.meals,
    messages: [],
  });

  return (
    <main className="min-h-screen bg-[#f7f1e7] text-ink">
      <header className="border-b border-champagne/25 bg-ivory/85">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Brand />
          <div className="flex flex-wrap items-center gap-3">
            <DashboardActions publicLink={weddingEvent.publicLink} exportData={exportData} />
            <Link
              href="/rsvp/demo"
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-champagne/45 px-4 text-sm font-semibold text-ink hover:bg-linen"
            >
              View RSVP Page
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-serif text-5xl font-semibold sm:text-6xl">{weddingEvent.couple}</h1>
            <p className="mt-3 text-sm text-ink/60">
              {weddingEvent.date} · {weddingEvent.venue}
            </p>
          </div>
          <div className="rounded-2xl border border-champagne/25 bg-white/70 px-4 py-3 text-sm text-ink/65">
            Public link: <span className="font-semibold text-ink">{weddingEvent.publicLink}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {statCards.map((stat) => (
            <article key={stat.label} className={`rounded-[1.35rem] border border-champagne/20 p-5 shadow-sm ${stat.tone}`}>
              <p className="text-sm opacity-70">{stat.label}</p>
              <p className="mt-3 font-serif text-5xl font-semibold">{stat.value}</p>
              <p className="mt-2 text-xs opacity-55">{stat.helper}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <section className="min-w-0 rounded-[1.75rem] border border-champagne/25 bg-ivory/75 p-5">
            <div className="mb-5 flex items-center gap-3">
              <Utensils className="text-sage" size={22} />
              <h2 className="font-serif text-3xl font-semibold">Meal count</h2>
            </div>
            <div className="grid gap-4">
              {dashboardStats.meals.map((item) => (
                <div key={item.meal}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium">{item.meal}</span>
                    <span className="text-ink/55">{item.count}</span>
                  </div>
                  <div className="h-3 rounded-full bg-white">
                    <div
                      className="h-3 rounded-full bg-sage"
                      style={{ width: `${Math.max(10, Math.round((item.count / dashboardStats.attending) * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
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
                  {guests.map((guest) => (
                    <tr key={guest.id} className="bg-ivory/80">
                      <td className="rounded-l-2xl px-3 py-3 font-semibold">{guest.name}</td>
                      <td className="px-3 py-3 capitalize text-ink/65">{guest.status}</td>
                      <td className="px-3 py-3 text-ink/65">{guest.plusOnes}</td>
                      <td className="rounded-r-2xl px-3 py-3 text-ink/65" title={guest.meal}>
                        <span className="block truncate">{guest.meal}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-4">
          {["Attending", "Declined", "Unsure", "Pending"].map((status) => (
            <div key={status} className="rounded-[1.5rem] border border-champagne/25 bg-white/65 p-5">
              <h3 className="font-serif text-2xl font-semibold">{status}</h3>
              <div className="mt-4 grid gap-2">
                {guests
                  .filter((guest) => guest.status === status.toLowerCase())
                  .slice(0, 3)
                  .map((guest) => (
                    <p key={guest.id} className="rounded-2xl bg-ivory/80 px-3 py-2 text-sm font-medium text-ink/70">
                      {guest.name}
                    </p>
                  ))}
                {status === "Pending" && (
                  <p className="rounded-2xl bg-ivory/80 px-3 py-2 text-sm font-medium text-ink/70">
                    {dashboardStats.pending} guests still need a reminder
                  </p>
                )}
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
            {guests
              .filter((guest) => guest.message)
              .map((guest) => (
                <blockquote key={guest.id} className="rounded-[1.35rem] bg-white/72 p-5">
                  <p className="text-sm leading-6 text-ink/70">&ldquo;{guest.message}&rdquo;</p>
                  <footer className="mt-4 text-sm font-semibold">{guest.name}</footer>
                </blockquote>
              ))}
          </div>
        </section>
      </section>
    </main>
  );
}
