/** Awards & recognition, grouped by category. */
export interface Award {
  title: string;
  year: string;
  org?: string;
  description?: string;
  href?: string;
}

export const academicDistinctions: Award[] = [
  {
    title: "Bangladesh Government Scholarship for Academic Excellence",
    year: "2011",
    org: "Education Board Bangladesh",
    description: "Awarded for results in the Secondary School Certificate (SSC) examination.",
  },
];

export const competitions: Award[] = [
  {
    title: "1st Runner Up, Scientific Poster Presentation",
    year: "2017",
    org: "Civil Engineering Fest, Military Institute of Science and Technology (MIST)",
  },
  {
    title: "2nd Runner Up, Environmental Case Competition",
    year: "2016",
    org: "Islamic University of Technology (IUT)",
  },
];
