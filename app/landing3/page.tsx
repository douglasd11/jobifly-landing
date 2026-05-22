import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jobifly Landing 3 | Talent Conversations and Platform",
  description:
    "A combined Jobifly landing concept blending editorial expert conversations with a platform-style hiring narrative.",
};

const navItems = ["Experts", "Solutions", "Stories", "Resources"];

const heroTiles = [
  {
    label: "Operations",
    title: "Scale teams without carrying the hiring burden.",
    image: "/landing2/team-laptop-unsplash-optimized.jpg",
  },
  {
    label: "Customer Support",
    title: "Find bilingual talent ready for US time zones.",
    image: "/landing2/multiracial-colleagues-office-optimized.jpg",
  },
  {
    label: "People Ops",
    title: "Turn hiring, onboarding and payroll into one workflow.",
    image: "/landing2/colleagues-talking-office-optimized.jpg",
  },
  {
    label: "Advisory",
    title: "Talk to people who have built remote teams before.",
    image: "/landing2/business-team-modern-office-optimized.jpg",
  },
];

const metrics = [
  ["90%", "retention"],
  ["2x", "faster hiring"],
  ["40%", "cost savings"],
  ["5+", "talent pools"],
];

const trustMarks = ["Vetted talent", "Payroll support", "Remote onboarding", "US time zones"];

const expertCards = [
  ["Marketing & GTM", "Find campaign, content and growth operators.", "M"],
  ["Operations", "Build reliable back-office and process support.", "O"],
  ["Customer Service", "Add bilingual support talent without delay.", "C"],
  ["Tech", "Source vetted technical contributors for delivery.", "T"],
  ["Admin", "Reduce manual work with dependable remote assistants.", "A"],
  ["HR & Payroll", "Coordinate onboarding, compliance and continuity.", "HR"],
];

const steps = [
  ["01", "Share the role", "Define the work, communication needs, time zone overlap and experience level."],
  ["02", "Meet the shortlist", "Review vetted candidates and expert guidance on role fit, compensation and ramp."],
  ["03", "Launch with support", "Move from selection to onboarding with hiring, payroll and operating checkpoints."],
];

const stories = [
  {
    quote: "Jobifly helped us understand what kind of remote team we needed before we hired.",
    name: "Operations Director",
  },
  {
    quote: "The value was not just candidates. It was the judgment around who would actually work.",
    name: "Founder",
  },
];

const impactStats = [
  ["24+", "hours to respond"],
  ["5+", "talent categories"],
  ["95%", "candidate fit focus"],
];

