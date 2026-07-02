import { ArrowRight, CalendarHeart, ChartNoAxesCombined, CheckCircle2, Smartphone, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";
import { ButtonLink, SectionShell } from "@/components/ui";

const steps = [
  {
    icon: CalendarHeart,
    title: "Create in minutes",
    body: "Add the couple names, date, venue, RSVP options, and a simple visual theme.",
  },
  {
    icon: Smartphone,
    title: "Guests reply instantly",
    body: "They open one public link on any phone. No app, account, or download required.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Track every response",
    body: "See attendance, pending replies, meal counts, plus-ones, and messages in one place.",
  },
];

const valueProps = [
  "Beautiful public RSVP link",
  "No app install for guests",
  "One dashboard for every reply",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ivory text-ink">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Brand />
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/65 sm:flex">
          <a href="#flow" className="hover:text-ink">
            Flow
          </a>
          <a href="#preview" className="hover:text-ink">
            Preview
          </a>
          <ButtonLink href="/create" className="min-h-10 px-5">
            Start
          </ButtonLink>
        </nav>
        <ButtonLink href="/create" className="min-h-10 px-5 sm:hidden">
          Start
        </ButtonLink>
      </header>

      <SectionShell className="grid min-h-[calc(100vh-88px)] items-center gap-12 py-8 lg:grid-cols-[1fr_0.86fr] lg:py-12">
        <div>
          <h1 className="max-w-3xl font-serif text-6xl font-semibold leading-[0.94] tracking-normal text-ink sm:text-7xl lg:text-8xl">
            Beautiful wedding RSVP in 5 minutes.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-ink/68">
            Vowly helps couples publish an elegant RSVP link guests can open from any phone, then tracks every reply in one calm dashboard.
          </p>
          <div className="mt-6 grid gap-3">
            {valueProps.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-semibold text-ink/75">
                <CheckCircle2 size={18} className="text-sage" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/create">
              Create RSVP link
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href="/rsvp/demo" variant="secondary">
              View guest RSVP
            </ButtonLink>
          </div>
        </div>

        <div id="preview" className="relative">
          <div className="absolute -left-8 top-10 h-44 w-44 rounded-full bg-rose/25 blur-3xl" />
          <div className="absolute -right-10 bottom-10 h-52 w-52 rounded-full bg-sage/20 blur-3xl" />
          <div className="relative rounded-[2.25rem] border border-champagne/35 bg-white/72 p-5 shadow-[0_28px_90px_rgba(36,33,29,0.13)]">
            <div className="rounded-[1.75rem] border border-champagne/30 bg-ivory p-6 text-center">
              <div className="ornament mx-auto mb-7 h-8 w-44 opacity-80" />
              <p className="font-serif text-5xl font-semibold">Mina & Joon</p>
              <p className="mt-3 text-sm uppercase tracking-[0.32em] text-champagne">September 19, 2026</p>
              <div className="mx-auto my-8 h-px w-28 bg-champagne/50" />
              <p className="text-sm leading-6 text-ink/62">
                Join us for a garden ceremony, dinner, and a soft evening celebration.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-2">
                {["Attend", "Decline", "Unsure"].map((label, index) => (
                  <div
                    key={label}
                    className={`rounded-2xl px-3 py-4 text-xs font-semibold ${
                      index === 0 ? "bg-sage text-white" : "bg-white text-ink/60"
                    }`}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                ["84", "Invited"],
                ["36", "Attending"],
                ["18", "Pending"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-linen/80 p-4">
                  <p className="font-serif text-3xl font-semibold">{value}</p>
                  <p className="mt-1 text-xs text-ink/50">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <section id="flow" className="border-y border-champagne/25 bg-white/45 py-20">
        <SectionShell>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Sparkles className="mb-4 text-champagne" size={24} />
              <h2 className="font-serif text-5xl font-semibold">One link, every answer.</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-ink/62">
                The MVP focuses on the conversion path: create a wedding event, share a public guest page, and monitor responses without setup friction.
              </p>
            </div>
            <ButtonLink href="/dashboard/demo" variant="secondary">
              Open dashboard
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.title} className="rounded-[1.5rem] border border-champagne/25 bg-ivory/70 p-6">
                <step.icon className="text-sage" size={26} />
                <h3 className="mt-6 font-serif text-3xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/62">{step.body}</p>
              </article>
            ))}
          </div>
        </SectionShell>
      </section>
    </main>
  );
}
