export interface Education {
  institution: string;
  location: string;
  period: string;
  credential: string;
  metric: string;
}

export interface Experience {
  company: string;
  location: string;
  period: string;
  role: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface Project {
  title: string;
  period?: string;
  highlights: string[];
  techUsed: string[];
  description: string;
}

export interface Profile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  objective: string;
  education: Education[];
  experience: Experience[];
  skills: {
    category: string;
    items: string[];
  }[];
  projects: Project[];
  certifications: string[];
  activities: string[];
}

export const profileData: Profile = {
  name: "Molli Aravind Sai",
  title: "Mechanical Engineer & Project Execution Specialist",
  email: "aravindsaimolli@gmail.com",
  phone: "7989964071",
  location: "Visakhapatnam, Andhra Pradesh, India",
  objective: "Highly motivated and detail-oriented Mechanical Engineering graduate, currently specializing in large-scale mechanical systems installation and project coordination in the Railway Division. Eager to apply strong foundations in mechanical manufacturing, CAD/CAE design, automation, and project management to deliver efficient, high-performance, and sustainable engineering solutions.",
  education: [
    {
      institution: "Vignan's Institute of Information Technology",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "Oct 2022 – May 2025",
      credential: "Bachelor of Mechanical Engineering",
      metric: "CGPA: 8.80 / 10"
    },
    {
      institution: "GOVT Polytechnic Visakhapatnam",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "June 2019 – April 2022",
      credential: "Diploma in Mechanical Engineering",
      metric: "Percentage: 88.40%"
    },
    {
      institution: "Chaitanya High School",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "June 2018 – Mar 2019",
      credential: "Matriculation (10th Standard)",
      metric: "CGPA: 10 / 10"
    }
  ],
  experience: [
    {
      company: "Taikisha Engineering India Pvt Ltd",
      location: "Kazipet, Warangal, Hyderabad",
      period: "March 2026 – Current",
      role: "Graduate Engineer Trainee | Projects Execution - Railway Division",
      highlights: [
        "Focusing on large-scale mechanical systems installation, alignment, and execution within the Railway Division.",
        "Coordinating multi-disciplinary tasks to ensure projects meet rigorous safety, budget, and scheduling guidelines.",
        "Supervising on-site installation processes, conducting quality inspections, and verifying mechanical tolerances.",
        "Managing project documentation, material tracking, and collaborating with cross-functional subcontractor teams."
      ],
      metrics: [
        { label: "Focus", value: "Railway Projects" },
        { label: "Location", value: "Kazipet (Warangal)" },
        { label: "Role", value: "GET - Execution" }
      ]
    },
    {
      company: "METALKRAFT LTD",
      location: "Bengaluru, Karnataka",
      period: "June 2025 – March 2026",
      role: "Graduate Engineer Trainee (GET)",
      highlights: [
        "Prepared and analyzed Hourly Production Reports (Plan vs Actual) to monitor throughput, identify shortfalls, and improve cycle efficiency.",
        "Tracked daily production trends using custom graphs and executed Root Cause Analysis (RCA) for downtime, quality defects, and throughput losses.",
        "Monitored Overall Equipment Effectiveness (OEE) and integrated Pareto Analysis to target and minimize structural downtime losses.",
        "Conducted physical time-and-motion studies to analyze cycle times and operator performance, identifying friction points to increase operator efficiency."
      ],
      metrics: [
        { label: "Analyzed", value: "OEE & Cycle Times" },
        { label: "Tools", value: "Pareto & RCA" },
        { label: "Output Tracked", value: "Hourly Plan vs Actual" }
      ]
    },
    {
      company: "METALKRAFT LTD",
      location: "Bengaluru, Karnataka",
      period: "Dec 2024 – June 2025",
      role: "Engineering Intern (6-Month Capstone)",
      highlights: [
        "Acquired deep practical knowledge and hands-on operational experience with cold roll formed steel sections.",
        "Assisted senior engineers in configuring forming rolls, conducting quality checks on profile tolerances, and analyzing material flow behavior."
      ]
    },
    {
      company: "Indo German Institute of Advanced Technology (IGIAT)",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "Summer 2024",
      role: "ANSYS Research Intern",
      highlights: [
        "Completed an intensive structural and thermal simulation internship using ANSYS Workbench.",
        "Designed and simulated complex mechanical loading conditions and thermal gradients, translating results into structural design recommendations."
      ]
    },
    {
      company: "AEP Industrial Internship",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "2024 (1 Month)",
      role: "Design Engineer Intern",
      highlights: [
        "Designed and drafted industrial-grade Heat Exchangers using advanced CAD software.",
        "Modeled key components including Baffle Plates, Dish Ends, Nozzles, Saddle Supports, and Lifting Legs in compliance with mechanical safety standards."
      ]
    },
    {
      company: "RINL Steel Plant (Vizag Steel)",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "2019 (6 Months)",
      role: "Diploma Industrial Trainee | Hydraulics & Lubrication Dept",
      highlights: [
        "Gained hands-on exposure to heavy industrial machinery and processes within the Hydraulics and Lubrication division.",
        "Maintained and troubleshot heavy hydraulic systems, hydraulic jacks, cutting torches, and distributed plant lubrication lines."
      ]
    }
  ],
  skills: [
    {
      category: "CAD & Design Engineering",
      items: ["AutoCAD (2D Drafting, Manufacturing Drawings, GD&T Basics)", "CATIA V5 (Part Design, Assembly Design, Constrained Sketching)"]
    },
    {
      category: "Engineering Simulation & CAE",
      items: ["ANSYS Workbench (Structural Analysis, Thermal Analysis, FEA Result Interpretation)"]
    },
    {
      category: "Manufacturing & Production",
      items: ["Overall Equipment Effectiveness (OEE)", "Pareto Analysis", "Root Cause Analysis (RCA)", "Time & Cycle Studies", "Cold Roll Forming Processes"]
    },
    {
      category: "Project & Process Management",
      items: ["Mechanical Systems Installation", "On-site Project Coordination", "Hourly Production Reports", "MS Excel (Calculations, Charting, Production Dashboards)", "Team Collaboration & Contractor Supervision"]
    }
  ],
  projects: [
    {
      title: "Low Frequency Vibration for Mitigation of Fouling & Intensification of Thermal Performance of a Heat Exchanger",
      description: "Experimental academic research exploring active mechanical excitation techniques to tackle fouling and optimize thermal efficiency.",
      highlights: [
        "Conducted an experimental study utilizing Al₂O₃-water nanofluids inside a custom-fabricated heat exchanger.",
        "Applied controlled low-frequency mechanical vibration (30Hz – 60Hz) directly to the tube bundle to disrupt fluid boundary layers.",
        "Demonstrated a significant improvement in heat transfer coefficient and a major mitigation of mineral fouling.",
        "Optimized nanofluid concentration and vibration frequency parameters to achieve maximum thermal efficiency."
      ],
      techUsed: ["Al₂O₃ Nanofluids", "Mechanical Excitation (30-60 Hz)", "Thermal Analysis", "Heat Exchanger Design"]
    },
    {
      title: "Solar Scarecrow with Sound Sensing",
      period: "2023",
      description: "An automated agricultural safety project powered by clean energy to protect farm fields autonomously.",
      highlights: [
        "Designed and built a solar-powered autonomous scarecrow with integrated solar charging and control circuitry.",
        "Implemented high-sensitivity sound sensing to detect animal intrusion in real-time.",
        "Configured autonomous ultrasonic and audible alarms triggered dynamically on detection, eliminating chemical and physical crop protection hazards."
      ],
      techUsed: ["Solar PV Systems", "Sound Sensing Circuitry", "Autonomous Alarm Control", "Agriculture Tech"]
    }
  ],
  certifications: [
    "ANSYS Structural & Thermal Simulation Certification (IGIAT Visakhapatnam)",
    "ANSYS Virtual Capstone Internship Certification (EduSkills)",
    "NPTEL Certification – Advanced Machining Processes (IIT Kanpur)",
    "NPTEL Certification – Social Innovation in Industry 4.0 (IIT Kharagpur)"
  ],
  activities: [
    "Volunteer, Indian Navy Marathon 2023 (Visakhapatnam)",
    "Participant, Vista 2k23 National-Level Technical Competition (Sustainable Technologies Quiz)"
  ]
};