export default function Landing3() {
  return (
    <main className="min-h-screen bg-[#f6f2ea] text-[#17130f] font-switzer">
      <section className="relative overflow-hidden bg-black text-white">
        <Image
          src="/landing2/team-laptop-unsplash-optimized.jpg"
          alt="Remote talent and business leaders"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-62"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.38),rgba(255,104,27,0.45))]" />
        <div className="absolute inset-0 jobifly-circle-bg opacity-55" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 to-transparent" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 text-sm sm:px-8">
          <a href="/landing3" className="text-lg font-black">
            Jobifly
          </a>
          <nav className="hidden items-center gap-7 text-white/76 lg:flex">
            {navItems.map((item) => (
              <a key={item} href="#solutions" className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full bg-[#ff681b] px-5 py-2 font-black text-white">
            Get Started
          </a>
        </header>

        <div className="relative z-10 mx-auto grid min-h-[760px] max-w-7xl content-end gap-10 px-5 pb-12 pt-36 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-white/70">
              Talent / Advisory / Platform
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[0.94] tracking-tight font-teodor sm:text-7xl lg:text-8xl">
              One conversation can change how you build your team.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/78">
              Jobifly connects companies with vetted remote workers and experienced talent advisors who know how hiring really works.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#experts" className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#17130f]">
                Browse experts
              </a>
              <a href="#solutions" className="rounded-full border border-white/40 px-6 py-3 text-sm font-black text-white">
                See the platform
              </a>
            </div>
          </div>

          <div className="rounded-[18px] bg-white/12 p-4 backdrop-blur">
            <div className="grid grid-cols-2 gap-3">
              {metrics.map(([value, label]) => (
                <div key={label} className="rounded-[12px] bg-black/25 p-5">
                  <p className="text-4xl font-normal font-teodor">{value}</p>
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.16em] text-[#ffc091]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-1 bg-[#17130f] px-3 pb-16 sm:px-5">
        <div className="mx-auto grid max-w-[1500px] gap-3 md:grid-cols-4">
          {heroTiles.map((tile) => (
            <article key={tile.label} className="relative min-h-[320px] overflow-hidden rounded-[14px] text-white">
              <Image src={tile.image} alt={tile.label} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent" />
              <div className="relative z-10 flex min-h-[320px] flex-col justify-between p-5">
                <p className="text-xs font-black uppercase tracking-[0.16em]">{tile.label}</p>
                <h2 className="max-w-xs text-2xl font-semibold leading-tight font-teodor">{tile.title}</h2>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center justify-center gap-4 rounded-full border border-white/14 bg-white px-6 py-5 text-center text-sm font-semibold text-[#17130f] shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:flex-row">
          <span>Trusted by teams building remote operations</span>
          <span className="hidden h-5 w-px bg-black/12 sm:block" />
          <span className="text-[#ff681b]">★★★★★</span>
        </div>
      </section>

      <section id="experts" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <h2 className="text-4xl font-semibold leading-tight font-teodor sm:text-6xl">
              Experts for the roles you need filled.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-black/62">
              Borrowing from expert networks and platform-style support, Jobifly gives your team a practical path from uncertainty to qualified remote talent.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {expertCards.map(([title, body, icon]) => (
              <article key={title} className="rounded-[12px] border border-black/8 bg-[#f6f2ea] p-6">
                <div className="mb-12 grid size-10 place-items-center rounded-full bg-[#ff681b] text-xs font-black text-white">
                  {icon}
                </div>
                <h3 className="text-2xl font-semibold font-teodor">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-black/60">{body}</p>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-3 rounded-full border border-black/10 bg-white px-6 py-4 shadow-[0_18px_55px_rgba(0,0,0,0.06)] sm:grid-cols-4">
            {trustMarks.map((mark) => (
              <div key={mark} className="flex items-center justify-center gap-2 text-center text-xs font-black uppercase tracking-[0.12em] text-black/55">
                <span className="size-2 rounded-full bg-[#ff681b]" />
                {mark}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#17130f] px-6 py-16 text-white shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:px-10">
          <div className="absolute inset-0 jobifly-dark-circle-bg opacity-80" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffb12b]">Impact snapshot</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight font-teodor sm:text-6xl">
                Built for teams that need momentum.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-white/68">
              Inspired by the reference, this band gives the page a stronger middle anchor while keeping the current Jobifly story intact.
            </p>
          </div>
          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            {impactStats.map(([value, label]) => (
              <div key={label} className="rounded-[18px] border border-white/12 bg-white/[0.06] p-7">
                <p className="text-6xl font-bold leading-none font-teodor">{value}</p>
                <p className="mt-4 text-sm font-black uppercase tracking-[0.14em] text-white/62">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-[#fff7f1] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff681b]">Integrated hiring support</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight font-teodor sm:text-6xl">
              A platform feeling with real humans behind it.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr_1fr] lg:items-center">
            <div className="grid gap-5">
              <p className="text-sm leading-7 text-black/62">Improve hiring decisions with clearer role definition, compensation guidance and talent-market context.</p>
              <p className="text-sm leading-7 text-black/62">Control costs by building remote teams around the work that actually needs to happen.</p>
            </div>
            <div className="rounded-[18px] bg-white p-4 shadow-[0_34px_90px_rgba(255,104,27,0.14)]">
              <div className="relative overflow-hidden rounded-[14px] bg-[#ff681b] p-6 text-white">
                <Image
                  src="/landing2/team-laptop-unsplash-optimized.jpg"
                  alt="Hiring platform preview"
                  width={900}
                  height={600}
                  className="h-72 w-full rounded-[12px] object-cover"
                />
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {["Shortlist", "Payroll", "Onboarding"].map((item) => (
                    <div key={item} className="rounded-[8px] bg-white/18 px-3 py-4 text-center text-xs font-black">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-5">
              <p className="text-sm leading-7 text-black/62">Elevate the candidate and client experience with structured check-ins and onboarding support.</p>
              <p className="text-sm leading-7 text-black/62">Protect continuity with a partner accountable for fit, follow-through and operational detail.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ff681b]">How it works</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight font-teodor sm:text-6xl">
                Clarity starts with a real conversation.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-black/62">
              No bloated hiring funnel. We start with the work you need done, pressure-test the role with people who understand execution, then bring you candidates who match the reality of the job.
            </p>
          </div>

          <div className="relative mt-14 grid gap-5 lg:grid-cols-3">
            <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-[#ff681b]/45 to-transparent lg:block" />
            {steps.map(([num, title, body]) => (
              <article key={num} className="relative rounded-[16px] border border-black/8 bg-[#f6f2ea] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="grid size-20 place-items-center rounded-full bg-[#ff681b] text-3xl font-bold text-white font-teodor">
                    {num}
                  </span>
                  <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#ff681b]">
                    Step
                  </span>
                </div>
                <h3 className="mt-10 text-3xl font-semibold leading-tight font-teodor">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-black/62">{body}</p>
                <div className="mt-8 grid gap-2 text-sm font-semibold text-black/58">
                  <span className="rounded-[8px] bg-white px-4 py-3">Clear next action</span>
                  <span className="rounded-[8px] bg-white px-4 py-3">Advisor-led review</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="stories" className="relative overflow-hidden bg-[#ff681b] px-5 py-24 text-white sm:px-8">
        <div className="absolute inset-0 jobifly-circle-bg opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-semibold leading-tight font-teodor sm:text-6xl">
              Advice from experience, not ego.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/78">
              A human conversation helps teams avoid hiring guesses and move toward roles, workers and systems that fit.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {stories.map((story) => (
              <blockquote key={story.name} className="rounded-[14px] bg-white p-8 text-[#17130f]">
                <p className="text-3xl font-semibold leading-tight font-teodor">{story.quote}</p>
                <footer className="mt-8 text-sm font-black text-[#ff681b]">{story.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f6f2ea] px-5 py-24 sm:px-8">
        <div className="relative mx-auto min-h-[470px] max-w-7xl overflow-hidden rounded-[18px] text-white">
          <Image
            src="/landing2/multiracial-colleagues-office-optimized.jpg"
            alt="Jobifly team ready to help"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/48" />
          <div className="absolute inset-0 jobifly-circle-bg opacity-45" />
          <div className="relative z-10 flex min-h-[470px] max-w-2xl flex-col justify-end p-8 sm:p-12">
            <h2 className="text-5xl font-bold leading-tight font-teodor sm:text-7xl">Ready when you are.</h2>
            <p className="mt-4 text-base leading-7 text-white/78">
              Tell Jobifly what you are building. We will help you find the right people and the right conversation.
            </p>
            <a href="https://jobifly.com/#hs_cos_wrapper_widget_1710785034187" className="mt-7 w-fit rounded-full bg-white px-6 py-3 text-sm font-black text-[#17130f]">
              Book a consultation
            </a>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-black px-5 py-20 text-white sm:px-8">
        <div className="absolute inset-0 jobifly-dark-circle-bg opacity-65" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-[22vw] font-black leading-none tracking-tighter text-white/10">Jobifly</p>
          <div className="grid gap-12 border-t border-white/12 pt-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <p className="max-w-sm text-sm leading-7 text-white/62">
              Remote talent, expert conversations and operational support for companies building better teams.
            </p>
            {["Explore", "Company", "Connect"].map((column) => (
              <div key={column}>
                <h3 className="text-sm font-black">{column}</h3>
                <ul className="mt-5 grid gap-3 text-sm text-white/55">
                  <li>Experts</li>
                  <li>Solutions</li>
                  <li>Stories</li>
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/45 sm:flex-row">
            <p>Copyright (c) 2026 Jobifly.</p>
            <div className="flex gap-5">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/landing2" className="hover:text-white">Landing2</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
