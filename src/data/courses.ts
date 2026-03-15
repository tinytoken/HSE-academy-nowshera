import { ShieldCheck, HardHat, Flame, HeartPulse, Leaf, AlertTriangle, Construction, GraduationCap, Award, BookOpen, Briefcase, FileCheck, ShieldAlert, Stethoscope, Activity, Globe } from 'lucide-react';

export interface Course {
  id: string;
  title: string;
  shortDescription: string;
  overview: string;
  duration: string;
  whoShouldTake: string;
  benefits: string[];
  careerOpportunities: string[];
  iconName: string;
}

export const courses: Course[] = [
  {
    id: "nebosh-igc",
    title: "NEBOSH IGC Course",
    shortDescription: "Globally recognized health and safety qualification.",
    overview: "The NEBOSH International General Certificate (IGC) in Occupational Health and Safety is a globally recognized qualification offered by an established independent UK examination board with over 40 years experience in providing health and safety awards in the UK and across the world. It provides a broad understanding of health and safety issues and is an essential qualification for anyone working in or wanting to work in health and safety.",
    duration: "10 Days",
    whoShouldTake: "Managers, supervisors, and employees throughout the world take the NEBOSH IGC because it gives them the skills and know-how to fulfill their health and safety responsibilities in any country and in any kind of organization.",
    benefits: [
      "Globally recognized certification",
      "Comprehensive understanding of health and safety principles",
      "Ability to identify and control workplace hazards",
      "Improved safety culture within the organization"
    ],
    careerOpportunities: [
      "Safety Officer",
      "HSE Advisor",
      "Health and Safety Manager",
      "Risk Assessor"
    ],
    iconName: "Globe"
  },
  {
    id: "iosh-managing-safely",
    title: "IOSH Managing Safely Course",
    shortDescription: "Practical step-by-step guidance with a sharp business focus.",
    overview: "IOSH Managing Safely is a flexible course for managers and supervisors in any sector, and any organization. It brings managers up to speed on the practical actions they need to take to handle health and safety in their teams.",
    duration: "3 Days",
    whoShouldTake: "Designed for managers and supervisors in any sector, and any organization worldwide, who are required to manage risk and resources.",
    benefits: [
      "Empowers managers to handle health and safety issues",
      "Practical, step-by-step guidance",
      "Sharp business focus",
      "Internationally recognized certificate"
    ],
    careerOpportunities: [
      "Team Leader",
      "Supervisor",
      "Department Manager",
      "Operations Manager"
    ],
    iconName: "Briefcase"
  },
  {
    id: "osha-30-hours",
    title: "OSHA 30 Hours Course",
    shortDescription: "Comprehensive safety program for construction and general industry.",
    overview: "The OSHA 30-hour training course is a comprehensive safety program designed for anyone involved in the construction or general industry. Specifically devised for safety directors, foremen, and field supervisors, the program provides complete information on OSHA compliance issues.",
    duration: "30 Hours",
    whoShouldTake: "Safety directors, foremen, and field supervisors; workers with some safety responsibility.",
    benefits: [
      "In-depth knowledge of OSHA standards",
      "Ability to identify, avoid, control, and prevent job site hazards",
      "Official OSHA 30-hour card",
      "Enhanced career prospects in safety management"
    ],
    careerOpportunities: [
      "Site Safety Supervisor",
      "Construction Foreman",
      "Safety Coordinator",
      "Compliance Officer"
    ],
    iconName: "HardHat"
  },
  {
    id: "osha-48-hours",
    title: "OSHA 48 Hours Course",
    shortDescription: "Advanced occupational safety and health training.",
    overview: "An extended OSHA training program that delves deeper into occupational safety and health standards, hazard recognition, and prevention strategies. This course is ideal for those requiring a more thorough understanding of workplace safety regulations.",
    duration: "48 Hours",
    whoShouldTake: "Senior safety professionals, compliance managers, and individuals seeking advanced safety knowledge.",
    benefits: [
      "Advanced understanding of complex safety regulations",
      "Expertise in hazard analysis and mitigation",
      "Leadership skills in safety management",
      "High-level certification"
    ],
    careerOpportunities: [
      "Senior Safety Manager",
      "Corporate HSE Director",
      "Lead Safety Auditor",
      "Safety Consultant"
    ],
    iconName: "ShieldCheck"
  },
  {
    id: "othm-level-3",
    title: "OTHM Level 3",
    shortDescription: "Foundation diploma in occupational health and safety.",
    overview: "The OTHM Level 3 Foundation Diploma in Occupational Health and Safety is designed to provide learners with an introduction to the principles of health and safety in the workplace. It covers essential topics such as risk assessment, hazard control, and health and safety legislation.",
    duration: "3 Months",
    whoShouldTake: "Individuals starting their career in health and safety, or those who need a foundational understanding of the subject.",
    benefits: [
      "Solid foundation in health and safety principles",
      "Pathway to higher-level qualifications",
      "Improved employability in entry-level safety roles",
      "Understanding of legal responsibilities"
    ],
    careerOpportunities: [
      "Health and Safety Assistant",
      "Junior Safety Officer",
      "Safety Administrator",
      "Compliance Assistant"
    ],
    iconName: "Award"
  },
  {
    id: "othm-level-6",
    title: "OTHM Level 6",
    shortDescription: "Advanced diploma in occupational health and safety.",
    overview: "The OTHM Level 6 Diploma in Occupational Health and Safety is a degree-level qualification designed for senior safety professionals. It focuses on strategic health and safety management, leadership, and advanced risk control techniques.",
    duration: "6-9 Months",
    whoShouldTake: "Experienced health and safety professionals seeking senior management roles or chartered status.",
    benefits: [
      "Degree-level qualification",
      "Eligibility for Graduate membership of IOSH (GradIOSH)",
      "Advanced strategic management skills",
      "Enhanced career progression"
    ],
    careerOpportunities: [
      "Health and Safety Director",
      "Senior HSE Manager",
      "Principal Safety Consultant",
      "Corporate Safety Lead"
    ],
    iconName: "GraduationCap"
  },
  {
    id: "nvq-level-3",
    title: "NVQ Level 3",
    shortDescription: "Competence-based qualification in occupational health and safety.",
    overview: "The NVQ Level 3 Certificate in Occupational Health and Safety is a work-based qualification that assesses a learner's competence in their current role. It requires learners to demonstrate their ability to apply health and safety knowledge in practical situations.",
    duration: "6-12 Months",
    whoShouldTake: "Individuals currently working in a health and safety role who want to prove their competence and gain a recognized qualification.",
    benefits: [
      "Proof of practical competence",
      "Work-based assessment (no exams)",
      "Recognized by employers globally",
      "Pathway to higher NVQ levels"
    ],
    careerOpportunities: [
      "Safety Officer",
      "HSE Coordinator",
      "Site Safety Representative",
      "Compliance Officer"
    ],
    iconName: "FileCheck"
  },
  {
    id: "nvq-level-6",
    title: "NVQ Level 6",
    shortDescription: "Senior competence-based diploma in occupational health and safety.",
    overview: "The NVQ Level 6 Diploma in Occupational Health and Safety Practice is a high-level, work-based qualification for senior safety professionals. It assesses strategic health and safety management, leadership, and the ability to influence organizational safety culture.",
    duration: "12-18 Months",
    whoShouldTake: "Senior health and safety managers, directors, and consultants who want to demonstrate their high-level competence.",
    benefits: [
      "Equivalent to a bachelor's degree",
      "Eligibility for Chartered membership of IOSH (CMIOSH)",
      "Demonstrates strategic leadership in safety",
      "Highly respected by employers"
    ],
    careerOpportunities: [
      "HSE Director",
      "Head of Health and Safety",
      "Senior Safety Consultant",
      "Global Safety Manager"
    ],
    iconName: "Award"
  },
  {
    id: "iso-irca-approved",
    title: "ISO IRCA Approved Courses",
    shortDescription: "Lead auditor training for ISO management systems.",
    overview: "ISO IRCA Approved Lead Auditor courses provide comprehensive training on auditing management systems (such as ISO 9001, ISO 14001, ISO 45001). These courses equip learners with the skills to plan, conduct, report, and follow up on audits in accordance with ISO 19011.",
    duration: "5 Days",
    whoShouldTake: "Individuals who want to become certified Lead Auditors, quality managers, and HSE professionals responsible for internal or external audits.",
    benefits: [
      "IRCA recognized certification",
      "Expertise in auditing techniques",
      "Deep understanding of ISO standards",
      "Global career opportunities as an auditor"
    ],
    careerOpportunities: [
      "Lead Auditor",
      "Quality Assurance Manager",
      "HSE Auditor",
      "Compliance Manager"
    ],
    iconName: "FileCheck"
  },
  {
    id: "first-aid-training",
    title: "First Aid Training",
    shortDescription: "Essential life-saving skills for the workplace.",
    overview: "Our First Aid Training course equips individuals with the knowledge and skills to provide immediate and effective first aid in emergency situations. It covers CPR, wound care, managing shock, and handling various medical emergencies.",
    duration: "1-3 Days",
    whoShouldTake: "Designated workplace first aiders, teachers, parents, and anyone interested in learning life-saving skills.",
    benefits: [
      "Ability to save lives in emergencies",
      "Compliance with workplace safety regulations",
      "Increased confidence in handling medical crises",
      "Recognized first aid certification"
    ],
    careerOpportunities: [
      "Designated First Aider",
      "Emergency Response Team Member",
      "Health and Safety Assistant",
      "Paramedic Assistant"
    ],
    iconName: "HeartPulse"
  },
  {
    id: "fire-safety-training",
    title: "Fire Safety Training",
    shortDescription: "Comprehensive fire prevention and response training.",
    overview: "Fire Safety Training provides essential knowledge on fire prevention, hazard identification, and emergency response procedures. Participants learn how to use fire extinguishers, conduct evacuations, and implement fire safety protocols.",
    duration: "1-2 Days",
    whoShouldTake: "Fire wardens, safety officers, facility managers, and all employees as part of general safety awareness.",
    benefits: [
      "Understanding of fire dynamics and hazards",
      "Competence in using fire fighting equipment",
      "Ability to lead safe evacuations",
      "Compliance with fire safety legislation"
    ],
    careerOpportunities: [
      "Fire Warden",
      "Fire Safety Officer",
      "Emergency Evacuation Coordinator",
      "Facility Safety Manager"
    ],
    iconName: "Flame"
  },
  {
    id: "environment-management",
    title: "Environment Management",
    shortDescription: "Strategies for sustainable environmental practices.",
    overview: "The Environment Management course focuses on the principles of environmental sustainability, pollution control, and compliance with environmental legislation. It covers topics such as waste management, energy efficiency, and environmental impact assessments.",
    duration: "3-5 Days",
    whoShouldTake: "Environmental officers, HSE professionals, and managers responsible for their organization's environmental performance.",
    benefits: [
      "Knowledge of environmental regulations",
      "Skills to implement sustainable practices",
      "Ability to conduct environmental audits",
      "Enhanced corporate social responsibility"
    ],
    careerOpportunities: [
      "Environmental Officer",
      "Sustainability Manager",
      "HSE Advisor",
      "Environmental Consultant"
    ],
    iconName: "Leaf"
  },
  {
    id: "risk-assessment-course",
    title: "Risk Assessment Course",
    shortDescription: "Practical skills for identifying and mitigating workplace risks.",
    overview: "This course provides practical training on how to conduct effective risk assessments in the workplace. Participants learn how to identify hazards, evaluate risks, implement control measures, and document their findings.",
    duration: "1-2 Days",
    whoShouldTake: "Managers, supervisors, safety representatives, and anyone responsible for conducting risk assessments.",
    benefits: [
      "Competence in identifying workplace hazards",
      "Ability to prioritize and control risks",
      "Compliance with legal requirements for risk assessment",
      "Creation of a safer working environment"
    ],
    careerOpportunities: [
      "Risk Assessor",
      "Safety Coordinator",
      "HSE Officer",
      "Operations Supervisor"
    ],
    iconName: "AlertTriangle"
  },
  {
    id: "scaffolding-safety-course",
    title: "Scaffolding Safety Course",
    shortDescription: "Safe erection, use, and dismantling of scaffolding.",
    overview: "The Scaffolding Safety Course covers the safe practices for working with scaffolding, including erection, inspection, use, and dismantling. It addresses the hazards associated with working at heights and the relevant safety regulations.",
    duration: "2-3 Days",
    whoShouldTake: "Scaffolders, construction workers, site supervisors, and safety inspectors.",
    benefits: [
      "Understanding of scaffolding safety standards",
      "Ability to inspect scaffolding for defects",
      "Prevention of falls and structural failures",
      "Compliance with construction safety regulations"
    ],
    careerOpportunities: [
      "Scaffolding Inspector",
      "Construction Safety Officer",
      "Site Supervisor",
      "Working at Heights Specialist"
    ],
    iconName: "Construction"
  },
  {
    id: "train-the-trainer-course",
    title: "Train The Trainer Course",
    shortDescription: "Develop effective instructional and training skills.",
    overview: "The Train The Trainer course is designed to equip individuals with the skills and confidence to deliver effective training sessions. It covers instructional design, presentation techniques, adult learning principles, and evaluation methods.",
    duration: "3-5 Days",
    whoShouldTake: "Subject matter experts, safety officers, HR professionals, and anyone required to deliver training within their organization.",
    benefits: [
      "Enhanced presentation and facilitation skills",
      "Ability to design engaging training materials",
      "Understanding of adult learning styles",
      "Increased effectiveness as an instructor"
    ],
    careerOpportunities: [
      "Corporate Trainer",
      "HSE Instructor",
      "Training and Development Manager",
      "Learning Facilitator"
    ],
    iconName: "BookOpen"
  },
  {
    id: "international-safety-diploma",
    title: "International Safety Diploma",
    shortDescription: "Comprehensive advanced diploma in global safety standards.",
    overview: "The International Safety Diploma is an advanced qualification that covers global health and safety standards, strategic risk management, and international safety legislation. It is designed for professionals seeking a high-level, internationally recognized credential.",
    duration: "6-12 Months",
    whoShouldTake: "Senior safety professionals, multinational HSE managers, and consultants operating on a global scale.",
    benefits: [
      "Expertise in international safety standards",
      "Strategic leadership capabilities",
      "Global recognition and career mobility",
      "Pathway to chartered professional status"
    ],
    careerOpportunities: [
      "Global HSE Director",
      "International Safety Consultant",
      "Corporate Risk Manager",
      "Senior HSE Executive"
    ],
    iconName: "Award"
  }
];
