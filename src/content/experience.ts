import type { ExperienceItem } from './types';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'amigosia',
    role: 'Software Engineer – Full Stack Developer (MEAN Stack & React Native)',
    organization: 'Amigosia Private Ltd',
    location: 'Palakkad, Kerala, India',
    period: 'July 2024 – Oct 2026',
    isCurrent: true,
    bullets: [
      'Developed and deployed Pocket Mart, a cross-platform e-commerce app in React Native for Kudumbashree Mission (Government of Kerala), covering product catalog, cart, order management, and checkout for a statewide user base.',
      'Designed, developed, and maintained secure RESTful APIs with Node.js, Express.js, and MongoDB, featuring JWT authentication, authorization, and input validation for web and mobile clients.',
      'Built Angular admin dashboards for real-time management of products, orders, inventory, and user activity.',
      'Developed the Livestock Management Platform using React Native and React Native Web (live at laptop-kldb.org) with geolocation services, media uploads, multi-language support, and an Angular admin dashboard.',
      'Built Near2Me (Angular, Node.js, MongoDB) with geo-search, real-time notifications, category-based listings, and cron jobs for automated ad expiration, plus NearbyEstate for location-based real estate classifieds.',
      'Integrated AWS S3 for cloud media storage, optimized UI and API response times, performed unit, integration, and manual testing with GitHub CI/CD basics, and collaborated in Agile/Scrum sprints using Jira and GitHub.',
    ],
  },
];
