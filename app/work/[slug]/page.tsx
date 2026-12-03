import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import ProjectVisual, { ScreenshotImage } from "@/components/ProjectVisual";
import { projects, projectCases } from "@/lib/projects";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return pageMetadata(project.title, project.description, "/work/" + project.slug);
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const projectCase = projectCases[slug];

  return (
    <main className="secondary-page min-h-screen site-grid px-6 py-6 md:px-10 md:py-8">
      <header className="flex items-center justify-between border-b border-[var(--line)] pb-5">
        <Link href="/" className="text-[11px] tracking-[.18em]">BARNABAS ADEJO</Link>
        <Link href="/work" className="mono text-[11px] tracking-[.16em]">ALL WORK ↗</Link>
      </header>

      <section className="grid min-h-[72vh] items-center gap-12 py-20 md:grid-cols-[1.05fr_.95fr] md:py-28">
        <div>
          <p className="mono text-[10px] tracking-[.18em] text-[var(--blue)]">{project.number} / {project.category}</p>
          <h1 className="mt-7 text-[15vw] font-semibold leading-[.84] tracking-[-.07em] md:text-[8vw]">{project.title}</h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)]">{project.description}</p>
          {project.status && <p className="mono mt-5 text-[9px] tracking-[.16em] text-[var(--purple)]">{project.status}</p>}
          <div className="mt-9 flex flex-wrap gap-2">
            {project.stack.map((item) => <span key={item} className="mono border border-[var(--line)] px-3 py-2 text-[9px] tracking-[.08em] text-[var(--muted)]">{item}</span>)}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex border border-[var(--text)] px-5 py-3 text-[10px] tracking-[.14em] transition-all duration-300 hover:bg-[var(--text)] hover:text-[var(--bg)]">{projectCase?.live ? "LIVE PROJECT ↗" : "VIEW REPOSITORY ↗"}</a>
            {projectCase?.live && <a href={projectCase.repository} target="_blank" rel="noreferrer" className="inline-flex border border-[var(--line)] px-5 py-3 text-[10px] tracking-[.14em] text-[var(--muted)] hover:text-[var(--text)]">SOURCE CODE ↗</a>}
            <Link href="/contact" className="inline-flex border border-[var(--line)] px-5 py-3 text-[10px] tracking-[.14em] text-[var(--muted)] hover:text-[var(--text)]">CONTACT</Link>
          </div>
        </div>
        <div className="project-hero-visual">
          <ProjectVisual type={project.slug} />
        </div>
      </section>
      {projectCase && (
        <section className="border-t border-[var(--line)] py-16 md:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="mono text-[10px] tracking-[.18em] text-[var(--blue)]">PROJECT CONTEXT</p>
              <h2 className="mt-5 text-3xl tracking-[-.04em] md:text-5xl">{projectCase.role}</h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)]">{projectCase.summary}</p>
            </div>
            <div>
              <h3 className="text-xl tracking-[-.03em]">Project highlights</h3>
              <ul className="mt-5 border-t border-[var(--line)]">
                {projectCase.points.map((point) => <li key={point} className="border-b border-[var(--line)] py-4 text-sm leading-6 text-[var(--muted)]">{point}</li>)}
              </ul>
              {projectCase.note && <p className="mt-5 text-xs leading-6 text-[var(--muted)]">{projectCase.note}</p>}
            </div>
          </div>
          {projectCase.gallery && (
            <div className={slug === "ai-engineer-roadmap" ? "mx-auto mt-12 grid max-w-[1200px] items-start gap-8 md:grid-cols-3" : "mx-auto mt-12 max-w-[1400px]"}>
              {projectCase.gallery.map((item) => (
                <figure key={item.src} className="min-w-0">
                  <div className="overflow-hidden border border-[var(--line)]">
                    <ScreenshotImage item={item} />
                  </div>
                  <figcaption className="mono mt-3 text-[10px] tracking-[.12em] text-[var(--muted)]">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
