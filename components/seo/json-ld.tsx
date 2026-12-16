import { type FC } from "react";
import {
  CONTACT_POINT_EMAIL,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SECTIONS,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/constants/seo-constants";
import {
  HERO_LOCATION,
  HERO_NAME,
  HERO_ROLE,
} from "@/constants/hero-constants";
import { SKILL_CHIPS } from "@/constants/skills-constants";

const [city, state] = HERO_LOCATION.split(",").map((part) => part.trim());

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: HERO_NAME,
  jobTitle: HERO_ROLE,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  email: `mailto:${CONTACT_POINT_EMAIL}`,
  image: `${SITE_URL}${OG_IMAGE}`,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Srinivasa Ramanujan Institute of Technology (SRIT)",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: city,
    addressRegion: state,
    addressCountry: "India",
  },
  knowsAbout: SKILL_CHIPS,
  sameAs: SOCIAL_PROFILES,
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#person` },
};

const sectionId = (hash: string) => `${SITE_URL}/${hash}`;

const sections = SITE_SECTIONS.map((section) => ({
  "@type": "WebPageElement",
  "@id": sectionId(section.hash),
  name: section.name,
  description: section.description,
  url: sectionId(section.hash),
  isPartOf: { "@id": `${SITE_URL}/#webpage` },
}));

const navigation = {
  "@type": "ItemList",
  "@id": `${SITE_URL}/#sections`,
  name: `${SITE_NAME} sections`,
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: SITE_SECTIONS.length,
  itemListElement: SITE_SECTIONS.map((section, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: section.name,
    url: sectionId(section.hash),
  })),
};

const profilePage = {
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#person` },
  mainEntity: { "@id": `${SITE_URL}/#person` },
  inLanguage: "en",
  primaryImageOfPage: `${SITE_URL}${OG_IMAGE}`,
  hasPart: sections.map((section) => ({ "@id": section["@id"] })),
  significantLink: SITE_SECTIONS.map((section) => sectionId(section.hash)),
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [person, website, profilePage, navigation, ...sections],
};

export const JsonLd: FC = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
  />
);
