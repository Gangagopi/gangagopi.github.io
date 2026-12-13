import type { ProjectItem } from './types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pocket-mart',
    title: 'Pocket Marto',
    context: 'Kudumbashree Mission, Government of Kerala',
    role: 'Software Engineer – Full Stack Developer (MEAN Stack & React Native)',
    summary:
      'Government-backed cross-platform e-commerce super app built for Kudumbashree Mission with mobile commerce and administrative operations.',
    artwork: 'pocket-mart',
    liveUrl: 'https://play.google.com/store/apps/details?id=org.pocketmart.twa',
    stack: [
      { name: 'React Native', iconKey: 'reactNative' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'AWS S3', iconKey: 'awsS3' },
      { name: 'GitHub', iconKey: 'github' },
    ],
    highlights: [
      'Developed and deployed the React Native mobile application covering product catalog, cart, order management, and checkout.',
      'Designed and maintained Node.js, Express.js, and MongoDB RESTful APIs with JWT authentication, authorization, and input validation.',
      'Built Angular admin dashboards for real-time management of products, orders, inventory, and user activity.',
      'Integrated AWS S3 for secure cloud storage and delivery of product images and media files.',
      'Delivered a full e-commerce lifecycle solution serving a large statewide user base for Kudumbashree Mission.',
    ],
  },
  {
    id: 'livestock-management',
    title: 'Livestock Management Platform',
    context: 'laptop-kldb.org',
    role: 'Software Engineer – Full Stack Developer',
    summary:
      'Cross-platform livestock management system unifying mobile field workflows, web access, and administrative oversight.',
    artwork: 'livestock',
    liveUrl: 'https://laptop-kldb.org',
    stack: [
      { name: 'React Native', iconKey: 'reactNative' },
      { name: 'React Native Web', iconKey: 'reactNative' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
    highlights: [
      'Built a cross-platform application using React Native and React Native Web deployed live at laptop-kldb.org.',
      'Implemented geolocation services, media upload pipelines, secure authentication, and multi-language (i18n) support.',
      'Created an Angular admin dashboard for centralized tracking and management across web and mobile clients.',
      'Delivered an integrated production system supporting multilingual, location-aware operations across devices.',
    ],
  },
  {
    id: 'near2me',
    title: 'Near2Me',
    context: 'Location-Based Local Marketplace',
    role: 'Software Engineer – Full Stack Developer',
    summary:
      'Geo-search local marketplace connecting home-based businesses, small farmers, and skilled workers with nearby customers.',
    artwork: 'near2me',
    liveUrl: 'https://play.google.com/store/apps/details?id=app.near2me.twa',
    stack: [
      { name: 'Angular', iconKey: 'angular' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'REST APIs', iconKey: 'rest' },
    ],
    highlights: [
      'Developed the marketplace client in Angular backed by Node.js, Express.js, and MongoDB RESTful APIs.',
      'Implemented geo-search and category-based listings for hyperlocal product and service discovery.',
      'Built real-time notifications and scheduled cron jobs for automated ad expiration.',
      'Enabled home-based businesses, small farmers, and skilled workers to connect directly with nearby customers.',
    ],
  },
  {
    id: 'nearby-estate',
    title: 'NearbyEstate',
    context: 'Real Estate Classifieds Platform',
    role: 'Software Engineer – Full Stack Developer',
    summary:
      'Location-filtered real estate listing application for buying, selling, renting, and leasing properties.',
    artwork: 'nearby-estate',
    liveUrl: 'https://play.google.com/store/apps/details?id=space.nearestate.twa',
    stack: [
      { name: 'React Native', iconKey: 'reactNative' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
    highlights: [
      'Created a cross-platform React Native real estate classifieds app supporting buying, selling, renting, and leasing workflows.',
      'Implemented location-filtered property search and structured MongoDB schemas via Node.js and Express.js APIs.',
      'Optimized UI components and API responses to improve responsiveness across mobile screens.',
      'Delivered direct buyer-seller property discovery in a unified location-based classifieds platform.',
    ],
  },
];
