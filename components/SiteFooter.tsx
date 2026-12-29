import Link from "next/link";

type Props = {
  compact?: boolean;
};

export default function SiteFooter({ compact = false }: Props) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      {!compact && (
        <div className="site-container border-b border-[var(--line)] py-14 md:py-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="section-label">
                <span className="section-label-dot" aria-hidden="true" />
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[var(--text)] md:text-4xl">
                Open to engineering internships, research collaborations, and product builds.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary">
                <span>Get in Touch</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="mailto:adejobarnabas0@gmail.com"
                className="btn-secondary"
              >
                <span>adejobarnabas0@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="site-container flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
        <p className="mono text-[11px] tracking-[0.12em] text-[var(--muted)] uppercase">
          Barnabas Adejo · Electrical &amp; Electronics Engineering, FUTA
        </p>
        <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--muted)]">
          <a
            href="https://github.com/b-a-r-n-s"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text)]"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/adejo-barnzzz"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text)]"
          >
            LinkedIn ↗
          </a>
          <Link
            href="/experience"
            className="transition-colors hover:text-[var(--text)]"
          >
            Experience
          </Link>
          <Link
            href="/work"
            className="transition-colors hover:text-[var(--text)]"
          >
            Work
          </Link>
        </div>
      </div>
    </footer>
  );
}
