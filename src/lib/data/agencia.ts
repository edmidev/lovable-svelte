import type { AgenciaData } from '$lib/types';

export const agencia: AgenciaData = {
  meta: {
    title: 'Francis Agency | Desarrollo Web & Apps en Argentina',
    description: 'Somos una agencia de desarrollo web y mobile en Buenos Aires. Transformamos ideas en experiencias digitales extraordinarias.',
    ogImage: '/og-image.jpg'
  },

  header: {
    logo: {
      src: '/logo.svg',
      alt: 'Francis Agency'
    },
    navItems: [
      { label: 'Servicios', href: '#servicios' },
      { label: 'Proyectos', href: '#proyectos' },
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Equipo', href: '#equipo' },
      { label: 'Precios', href: '#precios' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contacto', href: '#contacto' }
    ],
    ctaButton: {
      label: 'Cotizar proyecto',
      href: '#contacto',
      variant: 'primary'
    }
  },

  hero: {
    headline: 'Transformamos ideas en experiencias digitales extraordinarias',
    subheadline: 'Somos una agencia de desarrollo web y mobile en Buenos Aires. Creamos productos digitales que generan impacto real en tu negocio.',
    badge: '+8 años de experiencia',
    primaryCta: {
      label: 'Ver proyectos',
      href: '#proyectos',
      variant: 'primary'
    },
    secondaryCta: {
      label: 'Hablar con un experto',
      href: '#contacto',
      variant: 'outline'
    }
  },

  brands: {
    title: 'Han confiado en nosotros',
    grayscale: true,
    brands: [
      { name: 'Mercado Libre', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/MercadoLibre_logo.svg/200px-MercadoLibre_logo.svg.png' },
      { name: 'Globant', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Globant_logo.svg/200px-Globant_logo.svg.png' },
      { name: 'Despegar', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Despegar_logo.svg/200px-Despegar_logo.svg.png' },
      { name: 'Tiendamia', logo: 'https://www.tiendamia.com/static/version/1699477206/frontend/Cornerstone/tiendamia/es_AR/images/logo.svg' },
      { name: 'Auth0', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Auth0_official_logo.svg/200px-Auth0_official_logo.svg.png' }
    ]
  },

  services: {
    title: 'Nuestros Servicios',
    subtitle: 'Ofrecemos soluciones completas para llevar tu negocio al siguiente nivel digital',
    services: [
      {
        icon: 'code-2',
        title: 'Desarrollo Web',
        description: 'Sitios web, aplicaciones web y plataformas e-commerce con las últimas tecnologías del mercado.'
      },
      {
        icon: 'smartphone',
        title: 'Apps Mobile',
        description: 'Aplicaciones nativas iOS y Android, además de soluciones cross-platform con React Native.'
      },
      {
        icon: 'palette',
        title: 'UX/UI Design',
        description: 'Diseño de interfaces centrado en el usuario. Investigamos, diseñamos y validamos con usuarios reales.'
      },
      {
        icon: 'cpu',
        title: 'Tech Consulting',
        description: 'Asesoramiento estratégico para tu transformación digital. Arquitectura, stack tecnológico y procesos.'
      }
    ]
  },

  about: {
    title: 'Sobre Nosotros',
    imagePosition: 'right',
    content: `Somos un equipo apasionado de desarrolladores, diseñadores y estrategas digitales con sede en Buenos Aires, Argentina. 

Fundada en 2016, Francis Agency nació con la misión de democratizar el acceso a productos digitales de alta calidad. Creemos firmemente que la tecnología debe ser un motor de inclusión y oportunidades.

Nuestro enfoque combina metodologías ágiles con una profunda comprensión del negocio de cada cliente. No solo entregamos código — entregamos soluciones que generan resultados medibles.

Trabajamos con startups, PyMEs y empresas consolidadas en toda Latinoamérica, siempre con el compromiso de superar expectativas.`
  },

  stats: {
    stats: [
      { value: 150, suffix: '+', label: 'Proyectos completados' },
      { value: 8, suffix: '', label: 'Años de experiencia' },
      { value: 85, suffix: '+', label: 'Clientes satisfechos' },
      { value: 98, suffix: '%', label: 'Tasa de satisfacción' }
    ]
  },

  portfolio: {
    title: 'Nuestros Proyectos',
    subtitle: 'Casos de éxito que hablan por nosotros',
    categories: ['Todos', 'Web', 'Mobile', 'UI/UX', 'E-commerce'],
    projects: [
      {
        id: 1,
        title: 'Tienda de moda online',
        category: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
        tags: ['Shopify', 'Liquid', 'API'],
        description: 'E-commerce de moda con más de 10,000 productos y checkout optimizado'
      },
      {
        id: 2,
        title: 'App de delivery',
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=600&h=400&fit=crop',
        tags: ['React Native', 'Firebase', 'Maps API'],
        description: 'Aplicación de delivery con tracking en tiempo real y geolocalización'
      },
      {
        id: 3,
        title: 'SaaS de finanzas personales',
        category: 'Web',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
        tags: ['Next.js', 'PostgreSQL', 'Stripe'],
        description: 'Plataforma de gestión financiera con dashboard interactivo'
      },
      {
        id: 4,
        title: 'Rediseño de portal inmobiliario',
        category: 'UI/UX',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
        tags: ['Figma', 'Research', 'Prototyping'],
        description: 'Rediseño completo con focus en conversión y experiencia de usuario'
      },
      {
        id: 5,
        title: 'Plataforma de e-learning',
        category: 'Web',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
        tags: ['SvelteKit', 'Video API', 'LMS'],
        description: 'Plataforma de cursos online con video streaming y certificates'
      },
      {
        id: 6,
        title: 'App de reservas médicas',
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
        tags: ['Flutter', 'Node.js', 'Notifications'],
        description: 'App para gestión de turnos médicos con recordatorios automáticos'
      }
    ]
  },

  process: {
    title: 'Nuestro Proceso',
    subtitle: 'Metodología probada para entregar proyectos exitosos',
    steps: [
      {
        number: 1,
        title: 'Discovery',
        description: 'Investigamos tu negocio, usuarios y competencia. Definimos objetivos, KPIs y alcance del proyecto.',
        icon: 'search'
      },
      {
        number: 2,
        title: 'Design',
        description: 'Creamos wireframes, prototipos y diseño de alta fidelidad. Validamos con usuarios reales.',
        icon: 'pen-tool'
      },
      {
        number: 3,
        title: 'Development',
        description: 'Desarrollamos con metodologías ágiles. Entregas incrementales y comunicación constante.',
        icon: 'code'
      },
      {
        number: 4,
        title: 'Launch',
        description: 'Desplegamos, monitoreamos y optimizamos. Te capacitamos para que puedas gestionar tu producto.',
        icon: 'rocket'
      }
    ]
  },

  testimonials: {
    title: '¿Qué dicen nuestros clientes?',
    testimonials: [
      {
        id: 1,
        quote: 'Francis Agency transformó completamente nuestra presencia digital. Las ventas online aumentaron un 200% en los primeros 6 meses.',
        author: 'María González',
        role: 'CEO',
        company: 'Tienda Moda Buenos Aires',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      {
        id: 2,
        quote: 'El equipo demostró un nivel técnico excepcional y una capacidad de adaptación que superó nuestras expectativas. Totalmente recomendables.',
        author: 'Carlos Ruiz',
        role: 'CTO',
        company: 'Fintech Argentina',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      },
      {
        id: 3,
        quote: 'Professionalismo y calidad de entrega. Nuestros pacientes aman el nuevo sistema de citas. La integración fue impecable.',
        author: 'Dra. Ana Martínez',
        role: 'Directora',
        company: 'Centro Médico Vital',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
      }
    ]
  },

  team: {
    title: 'Nuestro Equipo',
    subtitle: 'Las personas detrás de cada proyecto',
    members: [
      {
        id: 1,
        name: 'Francisco García',
        role: 'CEO & Founder',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
        socials: {
          linkedin: 'https://linkedin.com/in/franciscogarcia',
          twitter: 'https://twitter.com/franciscogarcia'
        }
      },
      {
        id: 2,
        name: 'Camila Torres',
        role: 'Head of Design',
        avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop',
        socials: {
          linkedin: 'https://linkedin.com/in/camilatorres',
          dribbble: 'https://dribbble.com/camilatorres'
        }
      },
      {
        id: 3,
        name: 'Lucas Fernández',
        role: 'Lead Developer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
        socials: {
          linkedin: 'https://linkedin.com/in/lucasfernandez',
          github: 'https://github.com/lucasfernandez'
        }
      },
      {
        id: 4,
        name: 'Valentina Kim',
        role: 'Project Manager',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
        socials: {
          linkedin: 'https://linkedin.com/in/valentinakim'
        }
      }
    ]
  },

  pricing: {
    title: 'Planes y Precios',
    subtitle: 'Soluciones para cada necesidad y presupuesto',
    plans: [
      {
        name: 'Básico',
        price: 'Desde $1,500 USD',
        description: 'Ideal para landing pages y sitios informativos',
        features: [
          '1-5 páginas',
          'Diseño responsive',
          'SEO básico',
          'Formulario de contacto',
          '1 mes de soporte'
        ],
        cta: {
          label: 'Elegir Plan',
          href: '#contacto',
          variant: 'outline'
        }
      },
      {
        name: 'Profesional',
        price: 'Desde $5,000 USD',
        description: 'Para negocios en crecimiento que necesitan más',
        features: [
          '5-15 páginas',
          'CMS personalizado',
          'SEO avanzado',
          'Integraciones API',
          'Analytics avanzado',
          '3 meses de soporte'
        ],
        isPopular: true,
        cta: {
          label: 'Elegir Plan',
          href: '#contacto',
          variant: 'primary'
        }
      },
      {
        name: 'Enterprise',
        price: 'Desde $15,000 USD',
        description: 'Soluciones custom para proyectos complejos',
        features: [
          'Páginas ilimitadas',
          'Arquitectura custom',
          'Integraciones enterprise',
          'Multi-idioma',
          'Dedicated support',
          'SLA garantizado'
        ],
        cta: {
          label: 'Contactar',
          href: '#contacto',
          variant: 'outline'
        }
      }
    ]
  },

  faq: {
    title: 'Preguntas Frecuentes',
    faqs: [
      {
        id: 1,
        question: '¿Cuánto tiempo tarda un proyecto web?',
        answer: 'El tiempo varía según la complejidad. Una landing page puede estar lista en 2-4 semanas, mientras que un proyecto más complejo como un e-commerce puede tomar 3-6 meses. Siempre definimos timeline realista en la fase de Discovery.'
      },
      {
        id: 2,
        question: '¿Trabajan con clientes remote?',
        answer: '¡Absolutamente! Trabajamos con clientes en toda Latinoamérica y Europa. Utilizamos herramientas de comunicación async y sincronizamos con meetings semanales para mantener transparencia.'
      },
      {
        id: 3,
        question: '¿Qué tecnologías usan?',
        answer: 'Trabajamos principalmente con SvelteKit, Next.js, React Native, y Flutter. Pero siempre seleccionamos la tecnología correcta para cada proyecto, considerando factores como escalabilidad, performance y presupuesto.'
      },
      {
        id: 4,
        question: '¿Ofrecen mantenimiento post-lanzamiento?',
        answer: 'Sí, todos nuestros planes incluyen soporte post-lanzamiento. También ofrecemos contratos de mantenimiento mensual que incluyen actualizaciones de seguridad, backups y mejoras continuas.'
      },
      {
        id: 5,
        question: '¿Pueden trabajar con nuestro diseño existente?',
        answer: 'Por supuesto. Si ya tienes un diseño o branding definido, podemos adaptarnos. También podemos ayudarte a optimizar y mejorar diseños existentes.'
      },
      {
        id: 6,
        question: '¿Cómo funciona el proceso de pago?',
        answer: 'Generalmente estructuramos el pago en fases: 30% upfront para iniciar, 30% en mockups aprobados, y 40% al lanzamiento. Para proyectos grandes, podemos ajustar el esquema.'
      }
    ]
  },

  cta: {
    title: '¿Listo para impulsar tu negocio?',
    description: 'Agenda una llamada de 30 minutos sin compromiso. Analizamos tu caso y te propuesta una solución personalizada.',
    primaryCta: {
      label: 'Agendar llamada gratuita',
      href: '#contacto',
      variant: 'primary'
    }
  },

  blog: {
    title: 'Últimos Artículos',
    subtitle: 'Insights y tendencias del mundo digital',
    posts: [
      {
        id: 1,
        title: 'Cómo elegir la tecnología correcta para tu startup',
        excerpt: 'Una guía práctica para founders que quieren tomar decisiones técnicas informadas sin ser desarrolladores.',
        date: '15 Mar 2024',
        category: 'Tech',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop'
      },
      {
        id: 2,
        title: 'UI/UX Trends 2024: Lo que viene',
        excerpt: 'Análisis de las tendencias de diseño que dominarán este año. Desde micro-interacciones hasta diseño conversacional.',
        date: '10 Mar 2024',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop'
      },
      {
        id: 3,
        title: 'Por qué tu e-commerce necesita una app mobile',
        excerpt: 'Datos y casos de estudio que demuestran el ROI de tener presencia mobile más allá del sitio web responsive.',
        date: '5 Mar 2024',
        category: 'Business',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop'
      }
    ]
  },

  contact: {
    title: 'Hablemos de tu proyecto',
    info: {
      email: 'hola@francisagency.com',
      phone: '+54 11 5555-1234',
      address: 'Av. Corrientes 1234, Piso 5',
      city: 'Buenos Aires, Argentina'
    },
    services: [
      'Desarrollo Web',
      'Apps Mobile',
      'UX/UI Design',
      'Tech Consulting',
      'Otro'
    ]
  },

  footer: {
    logo: {
      src: '/logo.svg',
      alt: 'Francis Agency'
    },
    columns: [
      {
        title: 'Servicios',
        links: [
          { label: 'Desarrollo Web', href: '#servicios' },
          { label: 'Apps Mobile', href: '#servicios' },
          { label: 'UX/UI Design', href: '#servicios' },
          { label: 'Tech Consulting', href: '#servicios' }
        ]
      },
      {
        title: 'Empresa',
        links: [
          { label: 'Sobre Nosotros', href: '#nosotros' },
          { label: 'Equipo', href: '#equipo' },
          { label: 'Blog', href: '#blog' },
          { label: 'Carreras', href: '#' }
        ]
      },
      {
        title: 'Recursos',
        links: [
          { label: 'Casos de Estudio', href: '#proyectos' },
          { label: 'Preguntas Frecuentes', href: '#faq' },
          { label: 'Términos y Condiciones', href: '#' },
          { label: 'Política de Privacidad', href: '#' }
        ]
      }
    ],
    socials: [
      { name: 'LinkedIn', url: 'https://linkedin.com/company/francisagency', icon: 'linkedin' },
      { name: 'Twitter', url: 'https://twitter.com/francisagency', icon: 'twitter' },
      { name: 'Instagram', url: 'https://instagram.com/francisagency', icon: 'instagram' },
      { name: 'GitHub', url: 'https://github.com/francisagency', icon: 'github' }
    ],
    copyright: `© ${new Date().getFullYear()} Francis Agency. Todos los derechos reservados.`,
    newsletterText: 'Suscríbete a nuestro newsletter para recibir insights y novedades.'
  }
};