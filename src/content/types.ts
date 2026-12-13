export type TechIconKey =
  | 'nodejs'
  | 'express'
  | 'rest'
  | 'jwt'
  | 'cron'
  | 'awsS3'
  | 'react'
  | 'reactNative'
  | 'angular'
  | 'typescript'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'tailwind'
  | 'bootstrap'
  | 'expo'
  | 'mongodb'
  | 'git'
  | 'github'
  | 'cicd'
  | 'testing'
  | 'jira'
  | 'slack'
  | 'vscode'
  | 'cursor'
  | 'claude'
  | 'codex'
  | 'antigravity';

export interface ContactLink {
  id: 'email' | 'phone' | 'whatsapp' | 'linkedin' | 'github' | 'phone-india';
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export type CapabilityArtworkKey = 'mobile' | 'fullstack' | 'apis' | 'geolocation';

export interface CapabilityItem {
  id: string;
  title: string;
  artwork: CapabilityArtworkKey;
}

export interface ProfileContent {
  name: string;
  initials: string;
  roleLine: string;
  headlineTitle: string;
  heroSummary: string;
  location: string;
  availability: string;
  nationality: string;
  visaStatus: string;
  portraitSrc?: string;
  portraitAlt: string;
  externalResumeUrl?: string;
  localResumePath: string;
  aboutParagraphs: string[];
  keyFacts: ProfileFact[];
  capabilities: CapabilityItem[];
  contactHeadline: string;
  contactSubcopy: string;
  contacts: ContactLink[];
  sameAs: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface SkillItem {
  name: string;
  iconKey: TechIconKey;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export interface MarqueeTechItem {
  name: string;
  group: 'Backend' | 'Cloud' | 'Frontend' | 'Databases' | 'DevOps & AI';
  iconKey: TechIconKey;
}

export type ProjectArtworkKey = 'pocket-mart' | 'livestock' | 'near2me' | 'nearby-estate';

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  role: string;
  summary: string;
  artwork: ProjectArtworkKey;
  stack: SkillItem[];
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  gradeOrNote?: string;
  isLatest: boolean;
  category: 'education' | 'training';
}
