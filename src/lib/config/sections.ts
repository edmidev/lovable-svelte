import type { PageConfig, LogoBannerVariant } from '$lib/types/variants';

/**
 * Default page configuration for the agency template
 * All sections enabled with standard variants and default order
 */
export const defaultPageConfig: PageConfig = {
  sections: {
    hero: { enabled: true, variant: 'centered', order: 1 },
    logoBanner: { enabled: true, variant: 'simple', order: 2 },
    services: { enabled: true, variant: 'grid-4', order: 3 },
    about: { enabled: true, variant: 'image-right', order: 4 },
    stats: { enabled: true, variant: 'cards', order: 5 },
    portfolio: { enabled: true, variant: 'grid', order: 6 },
    process: { enabled: true, variant: 'horizontal', order: 7 },
    testimonials: { enabled: true, variant: 'grid', order: 8 },
    team: { enabled: true, variant: 'grid', order: 9 },
    pricing: { enabled: true, variant: 'cards', order: 10 },
    faq: { enabled: true, variant: 'accordion', order: 11 },
    ctaBanner: { enabled: true, variant: 'centered', order: 12 },
    blog: { enabled: true, variant: 'grid', order: 13 },
    contact: { enabled: true, variant: 'form-info', order: 14 },
    footer: { enabled: true, variant: 'simple', order: 15 }
  }
};