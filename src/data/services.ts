import { Service } from '../types'

export const servicesData: Service[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    heading: 'Fast websites that bring in customers.',
    description:
      'We design and build modern, responsive, search-optimized websites that present your business clearly, load quickly and turn visitors into enquiries.',
    capabilities: [
      'Business and corporate websites',
      'Landing pages',
      'E-commerce storefronts and product catalogs',
      'Mobile-first responsive layouts',
      'SEO structure and Core Web Vitals',
      'Content management (CMS)',
    ],
    tech: ['react', 'next.js', 'laravel', 'tailwind css'],
    ctaText: 'Discuss a website',
    ctaHref: '#contact',
  },
  {
    id: 'application-development',
    number: '02',
    title: 'Application Development',
    heading: 'Web and mobile apps that scale with you.',
    description:
      'We build web applications, progressive web apps and cross-platform mobile apps with secure authentication and dependable API backends.',
    capabilities: [
      'Full-stack web applications and portals',
      'Cross-platform mobile apps (Android and iOS)',
      'Progressive Web Apps (PWAs)',
      'Customer portals and booking systems',
      'Real-time data sync',
      'REST and GraphQL API integrations',
    ],
    tech: ['react', 'react native', 'flutter', 'node.js', 'mongodb'],
    ctaText: 'Discuss an app',
    ctaHref: '#contact',
  },
  {
    id: 'custom-software-development',
    number: '03',
    title: 'Custom Software Development',
    heading: 'Software shaped around how your business works.',
    description:
      'When off-the-shelf software does not fit, we build tailored systems: management panels, billing and inventory tools, and workflow automation.',
    capabilities: [
      'Custom business operations software',
      'Admin and management panels',
      'Inventory, billing and accounting systems',
      'Role-based permissions and audit logs',
      'Workflow automation and data pipelines',
      'Legacy system upgrades and custom APIs',
    ],
    tech: ['node.js', 'laravel', 'postgresql', 'mysql', 'python'],
    ctaText: 'Discuss custom software',
    ctaHref: '#contact',
  },
]
