import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SiteFooter from "@/components/SiteFooter";
import { projects } from "@/lib/projects";

const credentials = [
  {
    index: "01",
    label: "Industrial Training",
    title: "NNPC Gas Infrastructure Company",
    detail:
      "SIWES Maintenance Intern — Pietro Fiorentini SCADA/HMI monitoring, slam-shut valve troubleshooting, and station checks.",
  },
  {
    index: "02",
    label: "Research Programme",
    title: "NCDMB & CypherCrescent (CRYP)",
    detail:
      "Co-developed an embedded IoT and predictive transformer protection proposal selected among the top seven presented.",
  },
  {
    index: "03",
    label: "Honours & Competitions",
    title: "IYMC Bronze · AI Hackathon 2nd",
    detail:
      "Top 350 globally and Top 35 in Nigeria in the International Youth Math Challenge; 2nd place in the 2025 AI Hackathon.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-[var(--line)]">
        <div className="site-container py-14 md:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="min-w-0">
              <p className="section-label animate-in">
                <span className="section-label-dot" aria-hidden="true" />
                Electrical &amp; Electronics Engineering · FUTA
              </p>

              <h1 className="animate-in animate-delay-1 mt-5 text-[clamp(2.75rem,5.5vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[var(--text)]">
                Barnabas Adejo
              </h1>

              <p className="animate-in animate-delay-2 mt-6 max-w-[34rem] text-[16px] leading-[1.7] text-[var(--text-secondary)] md:text-[18px]">
                Systems-minded engineering undergraduate working across
                production web platforms, ESP32 automation, machine learning,
                and Python control models.
              </p>

              <p className="mono animate-in animate-delay-2 mt-5 text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
                Focus: Full-Stack Web / Embedded IoT / ML / Control Systems
              </p>

              <div className="animate-in animate-delay-3 mt-8 flex flex-wrap items-center gap-3">
                <Link href="/work" className="btn-primary">
                  <span>View Projects</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/experience" className="btn-secondary">
                  <span>About &amp; Experience</span>
                </Link>
              </div>
            </div>

            <figure className="animate-in animate-delay-2 mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-2.5 sm:p-3">
                <div className="aspect-square overflow-hidden rounded-[2px] bg-[#070812]">
                  <img
                    src="/portraits/file_000000001d4481f4ada06512fb06813a.png"
                    alt="Portrait of Barnabas Adejo"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mono mt-2.5 flex items-center justify-between px-1 text-[10.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
                  <span>Adejo Barnabas · Nigeria</span>
                  <span className="text-[var(--dim)]">EEE · FUTA</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Credentials strip */}
      <section
        aria-label="Engineering credentials"
        className="border-b border-[var(--line)] bg-[var(--bg-elevated)]"
      >
        <div className="site-container">
          <div className="grid divide-y divide-[var(--line)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {credentials.map((item) => (
              <div
                key={item.index}
                className="py-7 md:px-7 md:py-8 md:first:pl-0 md:last:pr-0"
              >
                <p className="mono text-[10.5px] tracking-[0.14em] text-[var(--blue)] uppercase">
                  {item.index} / {item.label}
                </p>
                <h2 className="mt-2.5 text-[16px] font-semibold tracking-[-0.015em] text-[var(--text)]">
                  {item.title}
                </h2>
                <p className="mt-2 text-[13.5px] leading-6 text-[var(--muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="py-20 md:py-28">
        <div className="site-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div>
              <p className="section-label">
                <span className="section-label-dot" aria-hidden="true" />
                Selected Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] md:text-4xl">
                Projects &amp; technical builds
              </h2>
            </div>

            <Link
              href="/work"
              className="mono inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--text)]"
            >
              <span>Archive ({String(projects.length).padStart(2, "0")})</span>
              <span aria-hidden="true" className="text-[var(--blue)]">
                ↗
              </span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Approach / Background summary */}
      <section className="border-t border-[var(--line)] py-20 md:py-24">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="section-label">
                <span className="section-label-dot" aria-hidden="true" />
                Background
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text)] md:text-[38px]">
                Hardware discipline applied to software and machine learning.
              </h2>
            </div>

            <div className="space-y-5 text-[15px] leading-[1.75] text-[var(--muted)] md:text-[16px]">
              <p>
                Studying Electrical and Electronics Engineering at the Federal
                University of Technology, Akure shaped how I think about
                systems—from physical instrumentation and industrial SCADA
                checks to feedback loops and numerical modelling.
              </p>
              <p>
                Software lets me test ideas quickly and ship working tools,
                while machine learning and control engineering bring the math
                and real-world systems together. Every project here documents
                something built, tested, and documented honestly.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href="/about"
                  className="mono inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[var(--text)] uppercase transition-colors hover:text-[var(--blue)]"
                >
                  <span>Read more about me</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/experience"
                  className="mono inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--text)]"
                >
                  <span>Full experience &amp; skills</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
