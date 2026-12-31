import ProjectVisual from "@/components/ProjectVisual";
import SensoryCard from "@/components/SensoryCard";
import { projectCases, type Project } from "@/lib/projects";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  const details = projectCases[project.slug];

  return (
    <SensoryCard
      href={`/work/${project.slug}`}
      tilt={1.6}
      lift={2}
      className="group flex flex-col overflow-hidden"
    >
      <div className="border-b border-[var(--line)]">
        <ProjectVisual type={project.slug} variant="card" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="mono flex items-center gap-2.5 text-[11px] tracking-[0.12em]">
            <span className="text-[var(--blue)]">{project.number}</span>
            <span className="text-[var(--dim)]">/</span>
            <span className="text-[var(--muted)]">{project.category}</span>
          </div>

          {project.status ? (
            <span className="mono rounded-[2px] border border-[rgba(139,92,246,0.35)] bg-[rgba(139,92,246,0.08)] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[var(--purple-soft)]">
              {project.status}
            </span>
          ) : details?.live ? (
            <span className="mono rounded-[2px] border border-[var(--line-strong)] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[var(--text-secondary)]">
              LIVE
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-[-0.025em] text-[var(--text)] transition-colors group-hover:text-white md:text-[22px]">
            {project.title}
          </h3>
          <span
            aria-hidden="true"
            className="mt-1 shrink-0 text-sm text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--blue)]"
          >
            ↗
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-[14px] leading-6 text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--line)] pt-4">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </SensoryCard>
  );
}
