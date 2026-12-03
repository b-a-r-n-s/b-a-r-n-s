import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("Experience & Skills", "Explore Barnabas Adejo’s industrial training at NGIC, research experience, engineering skills, certifications and professional communities.", "/experience");

const experience = [
  { role: "Research Programme Participant", org: "Catch the Researcher Young Programme (CRYP) · NCDMB & CypherCrescent", date: "Jul – Nov 2026", details: ["Received training in data analytics, research methodology and digital technologies.", "Co-developed a research proposal integrating embedded systems, IoT, predictive analytics and transformer protection.", "Team proposal selected as one of seven presented at the closing ceremony."] },
  { role: "SIWES Intern", org: "NNPC Gas Infrastructure Company · Assets Operations North, Maintenance Department", date: "Jul – Oct 2026", details: ["Monitored gas process parameters using Pietro Fiorentini SCADA/HMI and participated in biweekly station operational checks.", "Assisted with slam-shut valve troubleshooting and operation, gaining exposure to pressure regulation, emergency shutdown systems and industrial instrumentation.", "Received training in cathodic protection, pipeline integrity, corrosion control and industrial safety.", "Supported technical documentation, gas certificate processing and operational records management."] },
  { role: "SWEP II Trainee", org: "Calvary Arrows College Robotics Lab", date: "Oct – Nov 2025", details: ["Received practical training in electronics, Arduino programming, sensor interfacing and embedded systems.", "Developed an Arduino-based automatic door lock system integrating a DY50 fingerprint sensor for biometric authentication and access control.", "Contributed to the revitalisation of the school's Junior Engineers, Technicians and Scientists (JETS) Club and Mathematics Society under staff supervision."] },
  { role: "Central Executive", org: "Religious Student Organisation", date: "2025 – 2026", details: [] },
  { role: "Course Representative", org: "Federal University of Technology, Akure", date: "2024", details: ["Coordinated academic communication between students and lecturers."] },
];

const skills = [
  { title: "Programming and data analytics", items: ["Python (NumPy, Pandas, Matplotlib, scikit-learn, TensorFlow)", "C++", "Power BI", "Microsoft Access", "Data cleaning and visualisation"] },
  { title: "Engineering and automation", items: ["MATLAB", "Arduino", "Multisim", "Proteus", "SCADA/HMI", "Instrumentation and control"] },
  { title: "Software and digital technologies", items: ["Flutter", "AI-assisted web development", "UI/UX refinement", "Software testing and deployment", "Microsoft Azure fundamentals", "Microsoft Office Suite"] },
  { title: "Professional and research skills", items: ["Research methodology", "Technical reporting", "Records management", "Analytical thinking and problem-solving", "Leadership", "Communication and teamwork"] },
];

const credentials = [
  { title: "Naija Automation Fest 2.0", detail: "Certificate of volunteering · 9ja Automation Hub", year: "2026" },
  { title: "AI Hackathon", detail: "Certificate of participation · Second place", year: "2025" },
  { title: "Diploma in Computer Operations", detail: "Upper Credit · Vision Best Tech Computers Ltd", year: "2023" },
  { title: "International Youth Math Challenge", detail: "Bronze Honour · Top 350 globally · Top 35 in Nigeria", year: "2022" },
];

const communities = [
  "Google Developer Groups (GDG) Cloud Abuja",
  "Data Science Nigeria (DSN)",
  "Python Nigeria",
  "International Youth Math Challenge (IYMC) Alumni Network",
  "Nigerian Universities Engineering Students' Association (NUESA), FUTA",
  "Nigerian Institution of Electrical and Electronics Engineering Students (NIEEES), FUTA",
  "Calvary Arrows College Alumni Family (CACAF)",
];

export default function Experience() {
  return (
    <main className="secondary-page min-h-screen px-6 py-6 md:px-10 md:py-7">
      <header className="flex items-center justify-between border-b border-[var(--line)] pb-5 text-[11px] tracking-[.18em]"><Link href="/">BARNABAS ADEJO</Link><Link href="/">HOME ↗</Link></header>
      <section className="mx-auto max-w-[1400px] py-28 md:py-44">
        <p className="mono mb-10 text-[10px] tracking-[.2em] text-[var(--rose)]">03 / EXPERIENCE</p>
        <h1 className="max-w-6xl text-[13vw] font-medium leading-[.84] tracking-[-.07em] md:text-[8vw]">Work, <span className="secondary-accent">learning</span> and direction.</h1>
        <section className="mt-24" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="mb-8 text-4xl tracking-[-.04em]">Experience</h2>
          <div className="border-t border-[var(--line)]">
            {experience.map((item) => (
              <article key={item.role} className="grid gap-4 border-b border-[var(--line)] py-8 md:grid-cols-[180px_1fr] md:gap-8 md:py-10">
                <span className="mono text-[10px] text-[var(--rose)]">{item.date}</span>
                <div className="min-w-0">
                  <h3 className="text-2xl tracking-[-.04em] md:text-3xl">{item.role}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.org}</p>
                  {item.details.length > 0 && <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-4 text-sm leading-7 text-[var(--muted)]">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-24 md:mt-32" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="mb-8 text-4xl tracking-[-.04em]">Skills</h2>
          <div className="grid gap-x-10 border-t border-[var(--line)] md:grid-cols-2">
            {skills.map((group) => (
              <article key={group.title} className="border-b border-[var(--line)] py-8">
                <h3 className="text-xl tracking-[-.03em]">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{group.items.map((skill) => <li key={skill} className="max-w-full rounded-sm border border-[var(--line)] px-3 py-2 text-xs leading-5 text-[var(--muted)]">{skill}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-24 md:mt-32" aria-labelledby="credentials-heading">
          <h2 id="credentials-heading" className="mb-8 text-4xl tracking-[-.04em]">Certifications &amp; Honours</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {credentials.map((item) => (
              <article key={item.title} className="border border-[var(--line)] p-5 md:p-7">
                <span className="mono text-[10px] text-[var(--rose)]">{item.year}</span>
                <h3 className="mt-4 text-xl tracking-[-.03em]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-24 md:mt-32" aria-labelledby="communities-heading">
          <h2 id="communities-heading" className="mb-8 text-4xl tracking-[-.04em]">Communities &amp; Affiliations</h2>
          <ul className="grid gap-x-10 border-t border-[var(--line)] md:grid-cols-2">
            {communities.map((name) => <li key={name} className="border-b border-[var(--line)] py-5 text-sm leading-6">{name}</li>)}
          </ul>
        </section>
      </section>
    </main>
  );
}
