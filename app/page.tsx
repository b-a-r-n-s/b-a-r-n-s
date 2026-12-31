import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SiteFooter from "@/components/SiteFooter";
import { projects } from "@/lib/projects";

const highlights = [
  {
    index: "01",
    label: "Industrial Training",
    title: "NNPC Gas Infrastructure Company",
    detail:
      "SIWES intern in the Maintenance Department. Monitored gas process parameters on Pietro Fiorentini SCADA/HMI and helped troubleshoot slam-shut valves.",
  },
  {
    index: "02",
    label: "Research",
    title: "NCDMB & CypherCrescent (CRYP)",
    detail:
      "Co-developed a proposal on embedded IoT and predictive transformer protection, selected as one of seven presented at the closing ceremony.",
  },
  {
    index: "03",
    label: "Honours",
    title: "IYMC Bronze & AI Hackathon 2nd",
    detail:
      "Placed in the top 350 globally (top 35 in Nigeria) in the International Youth Math Challenge, and finished second in a 2025 AI hackathon.",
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
                Software · Hardware · Control
              </p>

              <h1 className="animate-in animate-delay-1 mt-5 text-[clamp(2.75rem,5.5vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[var(--text)]">
                Barnabas Adejo
              </h1>

              <p className="animate-in animate-delay-2 mt-6 max-w-[33rem] text-[16px] leading-[1.7] text-[var(--text-secondary)] md:text-[18px]">
                I build web applications, work with embedded hardware, and
                explore machine learning and control systems.
              </p>

              <div className="animate-in animate-delay-3 mt-8 flex flex-wrap items-center gap-3">
                <Link href="/work" className="btn-primary">
                  <span>View Projects</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/experience" className="btn-secondary">
                  <span>Experience</span>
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
                  <span>Barnabas Adejo</span>
                  <span className="text-[var(--dim)]">Nigeria</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section
        aria-label="Recent experience and honours"
        className="border-b border-[var(--line)] bg-[var(--bg-elevated)]"
      >
        <div className="site-container">
          <div className="grid divide-y divide-[var(--line)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {highlights.map((item) => (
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
      <section id="work" className="scroll-mt-20 py-20 md:py-28">
        <div className="site-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div>
              <p className="section-label">
                <span className="section-label-dot" aria-hidden="true" />
                Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] md:text-4xl">
                Selected projects
              </h2>
            </div>

            <Link
              href="/work"
              className="mono inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--text)]"
            >
              <span>All work ({String(projects.length).padStart(2, "0")})</span>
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

      {/* Short About Band */}
      <section className="border-t border-[var(--line)] py-20 md:py-24">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="section-label">
                <span className="section-label-dot" aria-hidden="true" />
                About
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text)] md:text-[38px]">
                I like knowing how things actually work.
              </h2>
            </div>

            <div className="space-y-5 text-[15px] leading-[1.75] text-[var(--muted)] md:text-[16px]">
              <p>
                Most of my background is in hardware, instrumentation, and
                control. Writing software lets me build and test ideas much
                faster, from client websites to ESP32 setups and Python
                simulations.
              </p>
              <p>
                Everything here is work I have built, contributed to, or am
                actively learning through.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href="/about"
                  className="mono inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[var(--text)] uppercase transition-colors hover:text-[var(--blue)]"
                >
                  <span>More about me</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/experience"
                  className="mono inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--text)]"
                >
                  <span>Experience &amp; skills</span>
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
