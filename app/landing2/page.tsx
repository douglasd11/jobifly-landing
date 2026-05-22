import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jobifly Landing 2 | Conversations with Talent Experts",
  description:
    "Alternative Jobifly landing page with an editorial expert-network style.",
};

const experts = [
  {
    name: "Katie Dunn",
    role: "Hiring Advisor",
    image: "/landing2/business-team-modern-office-optimized.jpg",
    tag: "Marketing",
  },
  {
    name: "Ben Lang",
    role: "Operations Lead",
    image: "/landing2/team-laptop-unsplash-optimized.jpg",
    tag: "Operations",
  },
  {
    name: "Justin Conard",
    role: "Talent Strategist",
    image: "/landing2/colleagues-talking-office-optimized.jpg",
    tag: "Talent",
  },
  {
    name: "Teri Young",
    role: "HR Specialist",
    image: "/landing2/multiracial-colleagues-office-optimized.jpg",
    tag: "Support",
  },
];

const topics = [
  "Marketing & GTM",
  "Remote Teams",
  "Hiring & Team Building",
  "Business & Money",
  "Fundraising 101",
  "Career Advancement",
];

const steps = [
  {
    title: "Search for your expert",
    body: "Filter by function, industry, language level, time zone, or hiring challenge.",
    tone: "bg-[#ffc091]",
  },
  {
    title: "Book a discovery call",
    body: "A Jobifly advisor helps clarify the right staffing path before you commit.",
    tone: "bg-[#9fe4ef]",
  },
  {
    title: "Build a long-term relationship",
    body: "Keep one partner accountable for hiring momentum, onboarding and support.",
    tone: "bg-[#95f0a8]",
  },
];

const faqs = [
  "What kind of companies does Jobifly support?",
  "How do remote professionals get selected?",
  "Is this like outsourcing?",
  "Can Jobifly handle payroll?",
  "Can I start with one role only?",
];

const logos = ["a16z", "Cursor", "Apple", "Lovable", "Customer.io"];

