export interface SemesterMeta {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface YearMeta {
  id: string;
  badge: string;
  title: string;
  description: string;
  semesters: readonly [SemesterMeta, SemesterMeta];
}

export interface BranchHeadlineConfig {
  primary: string;
  accent?: string;
  italicAccent?: boolean;
}

export interface BranchCurriculumConfig {
  breadcrumbLabel: string;
  eyebrow: string;
  headline: BranchHeadlineConfig;
  subtitle: string;
  years: readonly YearMeta[];
  csbsFoundationSemesters?: readonly [SemesterMeta, SemesterMeta];
}

export const commonFirstYearSemesters: readonly [SemesterMeta, SemesterMeta] = [
  {
    id: "semester-1",
    num: "01",
    title: "Semester 1",
    description:
      "Physics Cycle • Engineering Physics, Mathematics-I & Engineering Basics",
  },
  {
    id: "semester-2",
    num: "02",
    title: "Semester 2",
    description:
      "Chemistry Cycle • Engineering Chemistry, Mathematics-II & Basic Sciences",
  },
];

const ENGINEERING_SUBTITLE =
  "Your curriculum, structured for clarity. Explore subjects, mapped PYQs and intelligent learning resources.";

const engineeringBranchMeta: Record<string, BranchCurriculumConfig> = {
  aiml: {
    breadcrumbLabel: "AI & ML",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Artificial Intelligence & ",
      accent: "Machine Learning.",
      italicAccent: true,
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Mathematical foundations, algorithms, and core AI/ML principles.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Probability, Data Structures, AI & OOPM",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Discrete Math, Algorithms, COA & Machine Learning",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "Systems engineering, deep learning, and pattern recognition.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "OS, DBMS, Deep Learning & ML Optimization",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description:
              "TOC, Networks, Image Processing & Pattern Recognition",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Applied vision, predictive modeling, and high-performance systems.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Computer Vision, Advanced ML & Predictive Analytics",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Big Data, High-Performance & Quantum Computing",
          },
        ],
      },
    ],
  },
  cse: {
    breadcrumbLabel: "Computer Science",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Computer Science Engineering",
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Discrete mathematics, data structures, systems, and architecture.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description:
              "Discrete Structure, Data Structures & Digital Systems",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Math-III, Algorithms, Software Eng., COA & OS",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "Computation theory, databases, networks, and compiler design.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "Theory of Computation, DBMS & Cyber Security",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Machine Learning, Computer Networks & Compilers",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Software architecture, distributed cloud systems, and deep learning.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Software Architectures, Deep Learning & Big Data",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "IoT, Blockchain, Cloud & High-Performance Computing",
          },
        ],
      },
    ],
  },
  csit: {
    breadcrumbLabel: "CS & IT",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Computer Science & ",
      accent: "Information Technology.",
      italicAccent: true,
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Data structures, digital circuits, communication, and databases.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Discrete Math, Data Structures & Digital Circuits",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Math-III, Algorithms, COA & Database Systems",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "Networking, operating systems, machine learning, and architecture.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "Networking, Operating Systems, TOC & Microprocessors",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Agile Software Eng., Machine Learning & Wireless",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Information retrieval, NLP, IoT, and large-scale data systems.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "IoT, Compiler Design, Semantic Web & NLP",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Data Science, Warehousing & Blockchain Technology",
          },
        ],
      },
    ],
  },
  aids: {
    breadcrumbLabel: "AI & Data Science",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Artificial Intelligence & ",
      accent: "Data Science.",
      italicAccent: true,
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Statistics for data science, AI basics, databases, and OS.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Probability & Statistics, Data Structures & AI",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Math-III, DBMS, Agile Software Eng. & Data Science",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "Machine learning pipelines, deep learning, and data warehousing.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "TOC, Machine Learning, Web Tech & Architecture",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Deep Learning, Networks, Data Mining & Image Proc.",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Computer vision, cloud intelligence, and reinforcement learning.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Computer Vision, Cloud & Predictive Analytics",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Big Data, NLP, Reinforcement Learning & RPA",
          },
        ],
      },
    ],
  },
  csbs: {
    breadcrumbLabel: "CS & Business Systems",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Computer Science & ",
      accent: "Business Systems.",
      italicAccent: true,
    },
    subtitle: ENGINEERING_SUBTITLE,
    csbsFoundationSemesters: [
      {
        id: "semester-1",
        num: "01",
        title: "Semester 1",
        description: "Discrete Math, Statistics, Calculus & Fundamentals of CS",
      },
      {
        id: "semester-2",
        num: "02",
        title: "Semester 2",
        description: "Linear Algebra, DSA, Electronics & Fundamentals of Econ.",
      },
    ],
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Automata, algorithms, computational statistics, and operations.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Automata Theory, COA, OOP, Statistics & DBMS",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "OS, Algorithms, Software Eng. & Operations Research",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "Software modeling, compiler design, security, and management.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description:
              "UML Design, Compilers, Management & Business Strategy",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Networks, Info Security, AI & Financial Accounting",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Usability engineering, cognitive analytics, and enterprise systems.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Usability Design, Financial Mgmt., IoT & Cryptology",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "IT Project Mgmt., Computational Finance & Enterprise",
          },
        ],
      },
    ],
  },
  cscy: {
    breadcrumbLabel: "Cyber Security",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Computer Science & ",
      accent: "Cyber Security.",
      italicAccent: true,
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Cryptography basics, data structures, networks, and operating systems.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description:
              "Cryptography, Data Structures, Digital Systems & OOPM",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Linear Algebra, Cyber Security, Networks, OS & DBMS",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "OS internals, network protection, forensics, and applied crypto.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "OS Internals, Algorithms, Biometrics & Net Security",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Digital Forensics, Software Eng. & Applied Crypto",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Penetration testing, blockchain security, and hardware defense.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "ML, Penetration Testing & Mobile Forensics",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Hardware Security, DB Security & Wireless Security",
          },
        ],
      },
    ],
  },
  civil: {
    breadcrumbLabel: "Civil Engineering",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Civil Engineering",
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Construction materials, surveying, mechanics, and structural basics.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Math-III, Construction Materials, Surveying & SOM",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Structural Analysis-I, Transportation & Geology",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "Fluid mechanics, reinforced concrete design, and infrastructure.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description:
              "Fluid Mechanics-I, Structural Analysis-II & Estimation",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "RCC Design-I, Environmental & Water Resource Eng.",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Geotechnical systems, steel structures, hydrology, and seismic design.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Geotechnical, Prestressed Concrete & RCC-II",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Steel Structures, Hydrology & Earthquake Design",
          },
        ],
      },
    ],
  },
  me: {
    breadcrumbLabel: "Mechanical Engineering",
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: "Mechanical Engineering",
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description:
          "Thermodynamics, strength of materials, fluid mechanics, and kinematics.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Math-III, Thermodynamics, Materials & Manufacturing",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description:
              "Fluid Mechanics, Theory of Machines & Instrumentation",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description:
          "IC engines, mechanical vibrations, mechatronics, and component design.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "IC Engines, Vibrations, Mechatronics & Dynamics",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Thermal Eng., Machine Design, Turbomachinery & CAE",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Heat transfer, power plants, refrigeration, and production control.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Heat & Mass Transfer, Power Plants & Machine Design",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Refrigeration, Automobile Eng. & Production Control",
          },
        ],
      },
    ],
  },
};

