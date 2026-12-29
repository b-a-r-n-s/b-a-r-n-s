import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMetadata(
  "About",
  "Meet Barnabas Adejo, an Electrical and Electronics Engineering undergraduate at FUTA with interests in software, data, machine learning and automation.",
  "/about"
);

const disciplines = [
  {
    number: "01",
    title: "Engineering",
    summary:
      "Electrical and electronics fundamentals—instrumentation, circuit analysis, power protection, and systems thinking.",
  },
  {
    number: "02",
    title: "Software",
    summary:
      "Shipping practical full-stack web interfaces and backend workflows using TypeScript, React, Next.js, and Supabase.",
  },
  {
    number: "03",
    title: "Data",
    summary:
      "Cleaning, exploring, and visualising operational and experimental datasets with Python, Pandas, and Power BI.",
  },
  {
    number: "04",
    title: "Machine Learning",
    summary:
      "Building disciplined classification, evaluation, and modelling habits in scikit-learn and TensorFlow.",
  },
  {
    number: "05",
    title: "Automation & Control",
    summary:
      "Industrial SCADA/HMI exposure, ESP32 embedded sensing, and Python vehicle dynamics and feedback-control simulation.",
  },
];

const facts = [
  { label: "Full Name", value: "Adejo Barnabas Ojonugwa" },
  { label: "Degree", value: "B.Eng Electrical & Electronics Engineering (In progress)" },
  { label: "Institution", value: "Federal University of Technology, Akure (FUTA)" },
  { label: "Location", value: "Nigeria" },
];

export default function About() {
  return (
    <main>
      <section className="border-b border-[var(--line)] py-14 md:py-20">
        <div className="site-container">
          <p className="section-label">
            <span className="section-label-dot" aria-hidden="true" />
            02 / About
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)] md:text-6xl">
            Engineering fundamentals, extended through software and systems.
          </h1>

          <div className="mt-14 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <aside className="space-y-6">
              <div className="overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-2.5">
                <div className="aspect-square overflow-hidden rounded-[2px] bg-[#070812]">
                  <img
                    src="/portraits/file_000000001d4481f4ada06512fb06813a.png"
                    alt="Barnabas Adejo"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <dl className="divide-y divide-[var(--line)] rounded-[4px] border border-[var(--line)] bg-[var(--surface)]">
                {facts.map((fact) => (
                  <div key={fact.label} className="px-4 py-3.5">
                    <dt className="mono text-[10px] tracking-[0.14em] text-[var(--dim)] uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[13.5px] leading-5 text-[var(--text)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>

            <div className="flex flex-col justify-between">
              <div className="space-y-6 text-[16px] leading-[1.8] text-[var(--text-secondary)]">
                <p className="mono text-[11px] tracking-[0.14em] text-[var(--blue)] uppercase">
                  How I approach building
                </p>
                <p>
                  I&apos;ve always been more interested in how a system behaves
                  under the hood than just what it looks like on the surface.
                </p>
                <p>
                  Studying Electrical and Electronics Engineering at FUTA gave
                  me a structured, first-principles way of breaking problems
                  down—reinforced through hands-on industrial training with
                  SCADA/HMI systems, slam-shut valves, and robotics lab builds.
                </p>
                <p>
                  Software gave me a faster loop for turning ideas into usable
                  tools, from production client web platforms to interactive
                  apps. Machine learning and control engineering are where those
                  two sides are converging.
                </p>
                <p className="text-[var(--muted)]">
                  This portfolio documents that progression through projects I
                  have actually built, studied, and tested—including honest
                  notes on what is complete and what is still in progress.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-8">
                <Link href="/experience" className="btn-primary">
                  <span>View Experience &amp; Skills</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/work" className="btn-secondary">
                  <span>Browse Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="site-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div>
              <p className="mono text-[11px] tracking-[0.14em] text-[var(--blue)] uppercase">
                Core Areas
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl">
                Disciplines I work across
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {disciplines.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5"
              >
                <span className="mono text-[11px] text-[var(--blue)]">
                  {item.number}
                </span>
                <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-6 text-[var(--muted)]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
