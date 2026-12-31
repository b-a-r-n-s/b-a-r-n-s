import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import SensoryCard from "@/components/SensoryCard";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMetadata(
  "About",
  "About Barnabas Adejo, his background in electrical engineering, software, machine learning, and automation.",
  "/about"
);

const focusAreas = [
  {
    number: "01",
    title: "Engineering",
    summary:
      "Circuits, industrial instrumentation, power protection, and troubleshooting physical systems.",
  },
  {
    number: "02",
    title: "Software",
    summary:
      "Web apps and backend workflows built with TypeScript, React, Next.js, and Supabase.",
  },
  {
    number: "03",
    title: "Data",
    summary:
      "Cleaning, analysing, and plotting datasets with Python, Pandas, and Power BI.",
  },
  {
    number: "04",
    title: "Machine Learning",
    summary:
      "Hands-on classification, clustering, and model evaluation with scikit-learn and TensorFlow.",
  },
  {
    number: "05",
    title: "Automation & Control",
    summary:
      "SCADA/HMI operations, ESP32 sensor-relay setups, and Python vehicle control simulations.",
  },
];

const facts = [
  { label: "Name", value: "Adejo Barnabas Ojonugwa" },
  { label: "Based in", value: "Nigeria" },
  { label: "Studying", value: "Electrical & Electronics Engineering, FUTA" },
];

export default function About() {
  return (
    <main>
      <section className="border-b border-[var(--line)] py-14 md:py-20">
        <div className="site-container">
          <p className="section-label">
            <span className="section-label-dot" aria-hidden="true" />
            About
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)] md:text-6xl">
            A bit about me and how I work.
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
                <p>
                  I have always cared more about how something works under the
                  hood than just using it.
                </p>
                <p>
                  Studying Electrical and Electronics Engineering gave me a
                  solid grounding in circuits, instrumentation, and physical
                  systems. That carried straight into field work monitoring
                  SCADA/HMI lines and troubleshooting slam-shut valves during
                  industrial training.
                </p>
                <p>
                  Software gives me a faster way to test ideas and ship useful
                  tools, whether that is a client website, a trivia app, or a
                  personal study tracker. Right now I am spending more time
                  where hardware, data, and machine learning meet.
                </p>
                <p className="text-[var(--muted)]">
                  The projects on this site show what I have built so far and
                  what I am still working through.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-8">
                <Link href="/experience" className="btn-primary">
                  <span>Experience &amp; Skills</span>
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
                Focus
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl">
                What I work on
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {focusAreas.map((item) => (
              <SensoryCard
                key={item.title}
                tilt={2.2}
                lift={2}
                className="flex flex-col overflow-hidden p-5"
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
              </SensoryCard>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
