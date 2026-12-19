import { servicesList } from '@/data/servicesData';

/**
 * Per-service hero presentation copy condensed directly from src/data/servicesData.js
 * and src/data/erpnextServiceData.js. Zero location names allowed in hero copy.
 * // TODO(owner): Confirm condensed slide headlines, sublines, and bullets match brand voice.
 */
const SLIDE_COPY_BY_SLUG = {
  'custom-software-development': {
    shortLabel: 'Custom Software',
    headlineBefore: 'Custom software built around your',
    headlineHighlight: 'exact workflows.',
    subline:
      'Replace fragmented spreadsheets and rigid off-the-shelf tools with systems designed for how your team works.',
    bullets: [
      '100% source code and IP ownership',
      'Direct integration with accounting and legacy systems',
      'Weekly Friday live demo previews',
    ],
    visualType: 'custom-software',
  },
  'web-applications': {
    shortLabel: 'Web Apps',
    headlineBefore: 'Fast web portals built to',
    headlineHighlight: 'serve customers 24/7.',
    subline:
      'Interactive online portals, booking systems, and dashboards designed for speed on both mobile and desktop.',
    bullets: [
      'Clean mobile and desktop responsiveness',
      'Search-friendly structure from day one',
      'Connected directly to internal tools',
    ],
    visualType: 'web-apps',
  },
  'mobile-app-development': {
    shortLabel: 'Mobile Apps',
    headlineBefore: 'Mobile apps built for field teams',
    headlineHighlight: 'and customers.',
    subline:
      'Easy-to-use iOS and Android apps that keep working in low-connectivity environments and sync with your ERP.',
    bullets: [
      'Offline-ready forms with automatic sync',
      'App Store and Google Play release support',
      'Push alerts and role-based access',
    ],
    visualType: 'mobile-apps',
  },
  'product-engineering': {
    shortLabel: 'Product Engineering',
    headlineBefore: 'Turn your software idea into a',
    headlineHighlight: 'launched product.',
    subline:
      'Plan, design, build, and ship customer-ready online software with clear milestones and maintainable code.',
    bullets: [
      'Clickable screen previews before coding',
      'Focused first release with clean architecture',
      'Automated testing, logging, and handover',
    ],
    visualType: 'product-engineering',
  },
  'cloud-solutions': {
    shortLabel: 'Cloud Solutions',
    headlineBefore: 'Reliable cloud hosting with lower',
    headlineHighlight: 'monthly server bills.',
    subline:
      'Move off fragile single-server setups onto organized AWS or Google Cloud environments inside your own account.',
    bullets: [
      'Deployed in your own cloud account',
      'Automated daily backups and snapshots',
      'Monitoring alerts and cost cleanup',
    ],
    visualType: 'cloud',
  },
  'api-integration-automation': {
    shortLabel: 'API & Tally Sync',
    headlineBefore: 'Connect ERP, accounting and apps',
    headlineHighlight: 'with zero re-typing.',
    subline:
      'Automate data flow across Tally, billing portals, CRM pipelines, and warehouses with reliable two-way sync.',
    bullets: [
      'Automatic two-way accounting and order sync',
      'Webhook pipelines with clear error alerts',
      'Eliminates manual evening double entry',
    ],
    visualType: 'api-automation',
  },
  'erpnext-implementation': {
    shortLabel: 'ERPNext',
    headlineBefore: 'Unified sales, stock and billing',
    headlineHighlight: 'without seat fees.',
    subline:
      'Run sales, purchasing, inventory, HR, and GST billing in one clean ERPNext workspace hosted on your own cloud.',
    bullets: [
      'Open-source ERP with zero per-seat rent',
      'Custom workflows, print formats, and approvals',
      'Tally sync, data migration, and staff guides',
    ],
    visualType: 'erpnext',
  },
};

export const HERO_OVERVIEW_SLIDE = {
  id: 'overview',
  slug: null,
  icon: 'auto_awesome',
  eyebrow: 'Overview',
  shortLabel: 'Overview',
  // TODO(owner): Confirm overview headline and subline wording.
  headlineBefore: 'Software built around how',
  headlineHighlight: 'your business works.',
  subline:
    'Custom software, ERPNext, Tally sync, web and mobile apps, cloud setup, and API automation—under one engineering roof.',
  bullets: [
    'You own the source code',
    'Weekly Friday demos',
    'Deployed in your own cloud account',
  ],
  primaryCta: { label: 'See all services', href: '#solutions' },
  secondaryCta: { label: 'Book Free Architecture Audit', href: '/contact' },
  visualType: 'overview',
};

export const HERO_SLIDES = [
  HERO_OVERVIEW_SLIDE,
  ...servicesList.map((service) => {
    const copy = SLIDE_COPY_BY_SLUG[service.slug] || {};
    return {
      id: service.slug,
      slug: service.slug,
      icon: service.icon,
      eyebrow: service.name,
      shortLabel: copy.shortLabel || service.name,
      shortDesc: service.shortDesc,
      headlineBefore: copy.headlineBefore || service.name,
      headlineHighlight: copy.headlineHighlight || 'built for your team.',
      subline: copy.subline || service.shortDesc,
      bullets: copy.bullets || [
        '100% source code owned',
        'Weekly Friday demos',
        'Deployed in your own cloud account',
      ],
      primaryCta: {
        label: `Explore ${copy.shortLabel || service.name}`,
        href: `/services/${service.slug}`,
      },
      secondaryCta: {
        label: 'Book Free Architecture Audit',
        href: `/contact?service=${encodeURIComponent(service.name)}`,
      },
      visualType: copy.visualType || 'custom-software',
    };
  }),
];
