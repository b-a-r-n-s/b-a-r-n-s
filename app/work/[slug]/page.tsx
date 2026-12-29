import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import ProjectVisual, { ScreenshotImage } from "@/components/ProjectVisual";
import SiteFooter from "@/components/SiteFooter";
import { projects, projectCases } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }
  return pageMetadata(project.title, project.description, "/work/" + project.slug);
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const projectCase = projectCases[slug];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main>
      <section className="border-b border-[var(--line)] py-12 md:py-16">
        <div className="site-container">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              href="/work"
              className="mono inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--text)]"
            >
              <span aria-hidden="true">←</span>
              <span>All Work</span>
            </Link>
            <span className="mono text-[11px] tracking-[0.14em] text-[var(--dim)] uppercase">
              Project {project.number} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="section-label">
                  <span className="section-label-dot" aria-hidden="true" />
                  {project.number} / {project.category}
                </p>
                {project.status && (
                  <span className="mono rounded-[2px] border border-[rgba(139,92,246,0.35)] bg-[rgba(139,92,246,0.08)] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[var(--purple-soft)]">
                    {project.status}
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)] md:text-5xl lg:text-[54px]">
                {project.title}
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[var(--text-secondary)] md:text-[16px]">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>
                    {projectCase?.live ? "Visit Live Project" : "View Repository"}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
                {projectCase?.live && (
                  <a
                    href={projectCase.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <span>Source Code</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>

            <div>
              <ProjectVisual type={project.slug} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {projectCase && (
        <section className="py-16 md:py-24">
          <div className="site-container">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div>
                <p className="mono text-[11px] tracking-[0.14em] text-[var(--blue)] uppercase">
                  Project Context
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl">
                  {projectCase.role}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[var(--muted)]">
                  {projectCase.summary}
                </p>

                {projectCase.note && (
                  <div className="mt-6 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] p-4">
                    <p className="mono text-[10px] tracking-[0.14em] text-[var(--purple-soft)] uppercase">
                      Attribution Note
                    </p>
                    <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                      {projectCase.note}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <p className="mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">
                  Key Deliverables &amp; Scope
                </p>
                <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {projectCase.points.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-start gap-4 py-4 text-[14.5px] leading-6 text-[var(--text-secondary)]"
                    >
                      <span className="mono mt-0.5 text-[11px] text-[var(--blue)]">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {projectCase.gallery && projectCase.gallery.length > 0 && (
              <div className="mt-16 border-t border-[var(--line)] pt-14">
                <p className="mono mb-6 text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">
                  Interface Captures
                </p>
                <div
                  className={
                    slug === "ai-engineer-roadmap"
                      ? "grid items-start gap-6 md:grid-cols-3"
                      : "grid gap-6"
                  }
                >
                  {projectCase.gallery.map((item) => (
                    <figure
                      key={item.src}
                      className="min-w-0 overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-2.5"
                    >
                      <div className="overflow-hidden rounded-[2px] border border-[var(--line)]">
                        <ScreenshotImage item={item} />
                      </div>
                      <figcaption className="mono mt-3 px-1 text-[11px] tracking-[0.1em] text-[var(--muted)] uppercase">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="Adjacent projects"
        className="border-t border-[var(--line)] bg-[var(--bg-elevated)]"
      >
        <div className="site-container grid divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Link
            href={`/work/${prevProject.slug}`}
            className="group flex flex-col py-8 transition-colors sm:pr-8"
          >
            <span className="mono text-[10.5px] tracking-[0.14em] text-[var(--dim)] uppercase">
              ← Previous · {prevProject.number}
            </span>
            <span className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text)] transition-colors group-hover:text-[var(--blue)]">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col py-8 transition-colors sm:items-end sm:pl-8 sm:text-right"
          >
            <span className="mono text-[10.5px] tracking-[0.14em] text-[var(--dim)] uppercase">
              Next · {nextProject.number} →
            </span>
            <span className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text)] transition-colors group-hover:text-[var(--blue)]">
              {nextProject.title}
            </span>
          </Link>
        </div>
      </nav>

      <SiteFooter />
    </main>
  );
}
