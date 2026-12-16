import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Smart Local Work",
    category: "Idea Stage · Hackathon Project",
    description:
      "Connects local workers with businesses for short-term jobs using cosine similarity, weighted scoring, and ranking.",
    subDescription: [
      "Proposed a matching pipeline using cosine similarity, weighted scoring, and ranking to pair local workers with short-term business needs.",
      "Original idea pitched with a team of 5 at the IF ELSE AI college hackathon (August 2026).",
      "Did most of the technical work and won 2nd prize.",
      "Currently at the idea stage (not a deployed application).",
    ],
    href: "",
    logo: "",
    image: "/projects/smart-local-work.webp",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Cosine Similarity", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Weighted Scoring", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Ranking", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Idea Stage", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 2,
    title: "Data Cleaning with NumPy and Pandas",
    category: "Data Preprocessing · Python",
    description:
      "Cleaned a large dataset and made it ready for machine learning model training using NumPy and pandas.",
    subDescription: [
      "Processed and cleaned a large dataset using Python, NumPy, and pandas.",
      "Handled messy records and structured the table so it is ready for model training.",
    ],
    href: "",
    logo: "",
    image: "/projects/data-cleaning.webp",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "NumPy", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "pandas", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 3,
    title: "Student Score Predictor",
    category: "Capstone · Learning Project (In Progress)",
    description:
      "In-progress capstone learning project using Scikit-learn to predict scores from study hours and previous marks.",
    subDescription: [
      "Uses Scikit-learn and Linear Regression to model study hours and previous marks against student scores.",
      "Currently in progress as a capstone learning project.",
    ],
    href: "",
    logo: "",
    image: "/projects/score-predictor.webp",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Scikit-learn", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Linear Regression", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "In Progress", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 4,
    title: "Bits vs. Qubits",
    category: "College Mini Project · Interactive Web",
    description:
      "Interactive HTML and JavaScript visualization comparing classical bits and quantum qubits, built with Claude's help.",
    subDescription: [
      "Built as a college mini project to visualize how classical bits differ from qubits.",
      "Implemented as an interactive browser visualization in HTML and JavaScript with Claude's help.",
    ],
    href: "",
    logo: "",
    image: "/projects/bits-vs-qubits.webp",
    accent: "from-sand/40 to-coral/10",
    tags: [
      { id: 1, name: "HTML", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Visualization", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