export default function Landing2() {
  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#17130f] font-switzer">
      <section className="relative min-h-[720px] overflow-hidden text-white">
        <Image
          src="/landing2/team-laptop-unsplash-optimized.jpg"
          alt="Professionals in a focused workplace conversation"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.72),rgba(0,0,0,0.25),rgba(255,104,27,0.35))]" />
        <div className="absolute inset-0 bg-[#ff681b]/20" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-sm sm:px-8">
          <a href="/landing2" className="font-black tracking-tight">
            Jobifly
          </a>
          <nav className="hidden items-center gap-7 text-white/82 lg:flex">
            {["Experts", "Topics", "How it works", "FAQ"].map((item) => (
              <a key={item} href="#experts" className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full bg-white px-4 py-2 text-xs font-black text-[#ff681b]">
            Start
          </a>
        </header>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-end px-5 pb-16 pt-44 sm:px-8">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-white/80">
            Talent as a Service
          </p>
          <h1 className="max-w-4xl text-5xl font-normal leading-[0.94] tracking-tight font-teodor sm:text-7xl lg:text-8xl">
            Talk to experts who connect companies with the workers they need.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/82">
            Book a conversation with Jobifly advisors and vetted operators who understand remote hiring, payroll, onboarding and team growth.
          </p>
          <div className="mt-7">
            <a href="#experts" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-black text-[#17130f]">
              Browse experts
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-black/8 bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold text-black/45">Trusted by ambitious teams</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {logos.map((logo) => (
              <div key={logo} className="rounded-[8px] bg-[#f6f3ee] px-6 py-5 text-center text-sm font-black text-[#4f4a43]">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experts" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-4xl font-normal leading-tight tracking-tight font-teodor sm:text-6xl">
                Experts who have done the work.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-black/62">
                They are talent, operations and people leaders who help you make better hiring decisions with real-world context.
              </p>
            </div>
            <a href="#contact" className="text-sm font-black text-[#ff681b]">
              Find your expert -&gt;
            </a>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {experts.map((expert) => (
              <article key={expert.name} className="relative min-h-[420px] overflow-hidden rounded-[12px] bg-[#17130f] text-white">
                <Image src={expert.image} alt={expert.name} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/18 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-black text-[#17130f]">
                  {expert.tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-2xl font-normal font-teodor">{expert.name}</h3>
                  <p className="mt-1 text-sm text-white/78">{expert.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ec] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl font-normal leading-tight font-teodor sm:text-5xl">
              Not sure where to start?
            </h2>
            <a href="#contact" className="text-sm font-black text-[#ff681b]">
              View all experts -&gt;
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {topics.map((topic) => (
              <div key={topic} className="rounded-[8px] bg-white px-5 py-6 text-sm font-semibold text-[#4f4a43] shadow-sm">
                {topic}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ec] px-5 py-28 text-center sm:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-normal leading-tight font-teodor sm:text-6xl">Stop building alone.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-black/55">
            Your next hire, process, or team decision gets easier when someone who has done it before is in the room.
          </p>
          <div className="mt-14 flex items-center justify-center gap-10">
            <div className="relative size-32 overflow-hidden rounded-full bg-[#9fe4ef]">
              <Image src="/landing2/colleagues-talking-office-optimized.jpg" alt="Tech expert" fill sizes="128px" className="object-cover" />
            </div>
            <div className="relative size-32 overflow-hidden rounded-full bg-[#ffc091]">
              <Image src="/landing2/team-standing-office-optimized.jpg" alt="Talent expert" fill sizes="128px" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ec] px-5 py-28 text-center sm:px-8">
        <h2 className="mx-auto max-w-3xl text-4xl font-normal leading-tight font-teodor sm:text-6xl">
          With Jobifly, you talk to someone who has actually done it before.
        </h2>
        <div className="mx-auto mt-28 grid max-w-4xl gap-16 text-2xl font-normal text-black/18 font-teodor sm:text-4xl">
          <p>Take practical people and HR answers.</p>
          <p className="text-[#17130f] underline decoration-[#ff681b] decoration-2 underline-offset-8">
            Get advice from experience, not ego.
          </p>
          <p>Build with talent that knows the work.</p>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-black/45">How it works</p>
          <h2 className="mt-4 text-4xl font-normal leading-tight font-teodor sm:text-5xl">
            Clarity starts with real connection.
          </h2>
          <div className="mt-10 grid gap-3">
            {steps.map((step) => (
              <article key={step.title} className={`rounded-[10px] px-8 py-8 ${step.tone}`}>
                <h3 className="text-xl font-normal font-teodor">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-black/62">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff6a8] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold text-black/50">Advisor-led staffing</p>
          <blockquote className="mt-4 max-w-5xl text-4xl font-normal leading-tight font-teodor sm:text-6xl">
            The real edge is not who you hire first. It is who helps you hire with judgment, context, and speed.
          </blockquote>
          <p className="mt-10 text-sm font-black">Jobifly team</p>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-4xl font-normal leading-tight font-teodor sm:text-5xl">
            Frequently asked. <span className="text-[#ff681b]">Honestly answered.</span>
          </h2>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details key={faq} className="group rounded-[8px] bg-[#f5f2ec] px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-black">
                  {faq}
                  <span className="text-xl text-[#ff681b]">+</span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/62">
                  Jobifly keeps the process practical: define the role, meet the right experts, review vetted talent, and move forward with clear next steps.
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-5 pb-24 sm:px-8">
        <div className="relative mx-auto min-h-[420px] max-w-7xl overflow-hidden rounded-[16px] text-white">
          <Image
            src="/landing2/multiracial-colleagues-office-optimized.jpg"
            alt="Ready to start hiring"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/46" />
          <div className="relative z-10 flex min-h-[420px] max-w-xl flex-col justify-end p-8 sm:p-12">
            <h2 className="text-4xl font-normal leading-tight font-teodor sm:text-6xl">Ready when you are.</h2>
            <p className="mt-4 text-sm leading-7 text-white/78">
              Tell us what kind of worker, role, or team you need. We will help you find the right next conversation.
            </p>
            <a href="#experts" className="mt-6 w-fit rounded-full bg-white px-5 py-3 text-sm font-black text-[#17130f]">
              Get matched
            </a>
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-black px-5 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-[22vw] font-black leading-none tracking-tighter text-white/10">Jobifly</p>
          <div className="grid gap-12 border-t border-white/12 pt-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <p className="max-w-sm text-sm leading-7 text-white/62">
                We connect companies with experienced workers and talent advisors across remote operations, support, sales, marketing and HR.
              </p>
            </div>
            {["Product", "Company", "Social"].map((column) => (
              <div key={column}>
                <h3 className="text-sm font-black">{column}</h3>
                <ul className="mt-5 grid gap-3 text-sm text-white/55">
                  <li>Experts</li>
                  <li>Topics</li>
                  <li>How it works</li>
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/45 sm:flex-row">
            <p>Copyright (c) 2026 Jobifly.</p>
            <Link href="/" className="hover:text-white">Back to homepage</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
