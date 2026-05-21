import Image from "next/image";

const navItems = [
  { label: "Talent as a Service", href: "#talent" },
  { label: "About Us", href: "#about" },
  { label: "Careers", href: "#careers" },
  { label: "Resources", href: "#resources" },
];

const floatingTalent = [
  {
    label: "Marketing",
    image: "/jobifly/avatar-marketing.jpg",
    className: "left-[8%] top-[22%]",
    badge: "bg-[#33d365]",
  },
  {
    label: "Accounting",
    image: "/jobifly/avatar-accounting.jpg",
    className: "right-[9%] top-[25%]",
    badge: "bg-[#ffd24b]",
  },
  {
    label: "Admin",
    image: "/jobifly/avatar-admin.jpg",
    className: "right-[7%] bottom-[22%]",
    badge: "bg-[#b58cff]",
  },
];

const clientLogos = [
  "Dantal Hydraulics",
  "Morning",
  "Radpair",
  "Your Logistics",
  "Diamond",
];

const stats = [
  { value: "90%", label: "Talent Retention Rate" },
  { value: "2x", label: "Faster Hiring" },
  { value: "40%", label: "Cost Savings" },
  { value: "95%", label: "Candidate Compatibility" },
  { value: "5+", label: "Candidates in Our Talent Pool" },
];

const challenges = [
  {
    title: "Struggling to Find the Right Talent?",
    body: "The hiring process can be overwhelming, which can result in delays and inefficiencies. Jobifly connects you with skilled professionals who are ready to integrate into your team.",
    icon: "01",
  },
  {
    title: "High Turnover Disrupting Your Business?",
    body: "Frequent employee turnover can hinder growth. Our staffing solutions help you build a team of dedicated, long-term professionals who align with your goals.",
    icon: "02",
  },
  {
    title: "Too Much Time Spent on Administrative Work?",
    body: "Managing talent can distract from strategic priorities. Jobifly streamlines hiring, recruiting, onboarding and HR support so you can focus on growth.",
    icon: "03",
  },
];

const services = ["Back Office", "Operations", "Customer Service", "Marketing", "Tech"];

