import type { AgenciaData } from '$lib/types';

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonical?: string;
}

export function generateLocalBusinessJSONLD() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://francisagency.com/#organization',
    'name': 'Francis Agency',
    'description': 'Agencia de desarrollo web y mobile en Buenos Aires, Argentina. Transformamos ideas en experiencias digitales extraordinarias.',
    'url': 'https://francisagency.com',
    'telephone': '+54-11-5555-1234',
    'email': 'hola@francisagency.com',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Av. Corrientes 1234, Piso 5',
      'addressLocality': 'Buenos Aires',
      'addressRegion': 'CABA',
      'postalCode': 'C1043',
      'addressCountry': 'AR'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': -34.6037,
      'longitude': -58.3816
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '09:00',
        'closes': '18:00'
      }
    ],
    'sameAs': [
      'https://linkedin.com/company/francisagency',
      'https://twitter.com/francisagency',
      'https://instagram.com/francisagency',
      'https://github.com/francisagency'
    ],
    'priceRange': '$$',
    'image': 'https://francisagency.com/og-image.jpg',
    'areaServed': {
      '@type': 'Country',
      'name': 'Argentina'
    },
    'serviceType': ['Web Development', 'Mobile App Development', 'UX/UI Design', 'Tech Consulting']
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://francisagency.com/#organization',
    'name': 'Francis Agency',
    'url': 'https://francisagency.com',
    'logo': 'https://francisagency.com/logo.svg',
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+54-11-5555-1234',
      'contactType': 'customer service',
      'availableLanguage': ['Spanish', 'English']
    }
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://francisagency.com/#website',
    'url': 'https://francisagency.com',
    'name': 'Francis Agency | Desarrollo Web & Apps',
    'description': 'Agencia de desarrollo web y mobile en Buenos Aires. Transformamos ideas en experiencias digitales extraordinarias.',
    'publisher': {
      '@id': 'https://francisagency.com/#organization'
    },
    'inLanguage': 'es-AR',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': 'https://francisagency.com/buscar?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': item.url
    }))
  };
}

export function generateAllSchemas() {
  return [
    generateLocalBusinessJSONLD(),
    generateOrganizationSchema(),
    generateWebSiteSchema()
  ];
}

export function generateMetaTags(data: AgenciaData['meta'], customTitle?: string) {
  const title = customTitle || data.title;
  return {
    title,
    description: data.description,
    ogTitle: title,
    ogDescription: data.description,
    ogImage: data.ogImage,
    ogType: 'website',
    ogUrl: 'https://francisagency.com',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: data.description,
    twitterImage: data.ogImage,
    twitterSite: '@francisagency',
    twitterCreator: '@francisagency'
  };
}