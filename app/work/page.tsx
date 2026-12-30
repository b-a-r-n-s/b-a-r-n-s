import { pageMetadata } from "@/lib/seo";
import SiteFooter from "@/components/SiteFooter";
import WorkArchive from "@/components/WorkArchive";
import { projects } from "@/lib/projects";

export const metadata = pageMetadata(
  "Projects",
  "Six projects by Barnabas Adejo across web development, machine learning, ESP32 automation, and vehicle control simulation.",
  "/work"
);

export default function WorkPage() {
  return (
    <main>
      <section className="py-14 md:py-20">
        <div className="site-container">
          <p className="section-label">
            <span className="section-label-dot" aria-hidden="true" />
            Work
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)] md:text-6xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[var(--muted)] md:text-[17px]">
            Client work, personal tools, embedded setups, and Python
            simulations. Each page links straight to the live site or source
            code.
          </p>

          <div className="mt-12">
            <WorkArchive projects={projects} />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
