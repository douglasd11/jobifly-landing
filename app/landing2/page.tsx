import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jobifly Landing 2 | Remote Talent Platform",
  description:
    "Alternative Jobifly landing page inspired by a dark editorial platform design.",
};

const navItems = ["Solutions", "Capabilities", "Insights", "Company", "Why Jobifly"];

const heroCards = [
  {
    label: "Operations",
    title: "Remote hiring support built for speed",
    tone: "from-[#ff681b] to-[#ff9a43]",
  },
  {
    label: "Customer Care",
    title: "Bilingual teams ready to scale",
    tone: "from-[#f75d10] to-[#ffd4b4]",
  },
  {
    label: "Payroll",
    title: "Hiring, onboarding and compliance",
    tone: "from-[#5a514d] to-[#ff681b]",
  },
  {
    label: "Talent",
    title: "Vetted LATAM professionals",
    tone: "from-[#fff1e9] to-[#ff8b3d]",
  },
  {
    label: "Case Study",
    title: "We needed talent that could move fast with our team.",
    tone: "from-[#ffffff] to-[#fff1e9]",
    light: true,
  },
];

const metrics = [
  ["90%", "retention"],
  ["14+", "days to shortlist"],
  ["5+", "talent verticals"],
  ["24+", "hours to respond"],
];

const platformPoints = [
  {
    title: "Improve executive decisions",
    body: "Give leaders a clearer view of hiring needs, team capacity and near-term growth plans.",
  },
  {
    title: "Control costs",
    body: "Reduce overhead with remote professionals and a staffing model designed around real demand.",
  },
  {
    title: "Elevate the experience",
    body: "Support candidates and hiring managers with a structured, high-touch process.",
  },
  {
    title: "Protect the business",
    body: "Keep hiring aligned with payroll, onboarding, compliance and operational expectations.",
  },
];

const solutions = [
  {
    title: "Talent Advisory",
    body: "Because a partner should be a trusted extension of your team.",
  },
  {
    title: "Remote Staffing",
    body: "Because there is an easier way to build reliable teams.",
  },
  {
    title: "Outsourcing & HR",
    body: "Because being a great employer takes process and consistency.",
  },
  {
    title: "Platform Solutions",
    body: "Because optimizing people spend requires a holistic approach.",
    featured: true,
  },
];

const posts = [
  {
    title: "What growing companies should know before hiring remote LATAM talent",
    color: "bg-[#f2cc9d]",
  },
  {
    title: "Building a faster shortlist without lowering your hiring bar",
    color: "bg-[#ffd4b4]",
  },
  {
    title: "How payroll and onboarding affect the first 90 days",
    color: "bg-[#ffb37a]",
  },
];

const resources = [
  ["Hiring Guide", "Remote staffing benchmark"],
  ["Resource", "Executive hiring conversation"],
  ["Client Story", "A unified remote team experience"],
  ["Guide", "Benefits, payroll and containment"],
];

