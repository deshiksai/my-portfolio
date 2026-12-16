import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION =
  "Deshik Sai — 3rd-year B.Tech CSE student at SRIT, Anantapur, learning Machine Learning and aspiring to be an AI/ML & GenAI engineer. Open to internships.";

export const SITE_TAGLINE =
  "B.Tech CSE student learning Machine Learning, Python, and AI/ML foundations.";

export const OG_IMAGE = "/opengraph-image";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_US";

export const OG_IMAGES = [
  {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const SITE_KEYWORDS = [
  HERO_NAME,
  "AI/ML Engineer",
  "Generative AI",
  "Machine Learning",
  "B.Tech CSE",
  "SRIT",
  "Srinivasa Ramanujan Institute of Technology",
  "Python",
  "NumPy",
  "pandas",
  "Scikit-learn",
  HERO_LOCATION,
  "India",
  "Portfolio",
];

export const HOME_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const HOME_DESCRIPTION =
  "Portfolio of Deshik Sai, a 3rd-year B.Tech CSE student in Anantapur, Andhra Pradesh learning Machine Learning and seeking AI/ML internships.";

export const ADMIN_TITLE = "Contact submissions";

export const ADMIN_DESCRIPTION =
  "Private dashboard for contact form submissions. Not part of the public site.";

export const ADMIN_LOGIN_TITLE = "Sign in";

export const ADMIN_LOGIN_DESCRIPTION =
  "Sign in to the private contact submissions dashboard.";

export const SITE_SECTIONS = [
  {
    name: "Home",
    hash: "#home",
    description: `${HERO_NAME}, ${HERO_ROLE} and B.Tech CSE student learning Machine Learning.`,
  },
  {
    name: "About",
    hash: "#about",
    description: `Background, education at SRIT, and skills of ${HERO_NAME} in ${HERO_LOCATION}.`,
  },
  {
    name: "Work",
    hash: "#work",
    description:
      "Projects and learning work in Python, NumPy, pandas, Scikit-learn, and HTML/JavaScript.",
  },
  {
    name: "Journey",
    hash: "#experience",
    description: `Education at Srinivasa Ramanujan Institute of Technology and hackathon achievement of ${HERO_NAME}.`,
  },
  {
    name: "Contact",
    hash: "#contact",
    description: `Get in touch with ${HERO_NAME} regarding AI/ML internships and collaborations.`,
  },
] as const;

export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);

export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
