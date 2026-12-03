import { projectScreenshots, type ProjectScreenshot } from "@/lib/projects";

export function ScreenshotImage({ item, preview = false }: { item: ProjectScreenshot; preview?: boolean }) {
  const crop = item.crop;
  if (!crop) {
    return <img src={item.src} alt={item.alt} loading="lazy" className="block h-auto w-full" />;
  }
  const bottom = preview ? Math.min(crop.bottom, crop.top + Math.round(crop.width * 1.3)) : crop.bottom;
  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: `${crop.width} / ${bottom - crop.top}` }}>
      <img src={item.src} alt={item.alt} loading="lazy" width={crop.width} height={crop.height}
        className="absolute left-0 top-0 h-auto w-full max-w-none"
        style={{ transform: `translateY(-${crop.top / crop.height * 100}%)`, filter: "brightness(1.10) contrast(1.04)" }} />
    </div>
  );
}

type Props = { type: string };

export default function ProjectVisual({ type }: Props) {
  if (type === "ig-easy-auto") {
    return (
      <div className="relative aspect-[16/9] overflow-hidden bg-black">
        <img
          src="/projects/ig-easy-auto-cover-1.webp"
          alt="IG Easy Auto Limited website"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[rgba(139,92,246,.10)] via-transparent to-[rgba(56,189,248,.08)]" />
      </div>
    );
  }

  if (type === "ai-engineer-roadmap") {
    return (
      <div className="grid grid-cols-2 gap-2 overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-2 md:gap-3 md:p-3">
        <ScreenshotImage item={projectScreenshots.roadmapDashboard} preview />
        <ScreenshotImage item={projectScreenshots.roadmapProgress} preview />
      </div>
    );
  }

  if (type === "trivia-9ja") {
    return (
      <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
        <ScreenshotImage item={projectScreenshots.triviaDashboard} />
      </div>
    );
  }

  if (type === "ai-ml-learning") {
    return (
      <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
        <img src="/projects/ml-experiments.svg" alt="Machine learning experiment workflow showing data preparation, training and evaluation, based on repository exercises" loading="lazy" className="block h-auto w-full" />
      </div>
    );
  }

  if (type === "autonomous-ground-vehicle") {
    return (
      <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
        <img src="/projects/vehicle-trajectory.svg" alt="Open-loop trajectory reproduced from the Stage 1 kinematic bicycle model" className="block h-auto w-full" />
      </div>
    );
  }

  return (
    <div className={`project-visual project-visual-${type}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-orbit" />
      <div className="visual-line visual-line-a" />
      <div className="visual-line visual-line-b" />
      <div className="visual-node visual-node-a" />
      <div className="visual-node visual-node-b" />
      <span className="visual-label">{type.replaceAll("-", " / ")}</span>
    </div>
  );
}
