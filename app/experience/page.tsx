import { pageMetadata } from "@/lib/seo";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMetadata(
  "Experience & Skills",
  "Explore Barnabas Adejo’s industrial training at NGIC, research experience, engineering skills, certifications and professional communities.",
  "/experience"
);

const experience = [
  {
    role: "Research Programme Participant",
    org: "Catch the Researcher Young Programme (CRYP) · NCDMB & CypherCrescent",
    date: "Jul – Nov 2026",
    details: [
      "Received training in data analytics, research methodology and digital technologies.",
      "Co-developed a research proposal integrating embedded systems, IoT, predictive analytics and transformer protection.",
      "Team proposal selected as one of seven presented at the closing ceremony.",
    ],
  },
  {
    role: "SIWES Intern",
    org: "NNPC Gas Infrastructure Company · Assets Operations North, Maintenance Department",
    date: "Jul – Oct 2026",
    details: [
      "Monitored gas process parameters using Pietro Fiorentini SCADA/HMI and participated in biweekly station operational checks.",
      "Assisted with slam-shut valve troubleshooting and operation, gaining exposure to pressure regulation, emergency shutdown systems and industrial instrumentation.",
      "Received training in cathodic protection, pipeline integrity, corrosion control and industrial safety.",
      "Supported technical documentation, gas certificate processing and operational records management.",
    ],
  },
  {
    role: "SWEP II Trainee",
    org: "Calvary Arrows College Robotics Lab",
    date: "Oct – Nov 2025",
    details: [
      "Received practical training in electronics, Arduino programming, sensor interfacing and embedded systems.",
      "Developed an Arduino-based automatic door lock system integrating a DY50 fingerprint sensor for biometric authentication and access control.",
      "Contributed to the revitalisation of the school's Junior Engineers, Technicians and Scientists (JETS) Club and Mathematics Society under staff supervision.",
    ],
  },
  {
    role: "Central Executive",
    org: "Religious Student Organisation",
    date: "2025 – 2026",
    details: [],
  },
  {
    role: "Course Representative",
    org: "Federal University of Technology, Akure",
    date: "2024",
    details: [
      "Coordinated academic communication between students and lecturers.",
    ],
  },
];

const skills = [
  {
    index: "01",
    title: "Programming & Data Analytics",
    items: [
      "Python (NumPy, Pandas, Matplotlib, scikit-learn, TensorFlow)",
      "C++",
      "Power BI",
      "Microsoft Access",
      "Data cleaning & visualisation",
    ],
  },
  {
    index: "02",
    title: "Engineering & Automation",
    items: [
      "MATLAB",
      "Arduino / ESP32",
      "Multisim",
      "Proteus",
      "SCADA / HMI",
      "Instrumentation & control",
    ],
  },
  {
    index: "03",
    title: "Software & Digital Technologies",
    items: [
      "Flutter",
      "AI-assisted web development",
      "UI/UX refinement",
      "Software testing & deployment",
      "Microsoft Azure fundamentals",
      "Microsoft Office Suite",
    ],
  },
  {
    index: "04",
    title: "Professional & Research Skills",
    items: [
      "Research methodology",
      "Technical reporting",
      "Records management",
      "Analytical problem-solving",
      "Leadership",
      "Communication & teamwork",
    ],
  },
];

const credentials = [
  {
    title: "Naija Automation Fest 2.0",
    detail: "Certificate of volunteering · 9ja Automation Hub",
    year: "2026",
  },
  {
    title: "AI Hackathon",
    detail: "Certificate of participation · Second place",
    year: "2025",
  },
  {
    title: "Diploma in Computer Operations",
    detail: "Upper Credit · Vision Best Tech Computers Ltd",
    year: "2023",
  },
  {
    title: "International Youth Math Challenge",
    detail: "Bronze Honour · Top 350 globally · Top 35 in Nigeria",
    year: "2022",
  },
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
    <main>
      <section className="border-b border-[var(--line)] py-14 md:py-20">
        <div className="site-container">
          <p className="section-label">
            <span className="section-label-dot" aria-hidden="true" />
            03 / Experience &amp; Skills
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)] md:text-6xl">
            Industrial training, research, and technical capabilities.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[var(--muted)] md:text-[17px]">
            A structured record of field operations, embedded hardware training,
            technical tools, honours, and engineering communities.
          </p>
        </div>
      </section>

      {/* Experience Timeline */}
      <section
        aria-labelledby="experience-heading"
        className="border-b border-[var(--line)] py-16 md:py-24"
      >
        <div className="site-container">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-4">
            <h2
              id="experience-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl"
            >
              Experience
            </h2>
            <span className="mono text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
              {String(experience.length).padStart(2, "0")} Roles
            </span>
          </div>

          <div className="divide-y divide-[var(--line)]">
            {experience.map((item) => (
              <article
                key={`${item.role}-${item.date}`}
                className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-10 md:py-10"
              >
                <div className="mono text-[11.5px] tracking-[0.1em] text-[var(--blue)] uppercase">
                  {item.date}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text)] md:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-6 text-[var(--text-secondary)]">
                    {item.org}
                  </p>
                  {item.details.length > 0 && (
                    <ul className="mt-4 max-w-3xl space-y-2.5 text-[14px] leading-[1.7] text-[var(--muted)]">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--dim)]"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section
        aria-labelledby="skills-heading"
        className="border-b border-[var(--line)] bg-[var(--bg-elevated)] py-16 md:py-24"
      >
        <div className="site-container">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-4">
            <h2
              id="skills-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl"
            >
              Technical Skills
            </h2>
            <span className="mono text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
              04 Domains
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((group) => (
              <article
                key={group.title}
                className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="mono text-[11px] text-[var(--blue)]">
                    {group.index}
                  </span>
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill} className="tech-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Honours */}
      <section
        aria-labelledby="credentials-heading"
        className="border-b border-[var(--line)] py-16 md:py-24"
      >
        <div className="site-container">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-4">
            <h2
              id="credentials-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl"
            >
              Certifications &amp; Honours
            </h2>
            <span className="mono text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
              2022 — 2026
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {credentials.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <span className="mono text-[11px] tracking-[0.12em] text-[var(--purple-soft)]">
                  {item.year}
                </span>
                <div className="mt-4">
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-6 text-[var(--muted)]">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Communities */}
      <section
        aria-labelledby="communities-heading"
        className="py-16 md:py-24"
      >
        <div className="site-container">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-4">
            <h2
              id="communities-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] md:text-3xl"
            >
              Communities &amp; Affiliations
            </h2>
            <span className="mono text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
              {String(communities.length).padStart(2, "0")} Organisations
            </span>
          </div>

          <ul className="grid gap-x-10 border-t border-[var(--line)] md:grid-cols-2">
            {communities.map((name, idx) => (
              <li
                key={name}
                className="flex items-baseline gap-4 border-b border-[var(--line)] py-4 text-[14px] leading-6 text-[var(--text-secondary)]"
              >
                <span className="mono text-[11px] text-[var(--dim)]">
                  0{idx + 1}
                </span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
