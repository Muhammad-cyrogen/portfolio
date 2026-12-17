export type SupportedLang = 'uz' | 'ru' | 'en';

export const SUPPORTED_LANGS: SupportedLang[] = ['uz', 'ru', 'en'];

export function normalizeLang(raw?: string): SupportedLang {
  if (raw === 'ru' || raw === 'en' || raw === 'uz') return raw;
  return 'uz';
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: string;
}

export interface SectionItem {
  key: string;
  isVisible: boolean;
  order: number;
  navLabel: string;
  eyebrow: string;
  heading: string;
  subheading: string;
}

export interface HeroStatItem {
  value: string;
  label: string;
}

export interface HeroCodeCard {
  filename: string;
  name: string;
  role: string;
  stack: string[];
  focus: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  caseStudy?: string;
  coverImage: string | null;
  gallery: string[];
  techStack: string[];
  category: string;
  liveUrl: string | null;
  githubUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  viewsCount: number;
  order: number;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  location: string;
  order: number;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  level: number | null;
  showInMarquee: boolean;
  order: number;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  avatarUrl: string | null;
  content: string;
  rating: number;
  order: number;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  coverImage: string | null;
  tags: string[];
  readingTime: number;
  isPublished: boolean;
  viewsCount: number;
  publishedAt: string | null;
  createdAt: string;
}

export interface CvSummary {
  lang: string;
  fileName: string;
  updatedAt: string;
}

export interface BootstrapData {
  lang: SupportedLang;
  settings: {
    siteName: string;
    logoUrl: string | null;
    faviconUrl: string | null;
    ogImageUrl: string | null;
    seoTitle: string;
    seoDescription: string;
    footerText: string;
    socialLinks: SocialLinkItem[];
    uiLabels: Record<string, string>;
  } | null;
  theme: {
    activePreset: string;
    lightTokens: Record<string, string>;
    darkTokens: Record<string, string>;
  } | null;
  sections: SectionItem[];
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    codeCard: HeroCodeCard;
    stats: HeroStatItem[];
    ctaPrimary: string;
    ctaSecondary: string;
  } | null;
  about: {
    title: string;
    bio: string;
    avatarUrl: string | null;
    highlights: string[];
  } | null;
  projects: ProjectItem[];
  services: ServiceItem[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  testimonials: TestimonialItem[];
  latestPosts: BlogPostItem[];
  cvs: CvSummary[];
}
