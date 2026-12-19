export const erpnextService = {
  slug: 'erpnext-implementation',
  order: '07',
  bannerMetric: { label: 'LICENSING', value: '₹0 PER SEAT' },
  name: 'ERPNext Implementation',
  shortDesc:
    'Run sales, inventory, purchasing, HR, and GST billing from one clean ERPNext system with zero per-seat SaaS rent.',
  icon: 'inventory_2',
  meta: {
    title: 'ERPNext Implementation & Customization Services | Frappe & Tally Sync | Atherminds',
    description:
      'End-to-end ERPNext implementation, custom Frappe modules, Tally ERP data migration, GST invoicing, and e-commerce/CRM integrations with zero per-user licensing fees.',
    keywords: [
      'ERPNext Implementation',
      'ERPNext Implementation Partner',
      'ERPNext Customization',
      'Frappe Developer',
      'ERPNext Tally Integration',
      'Open Source ERP for Manufacturing and Distribution',
      'Atherminds',
    ],
  },
  hero: {
    badge: 'Expertise 07 • ERPNext Implementation',
    headlineBefore: 'One Unified ERPNext System Built Around ',
    headlineHighlight: 'How Your Business Runs.',
    subheadline:
      'Replace disconnected spreadsheets, pricey per-seat SaaS tools, and manual approvals with a fast, self-owned ERPNext setup covering sales, stock, purchasing, accounts, and GST compliance.',
    primaryCta: 'Request ERPNext Roadmap',
    trustSignals: [
      { icon: 'verified', color: '#2E7D55', text: 'Zero Per-User Monthly Fees' },
      { icon: 'sync_alt', color: '#2F6BCB', text: 'Clean Data Migration & Tally Sync' },
      { icon: 'security', color: '#0E1A33', text: '100% Hosted in Your Own Cloud' },
    ],
    scorecardTitle: 'ERPNext Delivery Standard',
    metrics: [
      { value: '₹0', label: 'Per-Seat License Rent', color: '#0E1A33' },
      { value: '4–8 Wks', label: 'Core Go-Live Sprint', color: '#2F6BCB' },
      { value: '100%', label: 'Data & Code Ownership', color: '#2E7D55' },
      { value: 'Live', label: 'Multi-Branch Stock View', color: '#3c4459' },
    ],
    scorecardNote:
      'Configured cleanly around your real billing, warehouse, and approval workflows—with hands-on staff training included.',
  },
  challengesHeader: {
    eyebrow: 'Why ERPNext',
    title: 'Fix Operational Blind Spots Without Paying Endless Seat Fees',
    subtitle:
      'Most growing teams outgrow spreadsheets long before they want to spend lakhs on rigid enterprise licenses.',
  },
  challenges: [
    {
      icon: 'table_chart',
      color: '#2F6BCB',
      title: 'Disconnected Spreadsheets Across Teams',
      description:
        'Sales quotes, warehouse stock, purchase orders, and accounts live in separate files—leaving owners waiting till evening for accurate numbers.',
    },
    {
      icon: 'payments',
      color: '#2E7D55',
      title: 'Rising Per-User SaaS Subscriptions',
      description:
        'Traditional cloud ERPs multiply your monthly bill every time you hire a new store clerk, salesperson, or branch manager.',
    },
    {
      icon: 'sync_problem',
      color: '#0a5bbe',
      title: 'Manual Re-Typing Into Accounting Tools',
      description:
        'Staff re-enter invoices between order portals, inventory sheets, and Tally—causing GST mismatches and slow month-end closing.',
    },
    {
      icon: 'tune',
      color: '#0E1A33',
      title: 'Rigid Templates That Ignore Real Workflows',
      description:
        'Off-the-shelf software forces your approval hierarchy, batch tracking, or multi-unit pricing into awkward workarounds.',
    },
  ],
  deliverablesHeader: {
    eyebrow: 'ERPNext Implementation Scope',
    title: 'What We Configure, Customize & Connect',
    subtitle:
      'Everything needed to run daily operations calmly in one browser tab.',
  },
  deliverables: [
    {
      icon: 'settings_suggest',
      badge: 'Core Setup',
      title: 'Sales, Purchasing, Inventory & Accounts Setup',
      description:
        'Clean chart of accounts, GST tax rules, warehouse locations, price lists, and role-based permissions configured for every team.',
    },
    {
      icon: 'extension',
      badge: 'Custom Frappe Apps',
      title: 'Custom Print Formats, Workflows & Approvals',
      description:
        'Custom quotations, branded GST invoices, multi-level discount approvals, and custom reports built cleanly on Frappe without breaking upgrades.',
    },
    {
      icon: 'sync_alt',
      badge: 'Accounting & Web Sync',
      title: 'Tally Sync, E-Commerce & Lead Dashboard Bridges',
      description:
        'Connect ERPNext directly with Tally accounting, your online storefront, and lead follow-up dashboards so every order and invoice stays synced.',
    },
    {
      icon: 'upload_file',
      badge: 'Safe Migration',
      title: 'Clean Master Data & Opening Balance Import',
      description:
        'Import items, customer ledgers, suppliers, and opening stock safely from Excel or legacy software with full verification before launch.',
    },
    {
      icon: 'cloud_done',
      badge: 'Your Cloud',
      title: 'Private Cloud Hosting & Daily Backups',
      description:
        'Deployed on your own AWS, DigitalOcean, or Google Cloud server with SSL security, automated daily backups, and uptime alerts.',
    },
    {
      icon: 'school',
      badge: 'Team Onboarding',
      title: 'Hands-On Staff Training & Quick Video Guides',
      description:
        'Practical role-by-role training sessions and short 2-minute screen walkthroughs so sales, warehouse, and accounts adopt ERPNext quickly.',
    },
  ],
  industryOutcomes: [
    {
      sector: 'Wholesale & Distribution',
      accent: '#004f2c',
      icon: 'local_shipping',
      solution: 'Multi-Warehouse Stock, Batch Tracking & GST Invoicing',
      impact: 'Real-time branch stock visibility and faster order-to-dispatch turnaround.',
    },
    {
      sector: 'Manufacturing & Assembly',
      accent: '#2F6BCB',
      icon: 'precision_manufacturing',
      solution: 'Bills of Materials (BOM), Work Orders & Raw Material Planning',
      impact: 'Accurate production costing and automatic reorder alerts before stock runs out.',
    },
    {
      sector: 'Services & Agencies',
      accent: '#2E7D55',
      icon: 'work',
      solution: 'CRM Pipelines, Project Milestones & Automated Billing',
      impact: 'Connects lead follow-ups, project hours, and client invoicing in one unified flow.',
    },
    {
      sector: 'Retail & E-Commerce',
      accent: '#0a5bbe',
      icon: 'storefront',
      solution: 'Live Storefront Inventory Sync & Automated Order Fulfillment',
      impact: 'Prevents overselling online by syncing web orders directly with warehouse stock.',
    },
  ],
  techStack: [
    { category: 'ERP Platform', items: ['ERPNext v15', 'Frappe Framework', 'Python / MariaDB', 'Redis Workers'] },
    { category: 'Integrations', items: ['Tally ERP Sync', 'E-Commerce Webhooks', 'WhatsApp & Email Alerts', 'Payment Gateways'] },
    { category: 'Customizations', items: ['Custom DocTypes', 'Jinja Print Formats', 'Server Scripts', 'Role Dashboards'] },
    { category: 'Hosting & Care', items: ['AWS / GCP / DigitalOcean', 'Docker / Bench', 'Automated Backups', 'SSL & Monitoring'] },
  ],
  faqs: [
    {
      question: 'Do we have to pay monthly per-user fees with ERPNext?',
      answer:
        'No. ERPNext is open-source software deployed on your own cloud server. Whether you have 10 staff members or 200, there is zero per-seat license rent.',
    },
    {
      question: 'Can ERPNext sync with our existing Tally accounting or website?',
      answer:
        'Yes. We can either migrate your accounting cleanly into ERPNext or keep a live two-way sync running between ERPNext, Tally, and your online store.',
    },
    {
      question: 'How long does a typical ERPNext implementation take?',
      answer:
        'Most core implementations covering sales, purchasing, inventory, and GST billing go live in 4 to 8 weeks, with weekly live test links so your team sees progress every Friday.',
    },
    {
      question: 'Will our non-technical staff find ERPNext easy to use?',
      answer:
        'Yes. We simplify each screen so staff only see the buttons they need for their daily job, and we provide live onboarding plus short 2-minute training videos.',
    },
  ],
};
