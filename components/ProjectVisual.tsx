import { projectScreenshots, type ProjectScreenshot } from "@/lib/projects";

export function ScreenshotImage({
  item,
  preview = false,
}: {
  item: ProjectScreenshot;
  preview?: boolean;
}) {
  const crop = item.crop;
  if (!crop) {
    return (
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="block h-auto w-full"
      />
    );
  }
  const bottom = preview
    ? Math.min(crop.bottom, crop.top + Math.round(crop.width * 1.3))
    : crop.bottom;
  return (
    <div
      className="relative w-full overflow-hidden bg-[#070812]"
      style={{ aspectRatio: `${crop.width} / ${bottom - crop.top}` }}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        width={crop.width}
        height={crop.height}
        className="absolute left-0 top-0 h-auto w-full max-w-none"
        style={{
          transform: `translateY(-${(crop.top / crop.height) * 100}%)`,
          filter: "brightness(1.06) contrast(1.03)",
        }}
      />
    </div>
  );
}

type Props = {
  type: string;
  variant?: "card" | "hero";
};

export default function ProjectVisual({ type, variant = "card" }: Props) {
  const frameClass =
    variant === "card"
      ? "relative aspect-[16/10] w-full overflow-hidden bg-[#090c18]"
      : "relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--line)] bg-[#090c18]";

  if (type === "ig-easy-auto") {
    return (
      <div className={frameClass}>
        <img
          src="/projects/ig-easy-auto-cover-1.webp"
          alt="IG Easy Auto Limited production dealership platform"
          loading={variant === "hero" ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (type === "ai-engineer-roadmap") {
    return (
      <div className={`${frameClass} flex items-center justify-center p-4 sm:p-5`}>
        <div className="grid h-full w-full max-w-[82%] grid-cols-2 items-start gap-3 sm:gap-4">
          <div className="h-full overflow-hidden rounded-[3px] border border-[var(--line-strong)] bg-[#070812]">
            <ScreenshotImage item={projectScreenshots.roadmapDashboard} preview />
          </div>
          <div className="h-full overflow-hidden rounded-[3px] border border-[var(--line-strong)] bg-[#070812]">
            <ScreenshotImage item={projectScreenshots.roadmapProgress} preview />
          </div>
        </div>
      </div>
    );
  }

  if (type === "trivia-9ja") {
    return (
      <div className={`${frameClass} flex items-center justify-center p-4 sm:p-5`}>
        <div className="h-full w-full max-w-[74%] overflow-hidden rounded-[3px] border border-[var(--line-strong)] bg-[#070812]">
          <ScreenshotImage item={projectScreenshots.triviaDashboard} />
        </div>
      </div>
    );
  }

  if (type === "ai-ml-learning") {
    return (
      <div className={frameClass}>
        <img
          src="/projects/ml-experiments.svg"
          alt="Machine learning experiment workflow showing data preparation, training, and evaluation"
          loading={variant === "hero" ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  if (type === "arduino-smart-home") {
    return (
      <div className={frameClass}>
        <img
          src="/projects/arduino-smart-home.svg"
          alt="ESP32 smart-home automation architecture showing sensors, controller, relays, and MQTT/Alexa integration"
          loading={variant === "hero" ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  if (type === "autonomous-ground-vehicle") {
    return (
      <div className={frameClass}>
        <img
          src="/projects/vehicle-trajectory.svg"
          alt="Open-loop trajectory reproduced from the Stage 1 kinematic bicycle model"
          loading={variant === "hero" ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  return (
    <div className={`${frameClass} flex items-center justify-center`}>
      <span className="mono text-xs tracking-[0.14em] text-[var(--muted)] uppercase">
        {type.replaceAll("-", " / ")}
      </span>
    </div>
  );
}
