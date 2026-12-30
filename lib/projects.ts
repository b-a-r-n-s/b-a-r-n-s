export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  status?: string;
  href: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "ig-easy-auto",
    number: "01",
    title: "IG Easy Auto",
    category: "PRODUCT / WEB",
    description:
      "A vehicle dealership website built for a real client, covering public listings, procurement requests, and backend inventory management.",
    href: "https://igsautoltd.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
  },
  {
    slug: "ai-engineer-roadmap",
    number: "02",
    title: "AI Engineer Roadmap",
    category: "PRODUCT / SOFTWARE",
    description:
      "A personal web app I built to organize my AI engineering studies and track progress across modules.",
    href: "https://airoadmaplearn.vercel.app/",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "ai-ml-learning",
    number: "03",
    title: "AI/ML Learning",
    category: "MACHINE LEARNING",
    description:
      "Working notes and code exercises covering Python, data analysis, and machine learning with scikit-learn.",
    status: "IN PROGRESS",
    href: "https://github.com/b-a-r-n-s/ai-ml-learning",
    stack: ["Python", "NumPy", "Pandas", "scikit-learn"],
  },
  {
    slug: "arduino-smart-home",
    number: "04",
    title: "Arduino Smart Home",
    category: "EMBEDDED / IOT",
    description:
      "An ESP32 smart-room setup with temperature, humidity, and distance sensors, relay switching, MQTT messaging, and Alexa control.",
    href: "https://github.com/b-a-r-n-s/arduino-smart-home",
    stack: ["ESP32", "C++", "MQTT", "Sinric Pro"],
  },
  {
    slug: "autonomous-ground-vehicle",
    number: "05",
    title: "Autonomous Ground Vehicle",
    category: "CONTROL SYSTEMS",
    description:
      "A Python simulation project modelling ground vehicle dynamics, starting with open-loop kinematics and building toward PID and LQR control.",
    status: "IN PROGRESS",
    href: "https://github.com/b-a-r-n-s/autonomous-ground-vehicle",
    stack: ["Python", "NumPy", "Matplotlib", "PID / LQR"],
  },
  {
    slug: "trivia-9ja",
    number: "06",
    title: "TRIVIA 9JA",
    category: "PRODUCT / GAME",
    description:
      "A Nigerian trivia web game with solo rounds, community challenges, player profiles, and multilingual support.",
    href: "https://trivia-9ja.vercel.app",
    stack: ["React", "TypeScript", "Vite", "Supabase"],
  },
];

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  crop?: { width: number; height: number; top: number; bottom: number };
};

export const projectScreenshots: Record<
  "roadmapDashboard" | "roadmapProgress" | "roadmapLoading" | "triviaDashboard",
  ProjectScreenshot
> = {
  roadmapDashboard: {
    src: "/projects/roadmap-dashboard.webp",
    alt: "AI Engineer Roadmap dashboard showing progress, achievements and learning phases",
    caption: "Learning dashboard",
    crop: {
      width: 691,
      height: 1536,
      top: 171,
      bottom: 1506,
    },
  },
  roadmapProgress: {
    src: "/projects/roadmap-progress.webp",
    alt: "AI Engineer Roadmap learning phases and portfolio milestone checklist",
    caption: "Learning phases and project milestones",
    crop: {
      width: 691,
      height: 1536,
      top: 61,
      bottom: 1506,
    },
  },
  roadmapLoading: {
    src: "/projects/roadmap-loading.webp",
    alt: "AI Engineer Roadmap terminal-style loading screen",
    caption: "Terminal-style loading screen",
    crop: {
      width: 691,
      height: 1536,
      top: 171,
      bottom: 1506,
    },
  },
  triviaDashboard: {
    src: "/projects/trivia-dashboard.webp",
    alt: "TRIVIA 9JA interface with solo, community and friend game modes",
    caption: "Game mode selection",
    crop: {
      width: 1222,
      height: 1536,
      top: 296,
      bottom: 1536,
    },
  },
};

export type ProjectCase = {
  role: string;
  summary: string;
  points: string[];
  repository: string;
  live: boolean;
  note?: string;
  gallery?: ProjectScreenshot[];
};

export const projectCases: Record<string, ProjectCase> = {
  "ig-easy-auto": {
    role: "Client website",
    summary:
      "Built for IG Easy Auto Limited to handle public vehicle listings, procurement requests, and internal dealership data.",
    points: [
      "Vehicle sales and procurement workflows",
      "Customer inquiry forms and admin inventory management",
      "Live production deployment for a real client",
    ],
    live: true,
    gallery: [
      {
        src: "/projects/ig-easy-auto-vehicles.webp",
        alt: "IG Easy Auto vehicle listings",
        caption: "Vehicle listings",
      },
    ],
    repository: "https://github.com/b-a-r-n-s/IG-s-EASY-AUTO-LIMITED-",
  },
  "ai-engineer-roadmap": {
    role: "Personal tool",
    summary:
      "A lightweight study tracker I built to organize my AI engineering topics, modules, and project milestones with local progress storage.",
    points: [
      "21 study modules and lesson pages",
      "Daily streak and completion tracking",
      "Progress saved locally in the browser",
    ],
    live: true,
    gallery: [
      projectScreenshots.roadmapDashboard,
      projectScreenshots.roadmapProgress,
      projectScreenshots.roadmapLoading,
    ],
    repository: "https://github.com/b-a-r-n-s/Roadmap_web",
  },
  "ai-ml-learning": {
    role: "Practice repository · in progress",
    summary:
      "My ongoing practice repo moving from Python, NumPy, and Pandas into supervised and unsupervised learning with scikit-learn.",
    points: [
      "Python, NumPy, and Pandas exercises",
      "Data cleaning, analysis, and plotting",
      "Classification, model evaluation, and clustering experiments",
    ],
    live: false,
    repository: "https://github.com/b-a-r-n-s/ai-ml-learning",
  },
  "arduino-smart-home": {
    role: "Engineering team project",
    summary:
      "A team embedded-systems project built on ESP32, combining room sensing, light and fan relays, and remote voice control.",
    points: [
      "Temperature, humidity, and distance sensing",
      "Light and fan relay control",
      "MQTT messaging and Alexa integration",
    ],
    note: "The firmware was adapted from the EEE-405-Grp-1 project by winsznx; this repository is a record of team project work and learning, not a claim of independently authored firmware.",
    live: false,
    repository: "https://github.com/b-a-r-n-s/arduino-smart-home",
  },
  "autonomous-ground-vehicle": {
    role: "Modelling and control · in progress",
    summary:
      "A step-by-step vehicle modelling project in Python. Stage 1 covers the open-loop kinematic bicycle model, with feedback control planned next.",
    points: [
      "Open-loop kinematic bicycle model in Python",
      "Euler integration and trajectory simulation",
      "PID and LQR feedback controllers planned for the next stage",
    ],
    live: false,
    repository: "https://github.com/b-a-r-n-s/autonomous-ground-vehicle",
  },
  "trivia-9ja": {
    role: "Web game",
    summary:
      "An interactive trivia game focused on Nigerian knowledge, with solo play, friend and community modes, progression, and multiple languages.",
    points: [
      "Solo rounds, friend matches, and community challenges",
      "Player profiles and score progression",
      "Multilingual interface support",
    ],
    live: true,
    repository: "https://github.com/b-a-r-n-s/TRIVIA-9JA",
  },
};
