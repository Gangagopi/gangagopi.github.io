import type { MarqueeTechItem, SkillCategory } from './types';

/**
 * Hero bottom marquee items ordered strictly:
 * Backend -> Cloud -> Frontend -> Databases -> DevOps/Testing/AI.
 */
export const HERO_MARQUEE_TECHS: MarqueeTechItem[] = [
  { name: 'Node.js', group: 'Backend', iconKey: 'nodejs' },
  { name: 'Express.js', group: 'Backend', iconKey: 'express' },
  { name: 'REST APIs', group: 'Backend', iconKey: 'rest' },
  { name: 'AWS S3', group: 'Cloud', iconKey: 'awsS3' },
  { name: 'React Native', group: 'Frontend', iconKey: 'reactNative' },
  { name: 'React.js', group: 'Frontend', iconKey: 'react' },
  { name: 'Angular', group: 'Frontend', iconKey: 'angular' },
  { name: 'TypeScript', group: 'Frontend', iconKey: 'typescript' },
  { name: 'MongoDB', group: 'Databases', iconKey: 'mongodb' },
  { name: 'GitHub', group: 'DevOps & AI', iconKey: 'github' },
  { name: 'CI/CD', group: 'DevOps & AI', iconKey: 'cicd' },
  { name: 'Cursor', group: 'DevOps & AI', iconKey: 'cursor' },
];

/**
 * Skills categories ordered strictly:
 * Back End & APIs -> Front End & Mobile -> Cloud & Storage -> DevOps, Testing & AI -> Databases & Data Modelling.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Back End & APIs',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'RESTful APIs', iconKey: 'rest' },
      { name: 'JWT Authentication', iconKey: 'jwt' },
      { name: 'Cron Jobs', iconKey: 'cron' },
    ],
  },
  {
    id: 'frontend',
    title: 'Front End & Mobile',
    skills: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'React Native', iconKey: 'reactNative' },
      { name: 'React Native Web', iconKey: 'reactNative' },
      { name: 'Expo', iconKey: 'expo' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'JavaScript (ES6+)', iconKey: 'javascript' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Storage',
    skills: [{ name: 'AWS S3', iconKey: 'awsS3' }],
  },
  {
    id: 'devops-testing-ai',
    title: 'DevOps, Testing & AI',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'CI/CD Pipelines (Basics)', iconKey: 'cicd' },
      { name: 'Unit & Integration Testing', iconKey: 'testing' },
      { name: 'Jira', iconKey: 'jira' },
      { name: 'Slack', iconKey: 'slack' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Cursor', iconKey: 'cursor' },
      { name: 'Claude Code', iconKey: 'claude' },
      { name: 'Codex', iconKey: 'codex' },
      { name: 'Antigravity', iconKey: 'antigravity' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Data Modelling',
    skills: [{ name: 'MongoDB', iconKey: 'mongodb' }],
  },
];

export const ENGINEERING_PRACTICES: string[] = [
  'API Design & Integration',
  'Authorization & Input Validation',
  'Server-Side Development',
  'NoSQL Database Design',
  'Data Modelling & CRUD Operations',
  'Cloud File Storage & Media Upload Management',
  'React Navigation & Native Modules',
  'Cross-Platform Mobile (Android & iOS)',
  'React Hooks & Reusable Components',
  'Responsive Web Design & SPA',
  'Pull Requests, Branching Workflows & Code Review',
  'Manual Testing & Debugging',
  'Performance Optimization & Clean Code',
  'Agile, Scrum, Sprint Planning & SDLC',
  'Technical Documentation',
  'Prompt Engineering',
  'E-Commerce Platforms & Admin Dashboards',
  'Geolocation & Location-Based Services',
  'Real-Time Notifications',
  'Multi-Language (i18n) Support',
];
