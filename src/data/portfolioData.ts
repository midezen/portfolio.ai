import type {
  CorePillar,
  EducationItem,
  ExperienceItem,
  ProfileConfig,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

const envEmail = import.meta.env.VITE_CONTACT_EMAIL as string | undefined;

export const PROFILE: ProfileConfig = {
  name: 'Ayomide Oluwadiya',
  firstName: 'Ayomide',
  monogram: 'AO',
  title: 'Software Engineer | Full-Stack Developer | AI Enthusiast',
  heroIntro:
    'I build scalable web applications, robust backend systems, and intelligent software experiences. I enjoy turning complex problems into practical, performant, and user-focused solutions.',
  githubUrl: 'https://github.com/midezen',
  contactEmail: envEmail && envEmail.trim().length > 0 ? envEmail : '',
  isPlaceholderEmail: !envEmail || envEmail.trim().length === 0,
  // Place a PDF in /public/Ayomide_Oluwadiya_CV.pdf and set '/Ayomide_Oluwadiya_CV.pdf' to download directly
  resumePdfPath: null,
  heroImageUrl: '/src/assets/images/hero_workspace_editorial_1797839558496.jpg',
  availability: {
    available: true,
    statusText: 'Available for new opportunities',
    detailText: 'Open to full-time engineering roles, contract builds, and AI product collaborations',
  },
};

export const ABOUT_CONTENT = {
  lead: 'I am passionate about pushing the limits of modern technology and using computing power and intelligent algorithms to develop innovative, efficient, and scalable solutions.',
  paragraphs: [
    'My experience spans frontend development, backend engineering, full-stack application development, API integrations, database design, application performance optimization, and AI-powered applications.',
    'Across full-time and contract engagements, I have built 50+ page applications from scratch, integrated over 40 APIs per platform, designed scalable REST architectures and database schemas, refactored existing codebases for long-term maintainability, and collaborated on AI-assisted application experiences.',
    'I value maintainable architecture, good engineering practices, problem-solving, collaboration, and continuous learning.',
  ],
  interests: [
    'Scalable frontend architecture & rendering optimization (SSR, SSG, code splitting)',
    'High-throughput REST APIs, database modeling & Redis caching strategies',
    'Practical AI & LLM-powered application workflows (Claude agents, natural-language operations)',
    'Secure payment flows, JWT/RBAC authentication, and production reliability',
  ],
  approach: [
    {
      title: 'Architecture First',
      detail:
        'Define clear boundaries between UI state, business logic, and data schemas so applications stay maintainable as scope grows.',
    },
    {
      title: 'Performance & Accessibility',
      detail:
        'Treat SSR, SSG, lazy loading, Core Web Vitals, and accessible responsive interfaces as core engineering responsibilities.',
    },
    {
      title: 'Pragmatic Security',
      detail:
        'Apply server-side validation, JWT authentication, role-based access control, rate limiting, and clean credential boundaries.',
    },
    {
      title: 'Cross-Functional Clarity',
      detail:
        'Write clean TypeScript contracts, author clear API documentation, and partner closely with designers, backend peers, and AI engineers.',
    },
  ],
};

// TODO: Replace with verified academic credentials
export const EDUCATION: EducationItem[] = [
  {
    degree: '[Degree / Program — e.g., B.Sc. / HND in Computer Science]',
    institution: '[Institution Name — Update in src/data/portfolioData.ts]',
    period: '[Start Year – Graduation Year]',
    notes: 'Placeholder entry: replace with your verified degree, institution, and graduation dates.',
    isPlaceholder: true,
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    index: '01',
    title: 'Frontend Engineering',
    summary:
      'Production-grade interfaces in React, Vue, Nuxt, Next.js, and TypeScript with SSR/SSG optimization and disciplined state management.',
    highlights: ['50+ page applications built from scratch', 'SSR, SSG & code splitting', '40–50% codebase refactoring'],
  },
  {
    index: '02',
    title: 'Backend Engineering',
    summary:
      'Scalable Node.js and Express infrastructures with optimized database schemas, Redis support, security protocols, and API docs.',
    highlights: ['40+ REST APIs engineered', 'JWT & role-based access control', 'MongoDB, MySQL & Redis'],
  },
  {
    index: '03',
    title: 'Full-Stack Development',
    summary:
      'End-to-end delivery connecting data models and backend APIs to crisp, responsive, user-focused web applications.',
    highlights: ['Sales & marketplace platforms', 'Stripe & automated payment flows', 'Clean TypeScript contracts'],
  },
  {
    index: '04',
    title: 'AI Integration',
    summary:
      'Connecting language models and Claude agents directly into real software workflows for natural-language operations.',
    highlights: ['Project Halo assistant integration', 'Claude agents & LLM apps', 'Server-side AI orchestration'],
  },
  {
    index: '05',
    title: 'Docker & CI/CD',
    summary:
      'Reliable delivery pipelines built with containerization, automated workflows, Git collaboration, and cloud hosting.',
    highlights: ['Docker container workflows', 'CI/CD automation', 'Vercel, Netlify & GitHub'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'culture-square',
    company: 'Culture Square',
    position: 'Frontend Software Engineer',
    duration: 'October 2025 – June 2026',
    employmentType: 'Contract',
    location: 'Pennsylvania, USA',
    domainTag: 'Version 3 Web Platform & Payments',
    technologies: ['Nuxt.js', 'Pinia', 'Tailwind CSS', 'TypeScript', 'Axios', 'Stripe'],
    achievements: [
      "Built the company's version 3 web application from scratch, delivering a large-scale application with over 50 pages.",
      'Integrated secure payment processing and automated payment flows.',
      'Implemented in-app notification systems.',
      'Optimized performance and SEO using SSR, SSG, code splitting, and lazy loading.',
      'Ensured responsive and accessible interfaces.',
    ],
  },
  {
    id: 'honour-world',
    company: 'Honour World Limited',
    position: 'Frontend Software Engineer',
    duration: 'August 2024 – April 2026',
    employmentType: 'Full-time',
    location: 'Ikeja, Lagos, Nigeria',
    domainTag: 'Web Application & Project Halo AI',
    technologies: ['React', 'Tailwind CSS', 'Redux', 'Axios'],
    achievements: [
      "Maintained and improved the company's web application.",
      'Collaborated with an AI engineer to build Project Halo, an AI assistant that enabled natural-language interactions for application operations and transactions.',
      'Improved UI/UX and application performance.',
      'Refactored approximately 40–50% of the existing codebase.',
      'Collaborated with designers and backend developers.',
    ],
  },
  {
    id: 'gia-store',
    company: 'Gia Store',
    position: 'Full-Stack Engineer',
    duration: 'July 2025 – October 2025',
    employmentType: 'Contract',
    location: 'Lagos, Nigeria',
    domainTag: 'Sales Management System',
    technologies: [
      'Vue 3',
      'Pinia',
      'Tailwind CSS',
      'TypeScript',
      'Axios',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
    ],
    achievements: [
      'Built a full-featured sales management system.',
      'Designed scalable REST APIs and MongoDB schemas.',
      'Developed responsive frontend interfaces.',
      'Implemented JWT authentication and role-based access control.',
      'Improved application-wide state management.',
    ],
  },
  {
    id: 'data-aggregator',
    company: 'Data Aggregator',
    position: 'Frontend Software Engineer',
    duration: 'November 2024 – April 2025',
    employmentType: 'Contract',
    domainTag: 'API-Intensive Web Platform',
    technologies: ['React', 'Tailwind CSS', 'Redux', 'Axios'],
    achievements: [
      'Integrated over 40 APIs.',
      "Improved the platform's UI/UX.",
      'Identified and resolved over 50 bugs through testing and debugging.',
      'Contributed to platform stability and performance.',
    ],
  },
  {
    id: 'syncra',
    company: 'Syncra',
    position: 'Backend Software Engineer',
    duration: 'October 2024 – March 2025',
    employmentType: 'Contract',
    domainTag: 'Backend Infrastructure & REST APIs',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'TypeScript', 'JWT'],
    achievements: [
      'Developed and maintained scalable backend infrastructure.',
      'Designed and optimized over 40 REST APIs and database schemas.',
      'Integrated third-party services, including a payment gateway.',
      'Implemented authentication and security protocols.',
      'Authored API documentation.',
    ],
  },
  {
    id: 'yabatech-task-tracker',
    company: 'Yabatech Staff Task Tracker',
    position: 'Backend Software Engineer',
    duration: 'March 2024 – May 2024',
    employmentType: 'Contract',
    location: 'Yaba, Lagos, Nigeria',
    domainTag: 'Task Assignment & Tracking API',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    achievements: [
      'Developed and optimized over 10 REST APIs.',
      'Designed MongoDB schemas.',
      'Implemented authentication and role-based access control.',
      'Built task assignment and tracking functionality.',
      'Implemented automated email notifications.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'gigdex',
    name: 'Gigdex',
    tagline: 'Dual-purpose student service & used-item marketplace',
    category: 'Full-Stack',
    shortDescription:
      'A student-focused marketplace combining a service marketplace with a platform for buying and selling used items.',
    overview:
      'Gigdex combines campus service discovery and peer-to-peer second-hand commerce into a single full-stack platform. Students can offer services, buy and sell used items, and coordinate buyer-seller interactions through a structured React, Express.js, Node.js, and MongoDB architecture.',
    technologies: ['React', 'Express.js', 'MongoDB', 'Node.js'],
    keyFeatures: [
      'Combined service marketplace and used-items buying and selling platform',
      'Buyer-seller interaction flows and listing management',
      'RESTful backend API built with Node.js and Express.js',
      'MongoDB persistence structured for marketplace listings and interactions',
    ],
    technicalChallenges: [
      'Modeling distinct listing types (on-demand services versus physical used goods) cleanly inside one unified marketplace experience.',
      'Designing predictable buyer-seller interaction workflows across frontend state and backend API endpoints.',
    ],
    contributions: [
      'Built the full-stack application across React, Node.js, Express.js, and MongoDB.',
      'Structured marketplace data schemas, API routes, and buyer-seller user flows.',
    ],
    editorialVisualUrl: '/src/assets/images/project_gigdex_visual_1797839558952.jpg',
    editorialVisualCaption: 'Conceptual artwork placeholder — replace screenshotUrl with a live Gigdex capture.',
    github: {
      label: 'GitHub Repository (Placeholder)',
      url: 'https://github.com/midezen',
      isPlaceholder: true,
      placeholderNote: 'Update github.url in src/data/portfolioData.ts with the dedicated Gigdex repository link when public.',
    },
    liveDemo: {
      label: 'Live Demo Unavailable',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'No public demo URL is listed yet. Add it in src/data/portfolioData.ts when ready.',
    },
    featured: true,
  },
  {
    slug: 'project-halo',
    name: 'Project Halo',
    tagline: 'AI-powered assistant for natural-language application operations',
    category: 'AI Integration',
    shortDescription:
      'An AI-powered application assistant developed at Honour World enabling natural-language interactions for application operations and transactions.',
    overview:
      'Developed during Ayomide’s time at Honour World Limited, Project Halo embeds a conversational AI assistant into the company’s web application so users can trigger application operations and transactions using natural language.',
    technologies: ['React', 'Tailwind CSS', 'Redux', 'Axios', 'AI Application Integration'],
    keyFeatures: [
      'Natural-language interaction interface inside the web application',
      'Guided application operations and transaction execution workflows',
      'Coordinated state synchronization between conversational responses and UI actions',
    ],
    technicalChallenges: [
      'Translating conversational AI outputs into dependable, user-confirmed application operations and transactions.',
      'Keeping Redux state and UI feedback crisp during asynchronous assistant interactions.',
    ],
    contributions: [
      'Collaborated directly with an AI engineer on the frontend and application integration layer.',
      'Built and connected the user-facing interaction flows for operations and transactions.',
    ],
    editorialVisualUrl: '/src/assets/images/project_halo_visual_1797839557955.jpg',
    editorialVisualCaption: 'Conceptual artwork placeholder — proprietary project at Honour World Limited.',
    github: {
      label: 'Private Company Repository',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'Proprietary codebase built during employment at Honour World Limited.',
    },
    liveDemo: {
      label: 'Live Demo Unavailable',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'Internal/proprietary platform link not publicly listed.',
    },
    featured: true,
  },
  {
    slug: 'gia-store-sales-management',
    name: 'Gia Store Sales Management System',
    tagline: 'Full-stack inventory, transaction tracking & RBAC administration',
    category: 'Full-Stack',
    shortDescription:
      'A full-stack sales management application covering inventory management, transaction tracking, sales performance, authentication, and role-based administration.',
    overview:
      'Delivered on contract for Gia Store in Lagos, this full-stack platform equips store teams to manage inventory, record transactions, monitor sales performance, and enforce role-based administrative permissions across a responsive Vue 3 frontend and Node.js/MongoDB backend.',
    technologies: [
      'Vue 3',
      'Pinia',
      'Tailwind CSS',
      'TypeScript',
      'Axios',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
    ],
    keyFeatures: [
      'Inventory management and transaction tracking workflows',
      'Sales performance overview across store operations',
      'JWT authentication and role-based access control (RBAC)',
      'Centralized application-wide state management with Pinia',
    ],
    technicalChallenges: [
      'Enforcing consistent role-based authorization across REST endpoints and client views.',
      'Keeping inventory records, transactions, and global frontend state cleanly synchronized.',
    ],
    contributions: [
      'Designed scalable REST APIs and MongoDB schemas.',
      'Built the responsive Vue 3 + TypeScript frontend and improved application-wide state management.',
      'Implemented JWT authentication and role-based access control.',
    ],
    editorialVisualUrl: '/src/assets/images/project_gia_visual_1797839559642.jpg',
    editorialVisualCaption: 'Conceptual artwork placeholder — replace screenshotUrl with a live Gia Store capture.',
    github: {
      label: 'Client Repository (Placeholder)',
      url: 'https://github.com/midezen',
      isPlaceholder: true,
      placeholderNote: 'Update with the specific repository URL if the client project becomes public.',
    },
    liveDemo: {
      label: 'Live Demo Unavailable',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'Client production URL is not publicly listed.',
    },
    featured: true,
  },
  {
    slug: 'syncra-backend-infrastructure',
    name: 'Syncra Backend Infrastructure',
    tagline: 'Scalable REST APIs, MongoDB schemas, Redis & payment gateway',
    category: 'Backend',
    shortDescription:
      'Scalable backend infrastructure showcasing over 40 optimized REST APIs, MongoDB schema design, Redis, authentication, and payment gateway integration.',
    overview:
      'Engineered on contract for Syncra, this backend architecture provides the foundational REST API layer, database schemas, Redis infrastructure, security protocols, and third-party payment gateway integration required to power production client applications.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'TypeScript', 'JWT'],
    keyFeatures: [
      'Over 40 designed and optimized REST API endpoints',
      'Optimized MongoDB schemas paired with Redis support',
      'Third-party integrations including a payment gateway',
      'Authentication, security protocols, and authored API documentation',
    ],
    technicalChallenges: [
      'Maintaining consistent API contracts and schema efficiency across more than 40 endpoints.',
      'Hardening authentication flows and third-party payment gateway integration points.',
    ],
    contributions: [
      'Developed and maintained the scalable Node.js, Express.js, and TypeScript backend.',
      'Designed and optimized 40+ REST APIs, MongoDB schemas, and Redis usage.',
      'Integrated payment gateway services, authentication protocols, and authored API documentation.',
    ],
    editorialVisualUrl: '/src/assets/images/project_syncra_visual_1797839560439.jpg',
    editorialVisualCaption: 'Conceptual artwork placeholder — private backend architecture built for Syncra.',
    github: {
      label: 'Client Repository (Placeholder)',
      url: 'https://github.com/midezen',
      isPlaceholder: true,
      placeholderNote: 'Private client backend — update if a public reference repository is published.',
    },
    liveDemo: {
      label: 'API Docs / Demo Unavailable',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'Private production backend service.',
    },
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Modern UI frameworks, type-safe state management, and styling architecture.',
    skills: [
      'React.js',
      'Vue.js',
      'Nuxt.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux',
      'Context API',
      'Pinia',
      'Tailwind CSS',
      'Material UI',
      'Styled Components',
      'SASS',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side API design, runtime engineering, and access control.',
    skills: [
      'Node.js',
      'Express.js',
      'REST API development',
      'JWT authentication',
      'Role-based access control',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Document, relational, real-time, and in-memory storage engines.',
    skills: ['MongoDB', 'MySQL', 'Firebase', 'Redis'],
  },
  {
    id: 'messaging',
    title: 'Messaging',
    description: 'Asynchronous service communication and background job queuing.',
    skills: ['RabbitMQ'],
  },
  {
    id: 'ai',
    title: 'AI',
    description: 'Integrating language models and agentic workflows into software products.',
    skills: [
      'AI application integration',
      'Claude agents',
      'LLM-powered application development',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Infrastructure',
    description: 'Containerization, automated pipelines, version control, and cloud deployments.',
    skills: ['Docker', 'CI/CD', 'Git and GitHub', 'Vercel', 'Netlify'],
  },
];

export const SUGGESTED_AI_QUESTIONS: string[] = [
  'What kind of applications has Ayomide built?',
  'Tell me about his backend engineering experience.',
  'What is his experience with AI?',
  'Has he worked with payment integrations?',
  'Which projects demonstrate his full-stack skills?',
];
