/**
 * 4 minimal concept slides for the home hero.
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
    subline: 'Built around your business workflows—not the other way round.',
    visualType: 'modular-blocks',
    covers: ['custom-software-development', 'product-engineering'],
  },
  {
    id: 'one-connected-system',
    // TODO(owner): confirm
    headline: {
      before: 'One',
      highlight: 'connected system.',
    },
    subline: 'Your tools, data, and accounts working together without double entry.',
    visualType: 'connected-nodes',
    covers: ['erpnext-implementation', 'api-integration-automation'],
  },
  {
    id: 'every-screen',
    // TODO(owner): confirm
    headline: {
      before: 'On every screen',
      highlight: 'your team uses.',
    },
    subline: 'The same reliable system on desktop and mobile.',
    visualType: 'device-silhouettes',
    covers: ['web-applications', 'mobile-app-development'],
  },
  {
    id: 'yours-to-own',
    // TODO(owner): confirm
    headline: {
      before: 'Yours to',
      highlight: 'own and grow.',
    },
    subline: 'Runs in your own cloud account—you own the source code.',
    visualType: 'cloud-sparkle',
    covers: ['cloud-solutions'],
  },
];
