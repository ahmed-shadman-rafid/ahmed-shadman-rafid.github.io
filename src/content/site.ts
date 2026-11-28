/**
 * Site-wide profile information and links.
 * Edit this file to update your name, tagline, positions, and contact links.
 * Leave a URL as an empty string ("") to hide that link everywhere.
 */
import profileData from "./data/profile.json";

export const profile = {
  name: "Ahmed Shadman Rafid",
  /** Other spellings of your name in author lists; these are bolded too. */
  authorAliases: ["A.S. Rafid", "A. S. Rafid"],
  shortTitle: "Public Health Researcher · Climate & Environmental Health Epidemiology",
  intro:
    "I am a public health researcher with over five years of experience in environmental health, health systems, and epidemiological research in Bangladesh. I am currently completing a Master of Health Sciences in Epidemiology and Biomedical Data Science at the University of Oulu, Finland, where my thesis in the EU-funded TRIGGER project examines ambient temperature and cardiovascular hospitalisations across four European centres. I combine a background in environmental engineering and applied statistics with field research funded by the World Bank, WHO, IGC, and JICA. I am seeking a funded PhD position in climate and environmental health epidemiology starting in 2027.",
  positions: [
    {
      role: "Master's Student, Epidemiology & Biomedical Data Science",
      org: "University of Oulu",
      url: "https://www.oulu.fi/en",
    },
    {
      role: "Master's Thesis Researcher",
      org: "EU-funded TRIGGER project",
      url: "",
    },
  ],
  location: "Oulu, Finland",
  email: "shadman.rafid@student.oulu.fi",
  /** Set from the admin panel (Profile photo page), stored in data/profile.json. */
  photo: profileData.photo,
  photoAlt: "Portrait of Ahmed Shadman Rafid",
  /** Replace the PDF from the admin panel (CV page); the file name stays the same. */
  cvUrl: "/Ahmed_Shadman_Rafid_CV.pdf",
};

export const links = {
  scholar: "",
  linkedin: "https://linkedin.com/in/ahmedsr",
  github: "",
  website: "",
};

export const seo = {
  title: "Ahmed Shadman Rafid | Public Health Researcher",
  description:
    "Ahmed Shadman Rafid is a public health researcher working on climate and environmental health epidemiology, health systems, and environmental health in Bangladesh and Europe.",
};

export const navItems = [
  { label: "Home", to: "/" },
  { label: "Research", to: "/research" },
  { label: "Publications", to: "/publications" },
  { label: "Ongoing Work", to: "/ongoing" },
  { label: "Education & Skills", to: "/education" },
  { label: "Awards", to: "/awards" },
] as const;

/** External nav links (open in a new tab). The CV opens the PDF directly. */
export const navExternal = [{ label: "CV", href: profile.cvUrl }] as const;
