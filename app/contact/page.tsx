import { pageMetadata } from "@/lib/seo";
import CopyEmailButton from "@/components/CopyEmailButton";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMetadata(
  "Contact",
  "Contact Barnabas Adejo for project discussions, research collaboration and professional opportunities. Connect by email, GitHub or LinkedIn.",
  "/contact"
);

const email = "adejobarnabas0@gmail.com";

const channels = [
  {
    number: "01",
    name: "GitHub",
    handle: "@b-a-r-n-s",
    description: "Source repositories, simulations, and active engineering logs.",
    href: "https://github.com/b-a-r-n-s",
  },
  {
    number: "02",
    name: "LinkedIn",
    handle: "in/adejo-barnzzz",
    description: "Industrial training record, certifications, and professional updates.",
    href: "https://www.linkedin.com/in/adejo-barnzzz",
  },
];

export default function Contact() {
  return (
    <main>
      <section className="py-14 md:py-24">
        <div className="site-container">
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="section-label">
                <span className="section-label-dot" aria-hidden="true" />
                04 / Contact
              </p>

              <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)] md:text-6xl">
                Get in touch.
              </h1>

              <p className="mt-5 max-w-lg text-[15px] leading-[1.75] text-[var(--text-secondary)] md:text-[17px]">
                Reach out regarding engineering internships, software projects,
                embedded systems, or research collaboration.
              </p>

              <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-[var(--line)] pt-7">
                <div>
                  <dt className="mono text-[10.5px] tracking-[0.14em] text-[var(--dim)] uppercase">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-[14px] text-[var(--text)]">
                    Nigeria (WAT / UTC+1)
                  </dd>
                </div>
                <div>
                  <dt className="mono text-[10.5px] tracking-[0.14em] text-[var(--dim)] uppercase">
                    Primary Channel
                  </dt>
                  <dd className="mt-1.5 text-[14px] text-[var(--text)]">
                    Direct Email
                  </dd>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)]">
              <div className="border-b border-[var(--line)] p-6 sm:p-8">
                <p className="mono text-[11px] tracking-[0.14em] text-[var(--blue)] uppercase">
                  Direct Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-3 block break-all text-xl font-semibold tracking-[-0.02em] text-[var(--text)] transition-colors hover:text-[var(--blue)] sm:text-2xl"
                >
                  {email}
                </a>
                <p className="mt-2 text-[13.5px] leading-6 text-[var(--muted)]">
                  Best for detailed project scopes, internship inquiries, or
                  technical discussions.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${email}`} className="btn-primary">
                    <span>Send Email</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <CopyEmailButton email={email} />
                </div>
              </div>

              <div className="divide-y divide-[var(--line)]">
                {channels.map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-4 p-6 transition-colors hover:bg-[var(--surface-hover)] sm:px-8"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mono mt-1 text-[11px] text-[var(--blue)]">
                        {channel.number}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                            {channel.name}
                          </span>
                          <span className="mono text-[11px] text-[var(--dim)]">
                            {channel.handle}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-5 text-[var(--muted)]">
                          {channel.description}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-sm text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--blue)]"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter compact />
    </main>
  );
}
