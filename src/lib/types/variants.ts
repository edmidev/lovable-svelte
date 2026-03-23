// ==========================================
// Section Variant Types
// ==========================================

// Hero variants
export type HeroVariant = 'centered' | 'split' | 'video';

// Services variants
export type ServicesVariant = 'grid-2' | 'grid-3' | 'grid-4' | 'list';

// About variants
export type AboutVariant = 'image-left' | 'image-right' | 'full-width';

// Stats variants
export type StatsVariant = 'horizontal' | 'cards' | 'icon-grid';

// Portfolio variants
export type PortfolioVariant = 'grid' | 'list';

// Process variants
export type ProcessVariant = 'horizontal' | 'vertical' | 'cards';

// Testimonials variants
export type TestimonialsVariant = 'carousel' | 'grid' | 'featured';

// Team variants
export type TeamVariant = 'grid' | 'carousel' | 'featured';

// Pricing variants
export type PricingVariant = 'cards' | 'table' | 'toggle';

// FAQ variants
export type FAQVariant = 'accordion' | 'tabs' | 'two-column';

// CTA Banner variants
export type CTABannerVariant = 'centered' | 'split' | 'gradient';

// Blog variants
export type BlogVariant = 'grid' | 'list' | 'featured';

// Contact variants
export type ContactVariant = 'form-info' | 'form-map' | 'centered';

// Footer variants
export type FooterVariant = 'simple' | 'extended' | 'minimal';

// Logo Banner variants
export type LogoBannerVariant = 'simple' | 'animated' | 'compact';

// ==========================================
// Section Configuration Types
// ==========================================

/**
 * Configuration for a single section
 * @template T - The variant type for this section
 */
export interface SectionConfig<T = string> {
  /** Whether this section is enabled */
  enabled: boolean;
  /** The variant to use for this section */
  variant: T;
  /** Order position in the page (1-indexed) */
  order: number;
}

// ==========================================
// Page Configuration Type
// ==========================================

/**
 * Complete page configuration with all sections
 */
export interface PageConfig {
  sections: {
    hero: SectionConfig<HeroVariant>;
    logoBanner: SectionConfig<LogoBannerVariant>;
    services: SectionConfig<ServicesVariant>;
    about: SectionConfig<AboutVariant>;
    stats: SectionConfig<StatsVariant>;
    portfolio: SectionConfig<PortfolioVariant>;
    process: SectionConfig<ProcessVariant>;
    testimonials: SectionConfig<TestimonialsVariant>;
    team: SectionConfig<TeamVariant>;
    pricing: SectionConfig<PricingVariant>;
    faq: SectionConfig<FAQVariant>;
    ctaBanner: SectionConfig<CTABannerVariant>;
    blog: SectionConfig<BlogVariant>;
    contact: SectionConfig<ContactVariant>;
    footer: SectionConfig<FooterVariant>;
  };
}