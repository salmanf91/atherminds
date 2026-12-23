/**
 * 4 concept slides for the home hero.
 * Zero location names allowed. Each slide covers one or more slugs from servicesList.
 * // TODO(owner): confirm slide wording matches brand voice.
 */
export const HERO_SLIDES = [
  {
    id: 'fit-your-work',
    // TODO(owner): confirm
    headline: {
      before: 'Software that fits',
      highlight: 'how you work.',
    },
    subline:
      'Replace scattered spreadsheets and rigid off-the-shelf tools with systems shaped around your exact workflows, approval rules, and daily operations—built cleanly for long-term maintainability.',
    visualType: 'custom-software',
    covers: ['custom-software-development', 'product-engineering'],
  },
  {
    id: 'one-connected-system',
    // TODO(owner): confirm
    headline: {
      before: 'One',
      highlight: 'connected system.',
    },
    subline:
      'Bring sales, purchasing, inventory, billing, and accounting into one connected workflow with reliable two-way sync across Tally, ERPNext, and internal tools—eliminating manual double entry.',
    visualType: 'overview',
    covers: ['erpnext-implementation', 'api-integration-automation'],
  },
  {
    id: 'every-screen',
    // TODO(owner): confirm
    headline: {
      before: 'On every screen',
      highlight: 'your team uses.',
    },
    subline:
      'Give field teams and customers the same dependable experience on desktop browsers and mobile apps, with responsive interfaces, offline-ready workflows, and real-time sync back to your core system.',
    visualType: 'web-apps',
    covers: ['web-applications', 'mobile-app-development', 'web-design-development'],
  },
  {
    id: 'yours-to-own',
    // TODO(owner): confirm
    headline: {
      before: 'Yours to',
      highlight: 'own and grow.',
    },
    subline:
      'Deploy inside your own AWS or Google Cloud account with automated daily backups and clear monitoring. You own 100% of the source code with zero per-seat fees.',
    visualType: 'cloud',
    covers: ['cloud-solutions', 'digital-marketing', 'seo'],
  },
];