const footerColumns = [
  {
    title: "For Business",
    links: ["Career Growth", "Executive Search", "Payroll Services", "Temporary Jobs", "Training Session"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Our Team", "Testimonials", "Contact"],
  },
  {
    title: "Help & Support",
    links: ["Contact", "FAQ's", "Our Solutions", "Portfolio", "Workforce System"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#464646]">
      <section id="top" className="relative overflow-hidden bg-[#ff681b] text-white">
        <div className="absolute inset-0 opacity-20 hero-pattern" aria-hidden="true" />
        <div className="absolute inset-x-[-12%] bottom-[-12%] h-44 rounded-t-[50%] bg-[#f75d10]" aria-hidden="true" />

        <header className="relative z-20 mx-auto max-w-[1280px] px-5 pt-8">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between rounded-full bg-white px-5 py-3 shadow-[0_12px_30px_rgba(133,54,0,0.18)] sm:px-7">
            <a href="#top" className="flex items-center text-3xl font-black tracking-tight" aria-label="Jobifly home">
              <span className="text-[#f26b21]">Jo</span>
              <span className="text-[#6a6a6a]">bifly</span>
            </a>
            <nav className="hidden items-center gap-10 text-sm font-semibold text-[#4f4f4f] lg:flex">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-[#f26b21]">
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#ff681b] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,104,27,0.25)] transition hover:bg-[#e9570f]"
            >
              Get Started
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[700px] max-w-[1280px] flex-col items-center justify-center px-5 pb-28 pt-20 text-center sm:px-8">
          {floatingTalent.map((talent) => (
            <div key={talent.label} className={`absolute hidden md:block ${talent.className}`}>
              <div className="relative size-24 overflow-hidden rounded-full border-[5px] border-white shadow-xl">
                <Image src={talent.image} alt={`${talent.label} professional`} fill sizes="96px" className="object-cover" />
              </div>
              <span className={`mx-auto -mt-2 block w-fit rounded-full px-3 py-1 text-[11px] font-black text-white shadow-md ${talent.badge}`}>
                {talent.label}
              </span>
            </div>
          ))}

          <div className="absolute left-[18%] top-[45%] hidden md:block">
            <div className="size-16 rounded-full border-4 border-white bg-white/25 shadow-lg" />
            <span className="mx-auto -mt-2 block w-fit rounded-full bg-[#24c0ff] px-3 py-1 text-[10px] font-black text-white">
              Assistant
            </span>
          </div>
          <div className="absolute bottom-[27%] left-[12%] hidden md:block">
            <div className="size-20 rounded-full border-4 border-white bg-white/25 shadow-lg" />
            <span className="mx-auto -mt-2 block w-fit rounded-full bg-white px-3 py-1 text-[10px] font-black text-[#666]">
              Customer Service
            </span>
          </div>
          <div className="absolute right-[20%] top-[47%] hidden md:block">
            <div className="size-16 rounded-full border-4 border-white bg-white/25 shadow-lg" />
            <span className="mx-auto -mt-2 block w-fit rounded-full bg-[#efefef] px-3 py-1 text-[10px] font-black text-[#666]">
              Sales
            </span>
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Build Your Dream Team with Top Remote Talent
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium text-white/80 sm:text-lg">
            Flexible, scalable staffing solutions designed for growing businesses.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#talent"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#f05a12] px-8 text-sm font-black text-white shadow-[0_14px_35px_rgba(181,62,0,0.28)] transition hover:bg-[#de4d0a]"
            >
              Let&apos;s Talk
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-black text-[#4e4e4e] shadow-[0_14px_35px_rgba(181,62,0,0.16)] transition hover:bg-[#fff3eb]"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>

      <section className="relative z-20 -mt-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1280px] rounded-[10px] bg-white px-8 py-12 shadow-[0_20px_55px_rgba(73,73,73,0.12)]">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-5">
            {clientLogos.map((logo) => (
              <div key={logo} className="flex items-center justify-center text-lg font-black uppercase tracking-tight text-[#343434]">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-36 sm:px-8">
        <div className="mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <Image
              src="/jobifly/about-team.jpg"
              alt="Jobifly team collaborating in an office"
              width={640}
              height={420}
              className="w-full rounded-[8px] object-cover"
              priority
            />
          </div>
          <div>
            <p className="w-fit rounded-full bg-[#fff1e9] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#ff681b]">
              About Us
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-tight text-[#4a4a4a] sm:text-5xl">
              How Jobifly Helps Your Business: Smart Hiring <span className="text-[#ff681b]">Simplified</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#696969]">
              At Jobifly, we connect you with skilled remote professionals from Colombia, offering flexible staffing solutions customized for your business.
            </p>
            <ul className="mt-7 grid gap-4 text-sm font-semibold text-[#6b6b6b]">
              <li className="flex gap-3">
                <span className="mt-1 size-3 rounded-full bg-[#ff681b]" />
                Scale your team quickly without the overhead costs.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 size-3 rounded-full bg-[#ff681b]" />
                Access highly skilled professionals across customer service, operations, sales and more.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 size-3 rounded-full bg-[#ff681b]" />
                Stay focused on growth while we handle hiring, payroll and compliance.
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-[1160px] gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[6px] border border-black/10 bg-white p-7 text-center shadow-[0_18px_45px_rgba(0,0,0,0.05)]">
              <p className="text-4xl font-black tracking-tight text-[#5a5a5a]">{stat.value}</p>
              <p className="mt-3 text-sm font-semibold leading-5 text-[#777]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative h-28 overflow-hidden bg-white">
        <div className="absolute left-1/2 top-8 flex w-[130vw] -translate-x-1/2 -rotate-4 items-center justify-around bg-[#ff681b] py-5 text-xl font-black text-white shadow-[0_14px_35px_rgba(255,104,27,0.25)]">
          {services.map((service) => (
            <span key={service} className="flex min-w-48 items-center justify-center gap-8 whitespace-nowrap">
              {service}
              <span>*</span>
            </span>
          ))}
        </div>
      </section>

      <section id="resources" className="px-5 py-36 sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-center text-4xl font-black tracking-tight text-[#4a4a4a] sm:text-5xl">
            Is Your Business Dealing with These Hiring Challenges?
          </h2>
          <div className="mx-auto mt-14 grid max-w-[1040px] gap-7 lg:grid-cols-3">
            {challenges.map((challenge) => (
              <article key={challenge.title} className="rounded-[8px] bg-white p-9 shadow-[0_18px_60px_rgba(255,104,27,0.16)]">
                <span className="grid size-14 place-items-center rounded-full bg-[#ff681b] text-sm font-black text-white">
                  {challenge.icon}
                </span>
                <h3 className="mt-8 text-xl font-black leading-snug text-[#4a4a4a]">{challenge.title}</h3>
                <p className="mt-5 text-sm leading-7 text-[#707070]">{challenge.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="talent" className="relative overflow-hidden bg-[#ff681b] px-5 py-28 text-white sm:px-8">
        <div className="absolute inset-0 opacity-15 hero-pattern" aria-hidden="true" />
        <div className="absolute inset-x-[-12%] bottom-[-10%] h-36 rounded-t-[50%] bg-[#f75d10]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <Image
              src="/jobifly/talent-collage.jpg"
              alt="Remote talent supported by Jobifly"
              width={640}
              height={650}
              className="w-full rounded-[10px] object-cover"
            />
          </div>
          <div>
            <h2 className="max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              The Talent You Need, When You Need It
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/85">
              Struggling to scale your team while managing costs and workloads? Jobifly&apos;s Talent as a Service model helps businesses in insurance, real estate and HR bring in experienced professionals quickly without the delays and complexity of traditional hiring.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/85">
              Our multidisciplinary team of account managers, operations leaders, talent acquisition specialists and HR professionals are ready to support you at every step.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-black text-[#575757] transition hover:bg-[#fff2ea]"
            >
              Talk to us today
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="relative min-h-72 overflow-hidden">
        <Image src="/jobifly/newsletter.jpg" alt="Jobifly newsletter banner" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/12" />
      </section>

      <footer id="careers" className="bg-white px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[1fr_2fr]">
          <a href="#top" className="text-5xl font-black tracking-tight" aria-label="Jobifly home">
            <span className="text-[#f26b21]">Jo</span>
            <span className="text-[#6a6a6a]">bifly</span>
          </a>
          <div className="grid gap-10 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-black text-[#4a4a4a]">{column.title}</h3>
                <ul className="mt-5 grid gap-4 text-sm font-medium text-[#747474]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#top" className="transition hover:text-[#ff681b]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1120px] flex-col gap-4 border-t border-black/15 pt-7 text-sm text-[#777] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright (c) 2025 Jobifly. All rights reserved.</p>
          <p className="font-semibold">Follow Us On: @</p>
        </div>
      </footer>
    </main>
  );
}
