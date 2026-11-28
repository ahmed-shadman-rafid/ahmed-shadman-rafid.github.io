/** Research & work experience and teaching / mentoring. */

export interface Experience {
  org: string;
  orgUrl?: string;
  role: string;
  unit: string;
  period: string;
  supervisor?: string;
  points: string[];
}

export const researchExperience: Experience[] = [
  {
    org: "Friendship NGO",
    role: "Trainee, Climate and Health",
    unit: "University of Oulu traineeship grant · Dhaka, Bangladesh",
    period: "Jun 2026 – Aug 2026",
    points: [
      "Built a climate-health risk tool using weekly weather and disease data from 36 sites, combining rule-based scoring with machine-learning urgency prediction; the health team plans to implement it.",
    ],
  },
  {
    org: "BRAC James P Grant School of Public Health, BRAC University",
    orgUrl: "https://bracjpgsph.org/",
    role: "Senior Research Associate",
    unit: "Dhaka, Bangladesh",
    period: "Jun 2023 – Aug 2025",
    points: [
      "World Bank project, Health System Assessment for System-level Quality Improvement: led the data analysis team, managed large-scale health data using Stata and R, automated data-collection workflows, and maintained donor communication to ensure quality implementation.",
      "WHO project, Assessment of Blood Transfusion Services: designed research protocols, developed indicators and study tools for primary and secondary data collection, and served as focal point for communication with DGHS and WHO.",
      "Coordinated academic activities for the Master of Public Health (MPH) programme, mentoring thesis students and providing quantitative support.",
      "Assisted in planning events (orientations, seminars, stakeholder consultations) and managed internship programmes.",
    ],
  },
  {
    org: "NGO Forum for Public Health",
    role: "Research Officer",
    unit: "Dhaka, Bangladesh",
    period: "Apr 2021 – May 2023",
    points: [
      "IGC-funded RCT on waste-management behaviour: conducted a randomised controlled trial on household waste disposal; provided technical guidance on environmental sanitation, waste management, and community mobilisation; managed project planning, budgeting, and reporting.",
      "TAFSSA project (IFPRI/IWMI): collaborated on the Transforming Agri-Food Systems in South Asia survey, collecting agricultural, environmental, and socioeconomic data; contributed to tool development and data quality assurance.",
      "Contributed to the development of tools and methodologies for data collection, ensuring comprehensive and accurate datasets for analysis.",
    ],
  },
  {
    org: "Center for Resource Development Studies (CRDS) / LGED",
    role: "Junior Consultant – Water Resources Engineer",
    unit: "Dhaka, Bangladesh",
    period: "Feb 2020 – Mar 2021",
    points: [
      "Led Participatory Rural Appraisal (PRA) and feasibility studies for small-scale water resource projects under JICA funding.",
      "Prepared concept reports, IEE and EIA reports, and conducted hydrological and structural analysis based on primary field data.",
      "Collaborated with multidisciplinary teams (sociologists, environmentalists, agriculturists) to deliver project outputs.",
    ],
  },
];

export const teaching = [
  "Mentored Master of Public Health (MPH) thesis students at BRAC James P Grant School of Public Health and provided quantitative and statistical support.",
  "Coordinated academic activities for the MPH programme, including orientations, seminars, and stakeholder consultations, and managed its internship programme.",
];
