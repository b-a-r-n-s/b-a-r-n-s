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
    description: "A production vehicle dealership platform built for customer-facing sales and procurement workflows, with dealership data management on the backend.",
    href: "https://igsautoltd.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
  },
  {
    slug: "ai-engineer-roadmap",
    number: "02",
    title: "AI Engineer Roadmap",
    category: "PRODUCT / SOFTWARE",
    description: "A web-based roadmap and progress tracker for structuring an AI engineering learning path.",
    href: "https://airoadmaplearn.vercel.app/",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "ai-ml-learning",
    number: "03",
    title: "AI/ML Learning",
    category: "MACHINE LEARNING",
    description: "An active learning repository documenting progression from Python and data analysis into machine learning with scikit-learn.",
    status: "IN PROGRESS",
    href: "https://github.com/b-a-r-n-s/ai-ml-learning",
    stack: ["Python", "NumPy", "Pandas", "scikit-learn"],
  },
  {
    slug: "arduino-smart-home",
    number: "04",
    title: "Arduino Smart Home",
    category: "EMBEDDED / IOT",
    description: "An ESP32 smart-home automation system combining environmental sensing, relay control, MQTT communication and Alexa integration.",
    href: "https://github.com/b-a-r-n-s/arduino-smart-home",
    stack: ["ESP32", "C++", "MQTT", "Sinric Pro"],
  },
  {
    slug: "autonomous-ground-vehicle",
    number: "05",
    title: "Autonomous Ground Vehicle",
    category: "CONTROL SYSTEMS",
    description: "An ongoing engineering project modelling an autonomous ground vehicle with nonlinear vehicle dynamics and feedback-control methods.",
    status: "IN PROGRESS",
    href: "https://github.com/b-a-r-n-s/autonomous-ground-vehicle",
    stack: ["Python", "NumPy", "Matplotlib", "PID / LQR"],
  },
  {
    slug: "trivia-9ja",
    number: "06",
    title: "TRIVIA 9JA",
    category: "PRODUCT / GAME",
    description: "A Nigerian trivia game built around knowledge, competition and replayability, with solo play, community challenges, profiles, progression and multilingual support.",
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

export const projectScreenshots: Record<"roadmapDashboard" | "roadmapProgress" | "roadmapLoading" | "triviaDashboard", ProjectScreenshot> = {
  "roadmapDashboard": {
    "src": "/projects/roadmap-dashboard.webp",
    "alt": "AI Engineer Roadmap dashboard showing progress, achievements and learning phases",
    "caption": "Learning dashboard",
    "crop": {
      "width": 691,
      "height": 1536,
      "top": 171,
      "bottom": 1506
    }
  },
  "roadmapProgress": {
    "src": "/projects/roadmap-progress.webp",
    "alt": "AI Engineer Roadmap learning phases and portfolio milestone checklist",
    "caption": "Learning phases and project milestones",
    "crop": {
      "width": 691,
      "height": 1536,
      "top": 61,
      "bottom": 1506
    }
  },
  "roadmapLoading": {
    "src": "/projects/roadmap-loading.webp",
    "alt": "AI Engineer Roadmap terminal-style loading screen",
    "caption": "Terminal-style loading screen",
    "crop": {
      "width": 691,
      "height": 1536,
      "top": 171,
      "bottom": 1506
    }
  },
  "triviaDashboard": {
    "src": "/projects/trivia-dashboard.webp",
    "alt": "TRIVIA 9JA interface with solo, community and friend game modes",
    "caption": "Game mode selection",
    "crop": {
      "width": 1222,
      "height": 1536,
      "top": 296,
      "bottom": 1536
    }
  }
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
    "role": "Client website",
    "summary": "Built for IG Easy Auto Limited as a real client project, connecting a customer-facing dealership website with administrative tools for managing dealership data.",
    "points": [
      "Vehicle sales and procurement workflows",
      "Application forms and dealership data management",
      "Deployment for a real client"
    ],
    "live": true,
    "gallery": [
      {
        "src": "/projects/ig-easy-auto-vehicles.webp",
        "alt": "IG Easy Auto vehicle listings",
        "caption": "Vehicle listings"
      }
    ],
    "repository": "https://github.com/b-a-r-n-s/IG-s-EASY-AUTO-LIMITED-"
  },
  "ai-engineer-roadmap": {
    "role": "Personal learning tool",
    "summary": "Built to organise my AI engineering studies and track my progress through a structured learning path.",
    "points": [
      "21 learning modules and lesson pages",
      "Progress and streak tracking",
      "Learning progress stored locally"
    ],
    "live": true,
    "gallery": [projectScreenshots.roadmapDashboard, projectScreenshots.roadmapProgress, projectScreenshots.roadmapLoading],
    "repository": "https://github.com/b-a-r-n-s/Roadmap_web"
  },
  "ai-ml-learning": {
    "role": "Learning repository · in progress",
    "summary": "A record of exercises and experiments as I progress from Python fundamentals through data analysis and machine learning.",
    "points": [
      "Python, NumPy and Pandas exercises",
      "Data analysis and visualisation",
      "Classification, model evaluation and clustering topics being explored"
    ],
    "live": false,
    "repository": "https://github.com/b-a-r-n-s/ai-ml-learning"
  },
  "arduino-smart-home": {
    "role": "Engineering team project",
    "summary": "An ESP32-based smart-room automation project combining sensors, relay control and connected-device communication.",
    "points": [
      "Temperature, humidity and distance sensing",
      "Light and fan relay control",
      "MQTT communication and Alexa integration"
    ],
    "note": "The firmware was adapted from the EEE-405-Grp-1 project by winsznx; this repository is a record of team project work and learning, not a claim of independently authored firmware.",
    "live": false,
    "repository": "https://github.com/b-a-r-n-s/arduino-smart-home"
  },
  "autonomous-ground-vehicle": {
    "role": "Modelling and control · in progress",
    "summary": "A staged engineering project exploring nonlinear vehicle modelling, state-space concepts and feedback control.",
    "points": [
      "Completed open-loop kinematic bicycle model in Python",
      "Euler integration and vehicle trajectory simulation",
      "PID and LQR feedback control are planned next-stage work"
    ],
    "live": false,
    "repository": "https://github.com/b-a-r-n-s/autonomous-ground-vehicle"
  },
  "trivia-9ja": {
    "role": "Interactive web game",
    "summary": "A Nigerian trivia game designed around knowledge, competition and replayability.",
    "points": [
      "Solo gameplay and community challenges",
      "Player profiles and progression",
      "Multilingual support"
    ],
    "live": true,
    "repository": "https://github.com/b-a-r-n-s/TRIVIA-9JA"
  }
};
