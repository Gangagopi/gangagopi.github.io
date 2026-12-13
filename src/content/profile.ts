import portraitImg from '../assets/portrait.webp';
import type { ProfileContent } from './types';

/**
 * Core profile facts derived strictly from docs/resume.pdf.
 * Add portraitSrc (imported from src/assets/) or externalResumeUrl when ready.
 */
export const PROFILE: ProfileContent = {
  name: 'Ganga Gopi',
  initials: 'GG',
  roleLine: 'Full Stack Developer',
  headlineTitle: 'Full Stack Developer | React Native, React.js, Angular & Node.js',
  heroSummary:
    'B.Tech Computer Science graduate with 2+ years of MEAN/MERN and React Native experience building production web platforms, cross-platform mobile apps, RESTful APIs, and Angular admin dashboards. Currently in the UAE and available for immediate joining.',
  location: 'United Arab Emirates (UAE)',
  availability: 'Immediate Joiner · Full-Time & Freelance',
  nationality: 'Indian',
  visaStatus: 'Visit Visa',
  portraitSrc: portraitImg,
  portraitAlt: 'Portrait of Ganga Gopi',
  localResumePath: 'resume.pdf',
  aboutParagraphs: [
    'I am a Full Stack Developer specializing in MEAN, MERN, and React Native application development. Over two years at Amigosia Private Ltd, I built and shipped cross-platform mobile apps, Angular admin dashboards, and Node.js/Express.js RESTful APIs backed by MongoDB and AWS S3.',
    'My production work includes Pocket Mart, a government-backed e-commerce super app for Kudumbashree Mission (Government of Kerala) serving a statewide user base, as well as the Livestock Management Platform (laptop-kldb.org), the Near2Me local marketplace, and NearbyEstate real estate classifieds.',
    'Working across Agile/Scrum product teams with Jira and GitHub, I focus on clean modular components, JWT-secured APIs, geolocation features, real-time notifications, multi-language support, and thorough unit, integration, and manual testing—accelerated by AI-assisted engineering workflows.',
  ],
  keyFacts: [
    {
      label: 'Current Focus',
      value: 'Software Engineer – Full Stack (MEAN & React Native)',
    },
    {
      label: 'Location',
      value: 'UAE · Visit Visa · Immediate Joiner',
    },
    {
      label: 'Degree',
      value: 'B.Tech, Computer Science & Engineering (KTU)',
    },
    {
      label: 'Languages',
      value: 'English (Professional), Malayalam (Native), Tamil',
    },
  ],
  capabilities: [
    {
      id: 'mobile',
      title: 'Cross-Platform Mobile',
      artwork: 'mobile',
    },
    {
      id: 'fullstack',
      title: 'Web Apps & Admin Dashboards',
      artwork: 'fullstack',
    },
    {
      id: 'apis',
      title: 'RESTful APIs & Cloud Storage',
      artwork: 'apis',
    },
    {
      id: 'geolocation',
      title: 'Geolocation & Real-Time',
      artwork: 'geolocation',
    },
  ],
  contactHeadline: 'Available for full-time roles and freelance projects in the UAE.',
  contactSubcopy:
    'Currently based in the UAE on a visit visa and ready for immediate joining. Reach out directly by email, phone, WhatsApp, or LinkedIn.',
  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'gangagopi127@gmail.com',
      href: 'mailto:gangagopi127@gmail.com',
      isExternal: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp (UAE)',
      value: '+971 50 342 1587',
      href: 'https://wa.me/971503421587',
      isExternal: true,
    },
    {
      id: 'phone',
      label: 'Phone (UAE)',
      value: '+971 50 342 1587',
      href: 'tel:+971503421587',
      isExternal: false,
    },
    {
      id: 'phone-india',
      label: 'Phone (India)',
      value: '+91 8590358627',
      href: 'tel:+918590358627',
      isExternal: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/ganga-gopi-00492125b',
      href: 'https://www.linkedin.com/in/ganga-gopi-00492125b',
      isExternal: true,
    },
  ],
  sameAs: ['https://www.linkedin.com/in/ganga-gopi-00492125b'],
  seoTitle: 'Ganga Gopi — Full Stack Developer | React Native, React.js, Angular & Node.js | UAE',
  seoDescription:
    'Full Stack Developer in the UAE with 2+ years of MEAN/MERN and React Native experience delivering Pocket Mart, livestock management, marketplace, and real estate platforms.',
};
