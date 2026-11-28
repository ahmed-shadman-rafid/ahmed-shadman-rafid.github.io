/** Degrees and skills (from the CV). */

export interface Degree {
  institution: string;
  url?: string;
  degree: string;
  period: string;
  location: string;
  points: string[];
}

export const education: Degree[] = [
  {
    institution: "University of Oulu",
    url: "https://www.oulu.fi/en",
    degree: "Master of Health Sciences, Epidemiology & Biomedical Data Science",
    period: "2025 – May 2027 (expected)",
    location: "Oulu, Finland",
    points: [
      "78 of 120 ECTS credits completed; grade average 3.8/5.",
      "Master's thesis (Aug 2026 – present), EU-funded TRIGGER project: ambient temperature and cardiovascular hospitalisations in four European centres (CrossCLAVIS). Methods: time-stratified case-crossover design, conditional logistic regression, distributed lag non-linear models (DLNM), random-effects meta-analysis, and effect modification by socioeconomic factors. Supervisors: Dr Anna Pulakka and Dr Warner van Kersen.",
      "Coursework in biostatistics, causal inference, survival analysis, study design, and machine learning for biomedical data, using R.",
    ],
  },
  {
    institution: "Jahangirnagar University",
    url: "https://juniv.edu/",
    degree: "Master's in Applied Statistics and Data Science",
    period: "2022 – 2023",
    location: "Dhaka, Bangladesh",
    points: [
      "GPA: 3.65/4.00.",
      "Advanced coursework in statistical modelling, machine learning, and big-data analytics.",
      "Python, R, and Stata for data manipulation, visualisation, and advanced analytics.",
    ],
  },
  {
    institution: "Military Institute of Science & Technology (MIST)",
    url: "https://mist.ac.bd/",
    degree: "Bachelor of Science in Civil Engineering",
    period: "2014 – 2018",
    location: "Dhaka, Bangladesh",
    points: [
      "Major: Environmental Engineering; Minor: Geotechnical Engineering.",
      "Thesis: Assessment of Dhaleshwari River Water Quality due to Industrial Pollution.",
      "Foundations in structural design, hydrology, and environmental impact assessment.",
    ],
  },
];

export interface SkillGroup {
  group: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    group: "Statistics & Data Science",
    items: ["R", "Stata", "Python (NumPy, pandas, scikit-learn, TensorFlow)", "SPSS", "MATLAB"],
  },
  {
    group: "Environmental Epidemiology",
    items: [
      "Time-stratified case-crossover",
      "Conditional logistic regression",
      "Distributed lag non-linear models (DLNM)",
      "Random-effects meta-analysis",
      "Effect modification",
    ],
  },
  {
    group: "Epidemiological Methods",
    items: [
      "Causal inference",
      "Study design",
      "Survival analysis",
      "Life-course epidemiology",
      "Machine learning in medicine",
    ],
  },
  { group: "Data Collection & Survey Tools", items: ["KoboToolbox", "ODK"] },
  { group: "Geospatial Analysis", items: ["ArcGIS Desktop / Pro"] },
  {
    group: "Languages",
    items: ["English (fluent; all degrees taught in English)", "Bengali (native)"],
  },
];