export default function Landing2() {
  return (
    <main className="min-h-screen bg-[#f7f3ec] text-[#4a4a4a]">
      <section className="relative overflow-hidden bg-[#ff681b] px-4 pb-12 pt-5 text-white sm:px-8">
        <div className="absolute inset-0 landing2-rings opacity-50" aria-hidden="true" />
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between text-sm">
          <a href="/landing2" className="flex items-center gap-2 font-black tracking-tight">
            <span className="grid size-5 place-items-center rounded-full bg-white text-[11px] text-[#ff681b]">J</span>
            <span>JOBIFLY</span>
          </a>
          <nav className="hidden items-center gap-8 text-white/78 lg:flex">
            {navItems.map((item) => (
              <a key={item} href="#solutions" className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <a href="#contact" className="hidden text-white/80 transition hover:text-white sm:inline">
              Log in
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white px-5 py-2 font-black text-[#ff681b] transition hover:bg-[#fff1e9]"
            >
              Get Started
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto max-w-6xl pb-10 pt-24 text-center">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-white/85">
            Code / Benefits / Risk
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-6xl">
            There&apos;s a reason growing companies trust Jobifly with their people strategy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/75">
            For companies that need remote teams, our advisory-first approach helps turn hiring complexity into a clear operating advantage.
          </p>
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1500px] gap-3 md:grid-cols-5">
          {heroCards.map((card) => (
            <article
              key={card.label}
              className={`min-h-[260px] overflow-hidden rounded-[10px] bg-gradient-to-br ${card.tone} p-5 shadow-[0_24px_50px_rgba(0,0,0,0.25)] ${
                card.light ? "text-[#4a4a4a]" : "text-white"
              }`}
            >
              <p className="text-xs font-black uppercase tracking-[0.16em] opacity-80">{card.label}</p>
              <h2 className="mt-24 max-w-[14rem] text-2xl font-medium leading-tight">{card.title}</h2>
            </article>
          ))}
        </div>

        <p className="relative z-10 mt-7 text-center text-xs font-semibold text-white/90">
          Jobifly is proud to partner with ambitious teams across industries
        </p>

        <div className="relative z-10 mx-auto mt-12 grid max-w-3xl grid-cols-2 rounded-[12px] bg-white/8 p-4 shadow-[0_30px_70px_rgba(0,0,0,0.22)] backdrop-blur md:grid-cols-4">
          {metrics.map(([value, label]) => (
            <div key={label} className="px-5 py-4">
              <p className="text-4xl font-medium text-white">{value}</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.14em] text-[#ffd4b4]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="-mt-1 rounded-t-[34px] bg-gradient-to-b from-white to-[#fff7f1] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-medium leading-tight tracking-tight text-[#4a4a4a]">
              One team leveraging one integrated platform
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#6b6b6b]">
              Jobifly stands apart from traditional partners because you get one team of advisors, recruiters and service specialists aligned to your business goals.
            </p>
            <a href="#solutions" className="mt-5 inline-flex text-sm font-black text-[#ff681b]">
              Why Jobifly -&gt;
            </a>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.35fr_1fr] lg:items-center">
            <div className="grid gap-10">
              {platformPoints.slice(0, 2).map((point) => (
                <article key={point.title}>
                  <h3 className="font-black text-[#4a4a4a]">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6b6b6b]">{point.body}</p>
                </article>
              ))}
            </div>

            <div className="rounded-[14px] bg-white p-5 shadow-[0_35px_90px_rgba(255,104,27,0.14)]">
              <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-[10px] bg-[#fff1e9] p-5">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8c6a5a]">Hiring spend</p>
                  <p className="mt-5 text-4xl font-medium text-[#4a4a4a]">$86.4M</p>
                  <p className="mt-2 text-sm text-[#8c6a5a]">managed pipeline</p>
                  <div className="mt-8 grid gap-3">
                    {["452 active candidates", "6.2% cost improvement", "1.08 fit score"].map((item) => (
                      <div key={item} className="rounded-[8px] bg-white px-4 py-3 text-sm font-semibold text-[#5a514d]">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-[10px] bg-[#fff1e9] p-5">
                  <div className="absolute right-[-20%] top-8 size-56 rounded-full bg-[#ff681b]" />
                  <Image
                    src="/jobifly/about-team.jpg"
                    alt="Jobifly team platform preview"
                    width={640}
                    height={420}
                    className="relative z-10 mt-12 h-56 w-full rounded-[8px] object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-10">
              {platformPoints.slice(2).map((point) => (
                <article key={point.title}>
                  <h3 className="font-black text-[#4a4a4a]">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6b6b6b]">{point.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-[#fff7f1] px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-xl text-4xl font-medium leading-tight tracking-tight text-[#4a4a4a]">
              People solutions for any size company, in any situation
            </h2>
            <p className="max-w-xl text-sm leading-7 text-[#6b6b6b]">
              We spent years guiding clients through every stage of growth and complexity. Our approach covers around the lifecycle of investor-backed companies and leaves room for wherever you are in your journey.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {solutions.map((solution) => (
              <article
                key={solution.title}
                className={`min-h-[290px] rounded-[8px] border border-[#f1dfd5] p-6 shadow-[0_18px_55px_rgba(255,104,27,0.1)] ${
                  solution.featured ? "bg-[#ff681b] text-white" : "bg-white text-[#4a4a4a]"
                }`}
              >
                <h3 className="text-xl font-medium">{solution.title}</h3>
                <p className={`mt-4 text-sm leading-7 ${solution.featured ? "text-white/84" : "text-[#6b6b6b]"}`}>
                  {solution.body}
                </p>
                <div className="mt-14 flex items-center justify-between">
                  <span className={`grid size-9 place-items-center rounded-full ${solution.featured ? "bg-white text-[#ff681b]" : "bg-[#ff681b] text-white"}`}>
                    -&gt;
                  </span>
                  <span className="size-24 rounded-full border border-current opacity-25" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-t-[28px] bg-[#ff681b] px-5 py-24 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-medium leading-tight tracking-tight">
              Impacting client success, from emerging startup to household name
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/72">
              Optimizing people operations, streamlining benefits administration, and elevating the employee experience are all part of the way Jobifly helps teams achieve their goals.
            </p>
            <a href="#resources" className="mt-6 inline-flex text-sm font-black text-white">
              View all client stories -&gt;
            </a>
          </div>

          <div className="mx-auto mt-14 max-w-4xl rounded-[12px] bg-white/20 p-3 shadow-[0_35px_95px_rgba(139,50,0,0.25)]">
            <div className="grid overflow-hidden rounded-[10px] bg-[#4a4a4a] md:grid-cols-[1fr_1fr]">
              <div className="p-10">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-white/72">Nirvana</p>
                <blockquote className="mt-12 text-3xl font-medium leading-tight">
                  Jobifly gives us the talent market data necessary to support our growth strategy.
                </blockquote>
                <p className="mt-10 text-sm text-white/70">Theresa Cortes</p>
                <p className="text-xs text-white/45">Senior Manager, Compensation & Benefits</p>
              </div>
              <Image
                src="/jobifly/talent-collage.jpg"
                alt="Client story preview"
                width={640}
                height={650}
                className="h-full min-h-[360px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="resources" className="rounded-t-[28px] bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-4xl font-medium tracking-tight text-[#4a4a4a]">Latest Insights & Resources</h2>
            <p className="mt-4 text-sm text-[#6b6b6b]">View our recent thought leadership, industry insights, news, and content.</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <article key={post.title} className="overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_18px_55px_rgba(0,0,0,0.08)]">
                <div className={`h-44 ${post.color}`} />
                <div className="p-6">
                  <h3 className="text-lg font-black leading-snug text-[#4a4a4a]">{post.title}</h3>
                  <a href="#contact" className="mt-6 inline-flex text-sm font-black text-[#ff681b]">
                    Read article -&gt;
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-4">
            {resources.map(([type, title]) => (
              <article key={title} className="rounded-[8px] bg-[#fff1e9] p-5">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#ff681b]">{type}</p>
                <h3 className="mt-3 text-base font-black leading-snug text-[#4a4a4a]">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="relative overflow-hidden bg-[#ff681b] px-5 pb-12 pt-24 text-white sm:px-8">
        <div className="absolute inset-0 landing2-footer opacity-75" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-4xl font-medium leading-tight text-white">
              Let&apos;s get more out of your investment in people
            </h2>
            <p className="mt-4 text-sm text-white/72">Jobifly is the one partner to optimize all your moving parts.</p>
            <Link href="/" className="mt-6 inline-flex rounded-full border border-white/50 px-5 py-2 text-sm font-black hover:bg-white hover:text-[#ff681b]">
              Back to homepage
            </Link>
          </div>

          <div className="mt-24 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-[1.1fr_2fr]">
            <div>
              <p className="font-black">JOBIFLY</p>
              <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">Total talent and remote team strategy for your global workforce.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {["Explore", "Learn", "Connect"].map((column) => (
                <div key={column}>
                  <h3 className="text-sm font-black">{column}</h3>
                  <ul className="mt-5 grid gap-3 text-sm text-white/68">
                    <li>Solutions</li>
                    <li>Resources</li>
                    <li>About Us</li>
                    <li>Contact</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 border-t border-white/15 pt-6 text-xs text-white/55">
            Copyright (c) 2026 Jobifly. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
