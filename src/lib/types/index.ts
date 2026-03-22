// ==========================================
// Core Types
// ==========================================

// Navbar types
export interface NavItem {
  label: string;
  href: string;
}

export interface Logo {
  src: string;
  alt: string;
}

export interface ButtonProps {
  label: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export interface HeaderProps {
  logo: Logo;
  navItems: NavItem[];
  ctaButton: ButtonProps & { href: string };
}

// ==========================================
// Section Types
// ==========================================

// Hero types
export interface HeroProps {
  headline: string;
  subheadline: string;
  primaryCta: ButtonProps;
  secondaryCta?: ButtonProps;
  badge?: string;
}

// Brand types
export interface Brand {
  name: string;
  logo: string; // URL to logo
}

export interface LogoBannerProps {
  title?: string;
  brands: Brand[];
  grayscale?: boolean;
}

// Service types
export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface ServicesProps {
  title: string;
  subtitle?: string;
  services: Service[];
}

// About types
export interface AboutProps {
  title: string;
  content: string;
  image?: string;
  imagePosition?: 'left' | 'right';
}

// Stats types
export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface StatsProps {
  stats: Stat[];
}

// Portfolio types
export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  tags: string[];
  description?: string;
}

export interface PortfolioProps {
  title: string;
  subtitle?: string;
  projects: Project[];
  categories?: string[];
}

// Process types
export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessProps {
  title: string;
  subtitle?: string;
  steps: ProcessStep[];
}

// Testimonial types
export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
}

export interface TestimonialsProps {
  title: string;
  testimonials: Testimonial[];
}

// Team types
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
  socials?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    dribbble?: string;
  };
}

export interface TeamProps {
  title: string;
  subtitle?: string;
  members: TeamMember[];
}

// Pricing types
export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  cta: ButtonProps;
}

export interface PricingProps {
  title: string;
  subtitle?: string;
  plans: PricingPlan[];
}

// FAQ types
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface FAQProps {
  title: string;
  faqs: FAQ[];
}

// Blog types
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

export interface BlogProps {
  title: string;
  subtitle?: string;
  posts: BlogPost[];
}

// Contact types
export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  city: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
}

export interface ContactProps {
  title: string;
  info: ContactInfo;
  services?: string[];
}

// CTA types
export interface CTABannerProps {
  title: string;
  description?: string;
  primaryCta: ButtonProps;
}

// ==========================================
// Footer Types
// ==========================================

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface FooterProps {
  logo: Logo;
  columns: FooterColumn[];
  socials: SocialLink[];
  copyright: string;
  newsletterText?: string;
}

// ==========================================
// Complete Page Data
// ==========================================

export interface AgenciaData {
  meta: {
    title: string;
    description: string;
    ogImage: string;
  };
  header: HeaderProps;
  hero: HeroProps;
  brands: LogoBannerProps;
  services: ServicesProps;
  about: AboutProps;
  stats: StatsProps;
  portfolio: PortfolioProps;
  process: ProcessProps;
  testimonials: TestimonialsProps;
  team: TeamProps;
  pricing: PricingProps;
  faq: FAQProps;
  cta: CTABannerProps;
  blog: BlogProps;
  contact: ContactProps;
  footer: FooterProps;
}