import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("Contact", "Contact Barnabas Adejo for project discussions, research collaboration and professional opportunities. Connect by email, GitHub or LinkedIn.", "/contact");

const email = "adejobarnabas0@gmail.com";
const socials = [
  { number: "01", name: "GitHub", description: "Repositories and projects", href: "https://github.com/b-a-r-n-s" },
  { number: "02", name: "LinkedIn", description: "Professional profile", href: "https://www.linkedin.com/in/adejo-barnzzz" },
];

export default function Contact() {
  return (
    <main className="secondary-page contact-page min-h-screen px-6 py-6 md:px-10 md:py-7">
      <header className="flex items-center justify-between border-b border-[var(--line)] pb-5 text-[11px] tracking-[.18em]">
        <Link href="/">BARNABAS ADEJO</Link>
        <Link href="/">HOME ↗</Link>
      </header>
      <section className="contact-shell mx-auto max-w-[1400px]">
        <div className="contact-intro">
          <p className="mono text-[10px] tracking-[.2em] text-[var(--blue)]">04 / CONTACT</p>
          <h1 className="contact-heading mt-8">Good work starts with a <span>conversation.</span></h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[var(--muted)] md:text-base">
            Have a project in mind, a research idea or an opportunity to collaborate? I&apos;d like to hear from you.
          </p>
          <div className="contact-meta mono mt-9 text-[10px] tracking-[.15em] text-[var(--muted)]">
            <span aria-hidden="true" className="contact-dot" /> BASED IN NIGERIA
          </div>
        </div>
        <div className="contact-links min-w-0">
          <div className="contact-email">
            <p className="mono text-[10px] tracking-[.18em] text-[var(--blue)]">DIRECT CONTACT / EMAIL</p>
            <h2 className="mt-5 text-2xl font-semibold tracking-[-.035em] md:text-3xl">Drop me a line.</h2>
            <a className="contact-address mt-3 block" href={`mailto:${email}`}>{email}</a>
            <a className="contact-cta mt-7" href={`mailto:${email}`}>Send an email <span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-socials">
            {socials.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="contact-social">
                <span className="mono text-[10px] text-[var(--blue)]">{social.number}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold tracking-[-.025em]">{social.name}</span>
                  <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{social.description}</span>
                </span>
                <span className="contact-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] py-7">
        <p className="mono text-[10px] tracking-[.12em] text-[var(--muted)]">ENGINEERING / SOFTWARE / MACHINE LEARNING</p>
        <Link href="/work" className="mono text-[10px] tracking-[.12em]">EXPLORE MY WORK ↗</Link>
      </footer>
    </main>
  );
}
