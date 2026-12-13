import type { EducationItem } from './types';

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-ktu',
    degree: 'Bachelor of Technology (B.Tech), Computer Science & Engineering',
    institution: 'APJ Abdul Kalam Technological University (KTU)',
    location: 'Thiruvananthapuram, Kerala, India',
    period: '2020 – 2024',
    gradeOrNote: 'CGPA: 6.93 / 10',
    isLatest: true,
    category: 'education',
  },
  {
    id: 'python-internship',
    degree: 'Python Full Stack Internship (Certification & Training)',
    institution: 'Inmakes Infotech Pvt. Ltd',
    location: 'Kochi, Kerala, India',
    period: 'Oct 2023 – Jan 2024',
    isLatest: false,
    category: 'training',
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary (Class XII)',
    institution: "St. Behanan's Higher Secondary School",
    period: '2018 – 2020',
    gradeOrNote: '82%',
    isLatest: false,
    category: 'education',
  },
  {
    id: 'secondary-school',
    degree: 'Secondary Education (Class X)',
    institution: "St. Behanan's Higher Secondary School",
    period: '2017 – 2018',
    gradeOrNote: '97%',
    isLatest: false,
    category: 'education',
  },
];