export function getBranchCurriculumConfig(
  branchId: string,
  branchDisplayName: string
): BranchCurriculumConfig {
  if (branchId === "common") {
    return {
      breadcrumbLabel: "Common First Year",
      eyebrow: "RGPV · Engineering Foundation",
      headline: {
        primary: "Common First Year",
      },
      subtitle: "Explore your foundational engineering curriculum.",
      years: [],
    };
  }

  if (engineeringBranchMeta[branchId]) {
    return engineeringBranchMeta[branchId];
  }

  return {
    breadcrumbLabel: branchDisplayName,
    eyebrow: "RGPV · Undergraduate Engineering",
    headline: {
      primary: branchDisplayName,
    },
    subtitle: ENGINEERING_SUBTITLE,
    years: [
      {
        id: "year-2",
        badge: "Year II",
        title: "2nd Year",
        description: "Core engineering fundamentals and analytical methods.",
        semesters: [
          {
            id: "semester-3",
            num: "03",
            title: "Semester 3",
            description: "Core Subjects & Foundational Concepts",
          },
          {
            id: "semester-4",
            num: "04",
            title: "Semester 4",
            description: "Intermediate Core & System Design",
          },
        ],
      },
      {
        id: "year-3",
        badge: "Year III",
        title: "3rd Year",
        description: "Domain specializations, technical electives, and labs.",
        semesters: [
          {
            id: "semester-5",
            num: "05",
            title: "Semester 5",
            description: "Advanced Technical Subjects & Electives",
          },
          {
            id: "semester-6",
            num: "06",
            title: "Semester 6",
            description: "Specialized Subjects & Minor Project",
          },
        ],
      },
      {
        id: "year-4",
        badge: "Year IV",
        title: "4th Year",
        description:
          "Departmental electives, major project work, and training.",
        semesters: [
          {
            id: "semester-7",
            num: "07",
            title: "Semester 7",
            description: "Advanced Electives & Major Project I",
          },
          {
            id: "semester-8",
            num: "08",
            title: "Semester 8",
            description: "Industry Training & Capstone Project",
          },
        ],
      },
    ],
  };
}
