export interface ProfileConfig {
  name: string;
  firstName: string;
  monogram: string;
  title: string;
  heroIntro: string;
  githubUrl: string;
  contactEmail: string;
  isPlaceholderEmail: boolean;
  /** Optional static PDF path placed in /public; if null, opens printable /resume CV */
  resumePdfPath: string | null;
  heroImageUrl: string;
  availability: {
    available: boolean;
    statusText: string;
    detailText: string;
  };
}

export interface CorePillar {
  index: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  employmentType: 'Full-time' | 'Contract';
  location?: string;
  technologies: string[];
  achievements: string[];
  domainTag: string;
}

export type ProjectCategory = 'Full-Stack' | 'AI Integration' | 'Backend';

export interface ProjectLink {
  label: string;
  url: string | null;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  shortDescription: string;
  overview: string;
  technologies: string[];
  keyFeatures: string[];
  technicalChallenges: string[];
  contributions: string[];
  /** Replace with live UI screenshot when ready */
  screenshotUrl?: string;
  /** Cohesive editorial visual used as default placeholder */
  editorialVisualUrl: string;
  editorialVisualCaption: string;
  github: ProjectLink;
  liveDemo: ProjectLink;
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  notes: string;
  isPlaceholder: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}
