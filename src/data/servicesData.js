import { erpnextService } from './erpnextServiceData.js';

export const servicesList = [
  {
    slug: 'custom-software-development',
    order: '01',
    bannerMetric: { label: 'DELIVERY', value: '6–10 WK MVP' },
    name: 'Custom Software Development',
    shortDesc:
      'Software built specially for your business—replace manual spreadsheets and connect smoothly with billing & operations.',
    icon: 'architecture',
    meta: {
      title: 'Custom Software Development Services | Enterprise & Business Systems | Atherminds',
      description:
        'Atherminds delivers custom software development, legacy system modernization, ERP & CRM integration, and AI-enabled platforms built for reliability and full ownership.',
      keywords: [
        'Custom Software Development',
        'Custom Software Development Company',
        'Enterprise Software Engineering',
        'Bespoke Business Software',
        'Legacy Application Modernization',
        'ERP & CRM Integration Services',
        'Workflow Automation Software',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 01 • Custom Software Development',
      headlineBefore: 'Custom Software Development Engineered for ',
      headlineHighlight: 'Measurable Business Scale.',
      subheadline:
        'Replace fragmented spreadsheets, rigid off-the-shelf SaaS, and disconnected legacy systems with bespoke enterprise software built around your exact workflows—complete with real-time ERP synchronization and 100% IP ownership.',
      primaryCta: 'Book Free Architecture Audit',
      trustSignals: [
        { icon: 'verified', color: '#2E7D55', text: '100% Source Code & IP Ownership' },
        { icon: 'bolt', color: '#2F6BCB', text: '6–10 Week MVP Launch' },
        { icon: 'security', color: '#0E1A33', text: 'Role-Based Access & Backups' },
      ],
      scorecardTitle: 'Atherminds Delivery Standard',
      metrics: [
        { value: 'Weekly', label: 'Friday Live Demos', color: '#0E1A33' },
        { value: '100%', label: 'Source Code Owned', color: '#2F6BCB' },
        { value: '100%', label: 'Client IP Ownership', color: '#2E7D55' },
        { value: '2-Wk', label: 'Agile Release Cadence', color: '#3c4459' },
      ],
      scorecardNote:
        'Every platform ships with automated test suites, clean API documentation, and real-time observability—never black-box code.',
    },
    challengesHeader: {
      eyebrow: 'Why Custom Software',
      title: 'Solving Bottlenecks Off-the-Shelf Software Can’t Fix',
      subtitle:
        'Growing organizations hit a ceiling when generic software forces manual workarounds. We engineer software tailored to how your teams actually sell, deliver, and reconcile.',
    },
    challenges: [
      {
        icon: 'table_chart',
        color: '#2F6BCB',
        title: 'Outgrowing Spreadsheets & Manual Workarounds',
        description:
          'When critical pricing, scheduling, or inventory logic lives across dozens of manual spreadsheets, human error and approval delays slow your operations down.',
        // TODO(owner): confirm wording
        solution:
          'We replace scattered sheets with purpose-built operations portals, role-based dashboards, and clear approval workflows tailored to your exact business rules.',
      },
      {
        icon: 'link_off',
        color: '#2E7D55',
        title: 'Disconnected ERP, CRM & Departmental Silos',
        description:
          'Off-the-shelf tools rarely talk cleanly to on-premise accounting, warehouse scanners, or industry compliance workflows—forcing staff into repetitive double entry.',
        // TODO(owner): confirm wording
        solution:
          'We build two-way sync bridges linking accounting tools, ERP systems, and SQL databases with modern web interfaces so stock and ledgers stay aligned.',
      },
      {
        icon: 'speed',
        color: '#0a5bbe',
        title: 'Slow, Unmaintainable Legacy Applications',
        description:
          'Aging desktop or monolithic portals struggle under multi-branch traffic, lack mobile responsiveness, and block new digital customer experiences.',
        // TODO(owner): confirm wording
        solution:
          'We migrate outdated desktop apps, older monoliths, and slow portals onto clean, mobile-friendly Next.js frontends and maintainable services without losing data.',
      },
      {
        icon: 'lock_open',
        color: '#0E1A33',
        title: 'Per-Seat SaaS Lock-In & Rigid Workflows',
        description:
          'Generic SaaS subscriptions force your business operations to bend around someone else’s roadmap while recurring user fees multiply as your team grows.',
        // TODO(owner): confirm wording
        solution:
          'You own the source code and deploy inside your own cloud account—adapting workflows around your team with no recurring per-seat license rent.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Custom Engineering Scope',
      title: 'What Atherminds Builds for You',
      subtitle:
        'From mission-critical internal ERP extensions to AI-powered customer portals, every module is architected for long-term maintainability.',
    },
    deliverables: [
      {
        icon: 'developer_board',
        badge: 'End-to-End Platforms',
        title: 'Bespoke Enterprise Portals & Internal Systems',
        description:
          'Purpose-built operations platforms, multi-tenant customer portals, and role-based administrative dashboards engineered around your exact business rules.',
      },
      {
        icon: 'sync_alt',
        badge: 'ERP & CRM Sync',
        title: 'Real-Time Accounting & Legacy Integrations',
        description:
          'Bidirectional synchronization bridges linking on-premise ERP, SAP, accounting tools, or custom SQL databases with modern cloud web interfaces and live stock ledgers.',
      },
      {
        icon: 'upgrade',
        badge: 'Modernization',
        title: 'Legacy Software Re-Architecting',
        description:
          'Zero-data-loss migration from outdated desktop apps, VB/.NET/PHP monoliths, or slow portals into resilient microservices and high-speed Next.js frontends.',
      },
      {
        icon: 'psychology',
        badge: 'AI-Native Workflows',
        title: 'Document Intelligence & Automated Triage',
        description:
          'Embedded document OCR, structured workflow helpers, automated syllabus or quote generation, and approval routing built on your private business data.',
      },
      {
        icon: 'shield_lock',
        badge: 'Role-Based Access',
        title: 'Compliance-Ready Access & Audit Trails',
        description:
          'Granular role-based access control (RBAC), encrypted data pipelines, SSO authentication, and immutable operational audit logs ready for regulated industries.',
      },
      {
        icon: 'hub',
        badge: 'High Availability',
        title: 'Event-Driven Microservices & Scale',
        description:
          'Decoupled service topologies designed with automated failover, message queues, and fast response caching so peak operational traffic stays responsive.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'Manufacturing & Marine Exports',
        accent: '#004f2c',
        icon: 'precision_manufacturing',
        solution: 'Automated Export Quote, Batch QC & Compliance Portals',
        impact: 'Eliminates manual proforma bottlenecks and links lab quality certificates directly to buyer shipments.',
      },
      {
        sector: 'Healthcare & Multi-Specialty Hospitals',
        accent: '#2F6BCB',
        icon: 'local_hospital',
        solution: 'Patient Intake, Specialist Routing & Scheduling Systems',
        impact: 'Cuts front-desk triage time while unifying doctor availability, diagnostic reports, and patient portals.',
      },
      {
        sector: 'Education & Multi-Campus Institutions',
        accent: '#2E7D55',
        icon: 'school',
        solution: 'Curriculum Automation, Admissions & Academic Portals',
        impact: '84% faster syllabus planning with unified multi-campus grading, fee reconciliation, and faculty workflows.',
      },
      {
        sector: 'Distribution, Retail & Finance',
        accent: '#0a5bbe',
        icon: 'account_balance',
        solution: 'Multi-Branch ERP Sync & Dealer Ordering Systems',
        impact: 'Sub-second ledger reconciliation across branches with live dealer credit limits and self-service invoicing.',
      },
    ],
    techStack: [
      { category: 'Frontend & Experience', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Progressive Web Apps'] },
      { category: 'Backend & APIs', items: ['Node.js', 'Python (FastAPI)', 'Go', '.NET Core', 'GraphQL & REST'] },
      { category: 'Data, ERP & AI', items: ['PostgreSQL', 'Redis', 'ERP / Accounting APIs', 'Document Automation', 'Background Queues'] },
      { category: 'Cloud & DevSecOps', items: ['AWS & Google Cloud', 'Docker & Containers', 'Infrastructure-as-Code', 'Role-Based IAM', 'Automated CI/CD'] },
    ],
    faqs: [
      {
        question: 'How long does custom software take to build?',
        answer:
          'Most business software and customer portals launch in 6 to 10 weeks. Larger systems roll out step-by-step every 2 weeks so your team can start using features early.',
      },
      {
        question: 'Do we own the software completely with no monthly rent?',
        answer:
          'Yes. Once completed, 100% of the software belongs exclusively to your company with zero per-user fees or monthly software rent.',
      },
      {
        question: 'Can it connect with our existing accounting or billing software?',
        answer:
          'Yes. We connect your new software straight to your office accounting, ERP, or existing records so everything matches automatically.',
      },
      {
        question: 'Is our business data safe, and do you provide support?',
        answer:
          'Yes. Only authorized staff see what they need, daily backups run automatically, and our team stays available for ongoing support.',
      },
    ],
  },
  {
    slug: 'web-applications',
    order: '02',
    bannerMetric: { label: 'OWNERSHIP', value: '100% YOUR CODE' },
    name: 'Web Applications',
    shortDesc:
      'Interactive online portals, booking systems, and fast browser apps built to rank on Google and serve customers 24/7.',
    icon: 'language',
    meta: {
      title: 'Web Application Development Services | Portals & Custom Web Apps | Atherminds',
      description:
        'Build fast, Google-friendly web applications, client portals, online booking & quote tools, and dashboards that work cleanly on both mobile and desktop.',
      keywords: [
        'Web Application Development',
        'Custom Client Portals',
        'Online Booking & Quote Systems',
        'SEO Friendly Web Applications',
        'Fast Next.js Web Apps',
        'B2B Dealer Portals',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 02 • Web Applications',
      headlineBefore: 'High-Velocity Web Applications Built for ',
      headlineHighlight: 'Conversion, Speed & Search Dominance.',
      subheadline:
        'From revenue-generating B2B client portals to SaaS dashboards and AI-enhanced customer platforms, Atherminds builds responsive web applications that score near-perfect Core Web Vitals and turn organic traffic into qualified leads.',
      primaryCta: 'Plan Your Web Application',
      trustSignals: [
        { icon: 'speed', color: '#2E7D55', text: '95+ Core Web Vitals Readiness' },
        { icon: 'travel_explore', color: '#2F6BCB', text: 'Technical SEO & Schema Built-In' },
        { icon: 'devices', color: '#0E1A33', text: 'Responsive Desktop & Mobile UX' },
      ],
      scorecardTitle: 'Web Performance Benchmarks',
      metrics: [
        { value: '<1.2s', label: 'First Contentful Paint', color: '#0E1A33' },
        { value: '99/100', label: 'SEO Architecture Score', color: '#2F6BCB' },
        { value: '3.2x', label: 'Faster Lead Capture', color: '#2E7D55' },
        { value: '24/7', label: 'Edge CDN Caching', color: '#3c4459' },
      ],
      scorecardNote:
        'Engineered with server-side rendering, edge caching, and clean semantic markup so Google crawls faster and visitors convert immediately.',
    },
    challengesHeader: {
      eyebrow: 'Why Modern Web Apps Matter',
      title: 'Fixing Slow Websites & Clunky Browser Tools',
      subtitle:
        'Outdated brochure websites and sluggish client portals silently kill digital marketing ROI and frustrate both buyers and staff.',
    },
    challenges: [
      {
        icon: 'hourglass_empty',
        color: '#2F6BCB',
        title: 'Slow Page Loads Hurting SEO & Ad Spend',
        description:
          'Bloated templates and unoptimized scripts push bounce rates past 60% and waste paid Google & Meta search budgets before visitors even see your offer.',
      },
      {
        icon: 'web_asset_off',
        color: '#2E7D55',
        title: 'Static Sites with Zero Customer Self-Service',
        description:
          'Visitors still have to call or email for quotes, order status, schedules, or fee invoices instead of handling them directly inside a sleek portal.',
      },
      {
        icon: 'devices_other',
        color: '#0a5bbe',
        title: 'Broken Mobile & Multi-Device Experiences',
        description:
          'Legacy web tools designed only for desktop monitors fail on tablets and smartphones used by field teams, doctors, parents, and buyers.',
      },
      {
        icon: 'search_off',
        color: '#0E1A33',
        title: 'Poor Search Visibility & Missing Structure',
        description:
          'Single-page client-rendered sites without SSR metadata, XML sitemaps, or structured JSON-LD fail to rank for high-intent commercial keywords.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Web Engineering Capabilities',
      title: 'Web Platforms Engineered to Perform & Rank',
      subtitle:
        'Every web application combines sleek conversion-focused UI with server-rendered performance and enterprise-grade security.',
    },
    deliverables: [
      {
        icon: 'rocket_launch',
        badge: 'SSR & Edge Speed',
        title: 'Next.js & React Web Applications',
        description:
          'Hybrid server-rendered and static web platforms delivering instant page loads, smooth transitions, and top-tier search engine crawlability.',
      },
      {
        icon: 'storefront',
        badge: 'B2B & B2C Portals',
        title: 'Self-Service Customer & Dealer Portals',
        description:
          'Authenticated client dashboards for bulk ordering, invoice downloads, live shipment/case tracking, and instant automated quoting.',
      },
      {
        icon: 'monitoring',
        badge: 'Real-Time Analytics',
        title: 'Interactive Operations & BI Dashboards',
        description:
          'High-density data visualization apps streaming live production, sales, hospital occupancy, or multi-branch financial metrics.',
      },
      {
        icon: 'campaign',
        badge: 'SEO & Growth Engine',
        title: 'Marketing-Ready Landing & CMS Architectures',
        description:
          'Dynamic landing pages, structured Schema.org markup, OpenGraph previews, and clean headless CMS workflows built for digital marketing teams.',
      },
      {
        icon: 'smart_toy',
        badge: 'Interactive AI',
        title: 'AI Search, Quote Calculators & Document Readers',
        description:
          'Practical embedded AI tools on the web—instant fee estimators, PDF/report extractors, and guided buyer workflows without generic chat clutter.',
      },
      {
        icon: 'offline_bolt',
        badge: 'PWA Capabilities',
        title: 'Progressive Web Apps (PWA)',
        description:
          'Installable browser applications with offline-capable caching, background sync, and push notifications across desktop and mobile.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'B2B Exporters & Manufacturers',
        accent: '#004f2c',
        icon: 'public',
        solution: 'Global Buyer Quote & Lab Spec Verification Web Portals',
        impact: 'Captures international RFQs 24/7 across time zones with instant CIF pricing and downloadable PDF proformas.',
      },
      {
        sector: 'Hospitals & Diagnostic Networks',
        accent: '#2F6BCB',
        icon: 'medical_services',
        solution: 'Patient Appointment, Report Download & Triage Portals',
        impact: 'Reduces inbound call-center load by letting patients book specialists and access lab results online.',
      },
      {
        sector: 'Colleges, Schools & EdTech',
        accent: '#2E7D55',
        icon: 'menu_book',
        solution: 'Admissions, Course Finder & Parent-Student Portals',
        impact: 'Turns organic search traffic into enrolled applications with interactive fee calculators and seat tracking.',
      },
      {
        sector: 'Enterprise SaaS & Services',
        accent: '#0a5bbe',
        icon: 'dashboard_customize',
        solution: 'Multi-Tenant Subscription SaaS Web Applications',
        impact: 'Supports thousands of concurrent tenants with role permissions, Stripe/Razorpay billing, and audit logs.',
      },
    ],
    techStack: [
      { category: 'Web Frameworks', items: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'WebGL / Three.js'] },
      { category: 'APIs & Real-Time', items: ['Node.js', 'GraphQL', 'REST APIs', 'WebSockets', 'Server Actions'] },
      { category: 'CMS & SEO Tooling', items: ['Sanity / Strapi CMS', 'Schema.org JSON-LD', 'Dynamic Sitemaps', 'GA4 & Tag Manager', 'Core Web Vitals'] },
      { category: 'Data & Hosting', items: ['PostgreSQL', 'Redis', 'Vercel / AWS CloudFront', 'Cloudflare CDN', 'Playwright E2E'] },
    ],
    faqs: [
      {
        question: 'What is the difference between a normal website and a web application?',
        answer:
          'A normal website shows static pages, while a web application lets your customers or staff log in, calculate quotes, book slots, pay bills, and view live status directly in their browser.',
      },
      {
        question: 'Do customers need to download anything from an app store?',
        answer:
          'No. A web application runs straight from a web link on iPhone, Android, and desktop computers—zero installation required.',
      },
      {
        question: 'Can public pages inside our web app still rank on Google?',
        answer:
          'Yes. Public quote tools, booking pages, and service pages load fast and stay Google-friendly so customers find you online.',
      },
      {
        question: 'Can it connect with our existing ERP, CRM, or billing tools?',
        answer:
          'Yes. Orders, bookings, and invoices created in your web portal can automatically sync with your ERP, CRM, or office database.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    order: '03',
    bannerMetric: { label: 'PLATFORMS', value: 'IOS & ANDROID' },
    name: 'Mobile App Development',
    shortDesc:
      'Easy-to-use iPhone & Android apps for your field staff, dealers, patients, and customers.',
    icon: 'smartphone',
    meta: {
      title: 'Mobile App Development Services | iOS, Android & Enterprise Apps | Atherminds',
      description:
        'Cross-platform and native iOS & Android mobile app development synced live with your ERP, cloud APIs, offline field workflows, and push notifications.',
      keywords: [
        'Mobile App Development',
        'iOS and Android App Development',
        'React Native Development',
        'Flutter App Development',
        'Enterprise Mobile Apps',
        'Field Force Mobile App',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 03 • Mobile App Development',
      headlineBefore: 'iOS & Android Mobile Apps Built for ',
      headlineHighlight: 'Field Teams, Customers & Real-Time Sync.',
      subheadline:
        'Put your business operations, customer self-service, and real-time alerts directly in your users’ pockets. We engineer cross-platform and native mobile apps that work even in low-connectivity environments and sync directly with your ERP.',
      primaryCta: 'Discuss Your Mobile App',
      trustSignals: [
        { icon: 'phone_iphone', color: '#2E7D55', text: 'Single-Codebase iOS & Android' },
        { icon: 'wifi_off', color: '#2F6BCB', text: 'Offline-First Field Sync' },
        { icon: 'notifications_active', color: '#0E1A33', text: 'Push Alerts & Biometric Auth' },
      ],
      scorecardTitle: 'Mobile Engineering Standards',
      metrics: [
        { value: '60fps', label: 'Fluid UI Frame Rate', color: '#0E1A33' },
        { value: '40%', label: 'Faster Dual-OS Launch', color: '#2F6BCB' },
        { value: '99.9%', label: 'Crash-Free Sessions', color: '#2E7D55' },
        { value: 'Offline', label: 'Local Queue Sync', color: '#3c4459' },
      ],
      scorecardNote:
        'Built with App Store and Google Play compliance baked in from sprint one—complete with biometric login, encrypted local storage, and OTA updates.',
    },
    challengesHeader: {
      eyebrow: 'Mobile Transformation',
      title: 'Solving Real-World Mobility & Field Challenges',
      subtitle:
        'Desktop-only software breaks down the moment sales reps, warehouse staff, doctors, or customers step away from a desk.',
    },
    challenges: [
      {
        icon: 'signal_wifi_bad',
        color: '#2F6BCB',
        title: 'Broken Field Operations in Low-Network Zones',
        description:
          'Cold storages, rural campuses, factory floors, and delivery routes often drop cellular signal—halting web forms that lack offline queuing.',
      },
      {
        icon: 'receipt_long',
        color: '#2E7D55',
        title: 'Delayed Field Order & Inspection Reporting',
        description:
          'WhatsApp photos and paper receipts cause billing delays, missing QC checks, and lost sales visibility until end-of-day manual entry.',
      },
      {
        icon: 'install_mobile',
        color: '#0a5bbe',
        title: 'Expensive Duplicate iOS & Android Codebases',
        description:
          'Maintaining two separate native engineering teams doubles feature delivery timelines and creates inconsistent customer experiences.',
      },
      {
        icon: 'notifications_off',
        color: '#0E1A33',
        title: 'Low Retention Without Instant Mobile Touchpoints',
        description:
          'Without native push notifications, biometric sign-in, and one-tap actions, customers and dealers forget to engage or reorder.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Mobile Capabilities',
      title: 'End-to-End Mobile Engineering & Store Launch',
      subtitle:
        'From UX prototyping to App Store and Play Store publishing, we deliver reliable mobile apps connected directly to your core systems.',
    },
    deliverables: [
      {
        icon: 'devices',
        badge: 'Cross-Platform',
        title: 'React Native & Flutter Apps',
        description:
          'Near-native performance across iOS and Android from one shared TypeScript/Dart codebase—cutting build cost and accelerating time-to-market.',
      },
      {
        icon: 'cloud_off',
        badge: 'Resilient Sync',
        title: 'Offline-First Local Storage & Auto-Sync',
        description:
          'On-device SQLite queues capture orders, inspections, and scans offline and reconcile automatically once connectivity returns.',
      },
      {
        icon: 'qr_code_scanner',
        badge: 'Hardware & Camera',
        title: 'Barcode, QR, GPS & Document Scanning',
        description:
          'Direct camera OCR, batch barcode scanning, geolocation check-ins, and digital signature capture for logistics and factory workflows.',
      },
      {
        icon: 'fingerprint',
        badge: 'Security & Auth',
        title: 'Biometric Login & Encrypted Sessions',
        description:
          'FaceID, TouchID, OTP login, JWT token rotation, and encrypted local data vaults keeping corporate and patient data safe.',
      },
      {
        icon: 'notifications',
        badge: 'Engagement',
        title: 'Real-Time Push Notifications & Deep Linking',
        description:
          'Instant alerts for shipment approvals, appointment reminders, fee due dates, and marketing promotions via Firebase & APNs.',
      },
      {
        icon: 'publish',
        badge: 'Store Readiness',
        title: 'App Store & Google Play Deployment',
        description:
          'Full store asset preparation, privacy compliance checklists, automated TestFlight/Firebase distribution, and crash telemetry.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'Field Sales, Distribution & ERP',
        accent: '#004f2c',
        icon: 'local_shipping',
        solution: 'Dealer Ordering & Field Collection Mobile Apps',
        impact: 'Sales reps book stock and record payments on the road with live ERP stock & credit limit visibility.',
      },
      {
        sector: 'Healthcare & Patient Care',
        accent: '#2F6BCB',
        icon: 'health_and_safety',
        solution: 'Patient Telehealth, Booking & Report Companion Apps',
        impact: 'Delivers instant lab report alerts, video consultations, and queue status updates right on patients’ phones.',
      },
      {
        sector: 'Schools, Colleges & Coaching',
        accent: '#2E7D55',
        icon: 'backpack',
        solution: 'Parent-Teacher Communication, Attendance & Fee Apps',
        impact: 'Replaces fragmented messaging groups with real-time attendance, homework, bus tracking, and 1-tap fee pay.',
      },
      {
        sector: 'Manufacturing & Marine QC',
        accent: '#0a5bbe',
        icon: 'fact_check',
        solution: 'Floor Inspection, Lab Sampling & Batch Tracking Apps',
        impact: 'Captures batch weights, temperature logs, and quality photos directly on tablet/mobile at the processing line.',
      },
    ],
    techStack: [
      { category: 'Mobile Frameworks', items: ['React Native', 'Expo', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)'] },
      { category: 'Offline & State', items: ['SQLite / WatermelonDB', 'MMKV Encrypted Storage', 'TanStack Query', 'Background Sync'] },
      { category: 'Device & Cloud APIs', items: ['Firebase Cloud Messaging', 'Apple APNs', 'Google Maps / GPS', 'Vision OCR & Barcode'] },
      { category: 'CI/CD & Telemetry', items: ['Fastlane', 'EAS Build', 'Sentry Crash Reporting', 'App Store Connect'] },
    ],
    faqs: [
      {
        question: 'Do we have to pay twice for iPhone and Android apps?',
        answer:
          'No. We build one clean app that runs smoothly on both iPhone and Android—cutting your build cost and launch time nearly in half.',
      },
      {
        question: 'Can the mobile app share data with our website or office software?',
        answer:
          'Yes. Orders, stock counts, and customer updates in the mobile app sync automatically with your office system and website.',
      },
      {
        question: 'Do you handle publishing on Google Play and Apple App Store?',
        answer:
          'Yes. We take care of screenshots, store checklists, approvals, and publishing directly to both app stores for you.',
      },
      {
        question: 'Can staff still use the app in areas with no internet?',
        answer:
          'Yes. Staff can save orders and barcode scans offline on their phone; the app syncs everything safely once signal returns.',
      },
    ],
  },
  {
    slug: 'product-engineering',
    order: '04',
    bannerMetric: { label: 'CADENCE', value: 'WEEKLY DEMOS' },
    name: 'Product Engineering',
    shortDesc:
      'Turn your software idea into a real online product customers can sign up and pay for.',
    icon: 'deployed_code',
    meta: {
      title: 'Product Engineering Services | SaaS & AI Product Development | Atherminds',
      description:
        'End-to-end software product engineering from MVP prototyping and multi-tenant SaaS architecture to AI feature integration and scale optimization.',
      keywords: [
        'Product Engineering Services',
        'SaaS Product Development',
        'MVP Development Company',
        'AI Product Engineering',
        'Software Product Architecture',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 04 • Product Engineering',
      headlineBefore: 'Full-Lifecycle Product Engineering from ',
      headlineHighlight: 'Idea & MVP to Category-Leading SaaS.',
      subheadline:
        'Whether launching a venture-backed SaaS platform or turning your internal domain expertise into a commercial software product, Atherminds acts as your senior engineering partner—designing multi-tenant architecture, UX, billing, and AI differentiation.',
      primaryCta: 'Launch Your Product Roadmap',
      trustSignals: [
        { icon: 'rocket', color: '#2E7D55', text: 'Rapid 6-Week MVP Validation' },
        { icon: 'layers', color: '#2F6BCB', text: 'Multi-Tenant SaaS Ready' },
        { icon: 'auto_awesome', color: '#0E1A33', text: 'AI Capabilities Built Native' },
      ],
      scorecardTitle: 'Product Velocity Metrics',
      metrics: [
        { value: '6 Wks', label: 'MVP to Beta Users', color: '#0E1A33' },
        { value: 'Multi', label: 'Tenant Isolation', color: '#2F6BCB' },
        { value: '99.95%', label: 'SaaS Uptime Target', color: '#2E7D55' },
        { value: '100%', label: 'IP & Patent Clean', color: '#3c4459' },
      ],
      scorecardNote:
        'Designed for commercial scalability—subscription billing, usage metering, role permissions, and analytics instrumented from day one.',
    },
    challengesHeader: {
      eyebrow: 'Product Risk Reduction',
      title: 'Avoid the Traps That Stall Software Products',
      subtitle:
        'Great product ideas fail when early engineering cuts architectural corners or over-engineers features before market validation.',
    },
    challenges: [
      {
        icon: 'money_off',
        color: '#2F6BCB',
        title: 'Over-Engineered Builds Burning Runway',
        description:
          'Spending 9 months building unvalidated features delays customer feedback and drains capital before first revenue.',
      },
      {
        icon: 'group_off',
        color: '#2E7D55',
        title: 'Single-Tenant Shortcuts Blocking Enterprise Sales',
        description:
          'Quick prototypes built without tenant isolation, SSO, or audit logs have to be rewritten the moment a large customer signs.',
      },
      {
        icon: 'psychology_alt',
        color: '#0a5bbe',
        title: 'Superficial AI Add-Ons Without Real Utility',
        description:
          'Slapping a generic chat box onto a product fails to differentiate—customers expect AI that actually automates domain workflows.',
      },
      {
        icon: 'bug_report',
        color: '#0E1A33',
        title: 'Fragile Codebases Slowing Feature Iteration',
        description:
          'Missing automated tests and unclear module boundaries turn every new feature sprint into a high-risk regression fire.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Lifecycle Capabilities',
      title: 'Concept, Design, Build & Continuous Evolution',
      subtitle:
        'We combine product strategy, modern interface design, and senior systems architecture into one unified delivery team.',
    },
    deliverables: [
      {
        icon: 'lightbulb',
        badge: 'Product Strategy',
        title: 'Product Discovery & MVP Scoping',
        description:
          'Lean prioritization workshops that isolate the highest-value feature wedge so you ship to real paying beta users fast.',
      },
      {
        icon: 'palette',
        badge: 'UX & Design Systems',
        title: 'Interactive Prototypes & Component Libraries',
        description:
          'Clean, accessible design systems crafted for complex SaaS workflows, onboarding funnels, and self-serve product adoption.',
      },
      {
        icon: 'domain',
        badge: 'SaaS Core',
        title: 'Multi-Tenancy, Subscriptions & Metering',
        description:
          'Organization workspaces, RBAC, Stripe/Razorpay subscription tiers, usage metering, and webhook-driven billing orchestration.',
      },
      {
        icon: 'auto_fix_high',
        badge: 'AI Differentiation',
        title: 'Embedded Document Helpers & Workflow Automation',
        description:
          'Domain-trained document parsing, predictive analytics, and guided AI workflows tightly scoped around customer value.',
      },
      {
        icon: 'verified',
        badge: 'Quality Engineering',
        title: 'Automated E2E Testing & Telemetry',
        description:
          'End-to-end Playwright test coverage, structured logging, error tracking, and product analytics (PostHog/Mixpanel).',
      },
      {
        icon: 'trending_up',
        badge: 'Scale-Up',
        title: 'Performance Tuning & V2 Expansion',
        description:
          'Database indexing, read replicas, background job workers, and ongoing engineering pods as your subscriber base scales.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'EdTech & Curriculum Platforms',
        accent: '#004f2c',
        icon: 'auto_stories',
        solution: 'AI-Driven Lesson Planning & Institutional SaaS',
        impact: 'Launched multi-school authoring workflows cutting teacher prep time by 84% with district-wide rollout.',
      },
      {
        sector: 'FinTech & Accounting SaaS',
        accent: '#2F6BCB',
        icon: 'payments',
        solution: 'Automated Reconciliation & Multi-Branch Financial Products',
        impact: 'Processes high-volume ledger sync and GST/compliance validations across distributed SME clients.',
      },
      {
        sector: 'HealthTech Platforms',
        accent: '#2E7D55',
        icon: 'biotech',
        solution: 'Clinic Management & Diagnostic Workflow SaaS',
        impact: 'Gives multi-clinic networks digital intake, automated lab routing, and organized patient histories.',
      },
      {
        sector: 'B2B Supply Chain & Trade',
        accent: '#0a5bbe',
        icon: 'inventory_2',
        solution: 'Export Documentation & Commodity Trading Platforms',
        impact: 'Digitizes quality specs, buyer RFQs, and container tracking into one commercial SaaS workspace.',
      },
    ],
    techStack: [
      { category: 'Product Frontend', items: ['Next.js', 'React', 'TypeScript', 'Figma Design Systems', 'Tailwind CSS'] },
      { category: 'SaaS Backend', items: ['Node.js', 'Python', 'Go', 'PostgreSQL Multi-Tenant', 'Stripe / Razorpay'] },
      { category: 'Automation & Data', items: ['Structured APIs', 'PDF / Form Extraction', 'Background Jobs', 'Reporting Pipelines'] },
      { category: 'Product Ops', items: ['PostHog Analytics', 'Sentry', 'Playwright', 'GitHub Actions', 'Feature Flags'] },
    ],
    faqs: [
      {
        question: 'Can you help sketch and plan our idea before building?',
        answer:
          'Yes. We start by planning the key features, simple screen designs, and budget together before full development begins.',
      },
      {
        question: 'Do we keep 100% ownership of our software product idea?',
        answer:
          'Always. We sign a strict NDA, build inside your own accounts, and hand over 100% ownership of the product and code to you.',
      },
      {
        question: 'How fast can we launch a first version for real customers?',
        answer:
          'Most first versions launch in 6 to 8 weeks so you can sign up real paying users early and grow features based on feedback.',
      },
      {
        question: 'Can you include customer sign-ups and monthly subscriptions?',
        answer:
          'Yes. We build customer login accounts, team access, free trials, and automatic monthly or yearly online payments.',
      },
    ],
  },
  {
    slug: 'cloud-solutions',
    order: '05',
    bannerMetric: { label: 'BACKUPS', value: 'DAILY AUTO' },
    name: 'Cloud Solutions',
    shortDesc:
      'Keep your website and software online 24/7 with automatic backups and lower monthly server bills.',
    icon: 'cloud_done',
    meta: {
      title: 'Cloud Solutions & DevOps Services | AWS, GCP & Migration | Atherminds',
      description:
        'Architect, migrate, and maintain reliable cloud infrastructure on AWS and Google Cloud with role-based access, automated CI/CD, and cloud cost cleanup.',
      keywords: [
        'Cloud Solutions',
        'Cloud Migration Services',
        'AWS and Google Cloud Consulting',
        'DevOps and Kubernetes',
        'Cloud Infrastructure Engineering',
        'Role-Based Cloud Access',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 05 • Cloud Solutions',
      headlineBefore: 'Resilient Cloud Infrastructure Engineered for ',
      headlineHighlight: 'Zero Downtime & Lower Cloud Spend.',
      subheadline:
        'Move off fragile single-server hosting and unpredictable on-premise hardware. Atherminds designs self-healing AWS and Google Cloud environments with automated backups, Infrastructure-as-Code, and strict security governance.',
      primaryCta: 'Request a Cloud Audit',
      trustSignals: [
        { icon: 'cloud_sync', color: '#2E7D55', text: 'Zero-Downtime Cloud Migration' },
        { icon: 'savings', color: '#2F6BCB', text: 'Up to 35% Cloud Cost Reduction' },
        { icon: 'verified_user', color: '#0E1A33', text: 'Automated Disaster Recovery' },
      ],
      scorecardTitle: 'Cloud Reliability Targets',
      metrics: [
        { value: 'Daily', label: 'Automated Backups', color: '#0E1A33' },
        { value: '-35%', label: 'Avg. Infra Cost Savings', color: '#2F6BCB' },
        { value: '<5m', label: 'Automated Recovery RPO', color: '#2E7D55' },
        { value: '100%', label: 'Terraform IaC Managed', color: '#3c4459' },
      ],
      scorecardNote:
        'Every cloud environment is provisioned declaratively with Infrastructure-as-Code—reproducible, auditable, and auto-scaling under peak demand.',
    },
    challengesHeader: {
      eyebrow: 'Infrastructure Modernization',
      title: 'Eliminate Downtime, Runaway Bills & Security Blind Spots',
      subtitle:
        'Unplanned outages and bloated cloud invoices happen when infrastructure grows organically without architectural discipline.',
    },
    challenges: [
      {
        icon: 'warning',
        color: '#2F6BCB',
        title: 'Single Points of Failure & Fragile Servers',
        description:
          'Hosting databases and web apps on one manual VPS risks hours of downtime during hardware faults or traffic spikes.',
      },
      {
        icon: 'payments',
        color: '#2E7D55',
        title: 'Over-Provisioned & Spiraling Cloud Bills',
        description:
          'Idle instances, unoptimized storage tiers, and missing auto-scaling inflate monthly AWS/GCP bills without adding capacity.',
      },
      {
        icon: 'build',
        color: '#0a5bbe',
        title: 'Manual, Error-Prone Server Deployments',
        description:
          'SSH-ing into production servers to upload files manually triggers late-night breakages and makes rollbacks stressful.',
      },
      {
        icon: 'gpp_maybe',
        color: '#0E1A33',
        title: 'Unverified Backups & Open Network Exposure',
        description:
          'Lack of private VPC isolation, automated encrypted snapshots, and IAM least-privilege puts corporate and customer data at risk.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Cloud & DevOps Scope',
      title: 'End-to-End Cloud Architecture & Automation',
      subtitle:
        'We build clean, observable, and cost-efficient cloud foundations tailored to your workload and compliance footprint.',
    },
    deliverables: [
      {
        icon: 'cloud_upload',
        badge: 'Migration',
        title: 'On-Premise & Legacy-to-Cloud Migrations',
        description:
          'Phased, zero-data-loss migration of databases, ERP workloads, and web applications to AWS or Google Cloud.',
      },
      {
        icon: 'deployed_code_update',
        badge: 'Containers & Serverless',
        title: 'Kubernetes, Cloud Run & Serverless Compute',
        description:
          'Auto-scaling containerized microservices and serverless functions that scale up for traffic bursts and scale down to save spend.',
      },
      {
        icon: 'terminal',
        badge: 'Infrastructure as Code',
        title: 'Terraform & Automated CI/CD Pipelines',
        description:
          'Git-driven deployment pipelines with staging previews, automated security scans, and instant one-click rollbacks.',
      },
      {
        icon: 'lock',
        badge: 'Own-Cloud Access',
        title: 'Private VPCs, WAF & Secrets Management',
        description:
          'Network segmentation, DDoS protection, SSL/TLS automation, KMS encryption, and strict IAM role policies.',
      },
      {
        icon: 'backup',
        badge: 'Business Continuity',
        title: 'Automated Backups & Disaster Recovery',
        description:
          'Cross-region snapshot replication and tested failover playbooks guaranteeing rapid recovery from unexpected failures.',
      },
      {
        icon: 'query_stats',
        badge: 'FinOps & Telemetry',
        title: '24/7 Monitoring & Cloud Cost Optimization',
        description:
          'Real-time latency dashboards, anomaly alerts, and right-sized compute/reserved-instance tuning to cut monthly cloud waste.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'Multi-Campus Education & Exams',
        accent: '#004f2c',
        icon: 'schedule',
        solution: 'Auto-Scaling Cloud Infrastructure for Peak Enrollment Windows',
        impact: 'Handles 20x admission and exam result traffic surges smoothly without manual server upgrades or crashes.',
      },
      {
        sector: 'Hospitals & Diagnostic Labs',
        accent: '#2F6BCB',
        icon: 'verified_user',
        solution: 'Private VPC Healthcare Data Hosting & Encrypted Backups',
        impact: 'Keeps sensitive imaging, diagnostics, and patient records isolated behind role-based access controls.',
      },
      {
        sector: 'Global Exporters & Logistics',
        accent: '#2E7D55',
        icon: 'public',
        solution: 'Edge CDN & Multi-Region Low-Latency Web Delivery',
        impact: 'Serves fast product catalogs and buyer portals across Europe, Asia, and Middle East markets.',
      },
      {
        sector: 'High-Growth SaaS Startups',
        accent: '#0a5bbe',
        icon: 'speed',
        solution: 'Zero-Downtime CI/CD & Cost-Optimized AWS/GCP Estates',
        impact: 'Ships production releases multiple times a day while cutting unnecessary cloud spend by 30%+.',
      },
    ],
    techStack: [
      { category: 'Cloud Providers', items: ['Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)', 'Microsoft Azure', 'Cloudflare'] },
      { category: 'Containers & Compute', items: ['Docker', 'Kubernetes (EKS / GKE)', 'Google Cloud Run', 'AWS ECS & Lambda'] },
      { category: 'IaC & CI/CD', items: ['Terraform', 'GitHub Actions', 'ArgoCD', 'Automated Rollbacks'] },
      { category: 'Security & Observability', items: ['Prometheus & Grafana', 'CloudWatch / Logging', 'WAF & Role-Based IAM', 'Automated Snapshots'] },
    ],
    faqs: [
      {
        question: 'Which cloud hosting is best for our business?',
        answer:
          'We set up reliable hosting on Amazon (AWS), Google Cloud, or Microsoft Azure based on what fits your budget and speed needs best.',
      },
      {
        question: 'Can you move our running website or software without stopping work?',
        answer:
          'Yes. We move your data safely during quiet hours so your staff and customers experience zero downtime.',
      },
      {
        question: 'Do we stay in full control of our cloud account and bills?',
        answer:
          'Always. Everything runs inside your company’s own cloud account so you keep full access and pay cloud bills directly.',
      },
      {
        question: 'Can you reduce our existing high monthly server bills?',
        answer:
          'Yes. We remove unused storage and adjust servers so capacity scales up during rush hours and shrinks to save money when quiet.',
      },
    ],
  },
  {
    slug: 'api-integration-automation',
    order: '06',
    bannerMetric: { label: 'INTEGRATION', value: 'TALLY & ERP' },
    name: 'API Integration & Automation',
    shortDesc:
      'Connect your ERP, CRM, accounting, and billing platforms so data shares automatically with zero manual typing.',
    icon: 'webhook',
    meta: {
      title: 'API Integration & Business Automation Services | ERP, CRM & AI | Atherminds',
      description:
        'Eliminate manual double-entry with custom API integrations, ERP & CRM sync, accounting & payment webhooks, and AI workflow automation engineered for accuracy.',
      keywords: [
        'API Integration Services',
        'Business Process Automation',
        'Enterprise API Integration',
        'Custom Middleware Development',
        'CRM and ERP Synchronization',
        'Workflow Automation Engineering',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 06 • API Integration & Automation',
      headlineBefore: 'API Integration & Automation That ',
      headlineHighlight: 'Eliminate Manual Data Entry Across Systems.',
      subheadline:
        'Stop copying invoices, leads, lab specs, and stock counts between disconnected apps. Atherminds engineers resilient API middleware, ERP sync agents, webhook pipelines, and automated AI workflows that keep every system unified in real time.',
      primaryCta: 'Automate Your Workflows',
      trustSignals: [
        { icon: 'sync', color: '#2E7D55', text: 'Real-Time Bidirectional Sync' },
        { icon: 'replay', color: '#2F6BCB', text: 'Idempotent Retries & Zero Data Loss' },
        { icon: 'fact_check', color: '#0E1A33', text: 'Full Audit Logs & Alerting' },
      ],
      scorecardTitle: 'Automation Reliability Metrics',
      metrics: [
        { value: '90%', label: 'Manual Entry Eliminated', color: '#0E1A33' },
        { value: '<1s', label: 'Webhook Event Processing', color: '#2F6BCB' },
        { value: '0', label: 'Dropped Sync Payloads', color: '#2E7D55' },
        { value: '24/7', label: 'Dead-Letter Queue Guard', color: '#3c4459' },
      ],
      scorecardNote:
        'Built with idempotency keys, dead-letter queues, and automatic backoff retries so third-party outages never corrupt your financial or order records.',
    },
    challengesHeader: {
      eyebrow: 'Operational Friction',
      title: 'Why Manual Copy-Paste Workflows Break at Scale',
      subtitle:
        'Every time staff manually re-key orders from your website into ERP, CRM, accounting, or shipping tools, delays and reconciliation errors compound.',
    },
    challenges: [
      {
        icon: 'content_copy',
        color: '#2F6BCB',
        title: 'Hours Lost Re-Keying Invoices & Leads',
        description:
          'Sales, finance, and operations teams spend hours exporting CSVs and typing the same customer records across 4–5 separate platforms.',
      },
      {
        icon: 'sync_problem',
        color: '#2E7D55',
        title: 'Inventory & Ledger Mismatches',
        description:
          'When e-commerce, field apps, and accounting software fall out of sync, teams sell out-of-stock batches or chase already-paid invoices.',
      },
      {
        icon: 'api',
        color: '#0a5bbe',
        title: 'Fragile No-Code Zaps Breaking Silently',
        description:
          'Brittle no-code scripts fail under high volume, hit rate limits, or lack complex financial validation and rollback logic.',
      },
      {
        icon: 'mark_email_unread',
        color: '#0E1A33',
        title: 'Slow Lead Follow-Up Across Channels',
        description:
          'Website inquiries, WhatsApp messages, and ad leads sit unrouted in shared inboxes instead of triggering instant CRM assignment and quotes.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Integration & Automation Scope',
      title: 'Connected Systems Built for Mission-Critical Accuracy',
      subtitle:
        'We engineer fault-tolerant API bridges and intelligent automation pipelines across cloud SaaS and on-premise enterprise software.',
    },
    deliverables: [
      {
        icon: 'account_tree',
        badge: 'ERP & Accounting',
        title: 'SAP, Zoho, QuickBooks & Custom ERP Sync',
        description:
          'Automated bidirectional voucher, ledger, stock item, and tax invoice syncing between on-premise ERP/accounting systems and cloud portals.',
      },
      {
        icon: 'hub',
        badge: 'Custom Middleware',
        title: 'REST, GraphQL & Webhook Orchestration',
        description:
          'Clean middleware services bridging CRMs (HubSpot, Salesforce, Zoho), payment gateways (Stripe, Razorpay), and shipping/logistics APIs.',
      },
      {
        icon: 'chat',
        badge: 'Marketing & Sales Ops',
        title: 'Lead Routing, WhatsApp & Email Automation',
        description:
          'Instant lead enrichment from web forms and Google/Meta ads into your CRM with automated WhatsApp confirmations and follow-up triggers.',
      },
      {
        icon: 'document_scanner',
        badge: 'AI Document Pipelines',
        title: 'PDF Invoice, Lab Cert & PO Extraction',
        description:
          'Automated vision/OCR pipelines that parse incoming supplier PDFs, export lab reports, or purchase orders directly into structured database rows.',
      },
      {
        icon: 'lock_clock',
        badge: 'Resilient Queues',
        title: 'Event Queues, Retries & Reconciliation',
        description:
          'Message queues with dead-letter recovery, rate-limit throttling, and daily reconciliation alerts guaranteeing zero silent failures.',
      },
      {
        icon: 'api',
        badge: 'Partner APIs',
        title: 'Public & B2B Partner API Gateways',
        description:
          'Secure, documented API endpoints with OAuth2/API-key auth so your enterprise customers and distributors can integrate directly.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'Multi-Branch Distribution & ERP',
        accent: '#004f2c',
        icon: 'sync_alt',
        solution: 'Automated ERP-to-Web & Dealer Portal Sync',
        impact: 'Achieves sub-second ledger reconciliation and pushes online dealer orders directly into branch accounting.',
      },
      {
        sector: 'Seafood & Agro Exporters',
        accent: '#2F6BCB',
        icon: 'inventory',
        solution: 'Automated Lab Certificate Extraction & Proforma Pipelines',
        impact: 'Extracts batch quality metrics from PDFs and triggers instant buyer compliance packets and shipment notifications.',
      },
      {
        sector: 'Hospitals & Clinics',
        accent: '#2E7D55',
        icon: 'event_available',
        solution: 'HMS, Lab Equipment & WhatsApp Patient Notification Pipelines',
        impact: 'Sends automated appointment confirmations and encrypted diagnostic report links the moment lab checks finalize.',
      },
      {
        sector: 'Digital Marketing & High-Volume Sales',
        accent: '#0a5bbe',
        icon: 'ads_click',
        solution: 'Ad Lead Capture -> CRM -> Instant Quote Automation',
        impact: 'Routes Google & LinkedIn campaign leads to the right specialist within seconds with conversion tracking events.',
      },
    ],
    techStack: [
      { category: 'Integration Runtime', items: ['Node.js Workers', 'Python FastAPI', 'Go Microservices', 'REST & GraphQL'] },
      { category: 'Queues & Events', items: ['Redis / BullMQ', 'Apache Kafka', 'RabbitMQ', 'AWS SQS / PubSub'] },
      { category: 'Enterprise Connectors', items: ['SAP / ERP APIs', 'Stripe / Razorpay', 'HubSpot / Zoho / Salesforce', 'WhatsApp Business API'] },
      { category: 'AI & Parsing', items: ['Vision OCR Pipelines', 'Structured LLM Extraction', 'Schema Validation (Zod)', 'Audit Dashboards'] },
    ],
    faqs: [
      {
        question: 'Can you connect our website directly to our accounting or ERP system?',
        answer:
          'Yes. Even if your office software runs on a local server, we build a safe automatic bridge so bills, stock counts, and customer balances sync automatically with your website.',
      },
      {
        question: 'What happens if one app or the internet goes down for a few minutes?',
        answer:
          'Nothing gets lost or typed twice. Our system safely holds every order or inquiry in line and delivers it automatically as soon as the connection comes back.',
      },
      {
        question: 'How is this better than simple no-code automation tools?',
        answer:
          'Basic tools break easily when order volume grows or charge high monthly fees per task. Our custom connection runs reliably 24/7 with full financial checks and no monthly tool markups.',
      },
      {
        question: 'Can data move both ways between two software platforms?',
        answer:
          'Yes. Sales, orders, and inventory updates created in one tool post straight into your second platform, while payments and ledger updates sync back automatically.',
      },
    ],
  },
  erpnextService,
  {
    slug: 'web-design-development',
    order: '08',
    bannerMetric: { label: 'DESIGN + BUILD', value: 'RESPONSIVE WEB' },
    name: 'Web Design & Development',
    shortDesc:
      'Clean, fast business websites designed around your brand, mobile experience, and lead generation.',
    icon: 'design_services',
    meta: {
      title: 'Web Design Mangalore & Mangaluru | Web Design & Development | Atherminds',
      description:
        'Looking for web design in Mangalore (Mangaluru), Karnataka? Atherminds designs and builds fast, responsive, SEO-ready business websites focused on clarity and enquiries.',
      keywords: [
        'Web Design Mangalore',
        'Web Design Mangaluru',
        'Web Development Company Mangalore',
        'Website Designers in Mangalore',
        'Web Design and Development',
        'Responsive Web Design Karnataka',
        'Next.js Website Design',
        'Landing Page Design',
        'Website Redesign Services',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 08 • Web Design & Development',
      headlineBefore: 'Websites Designed to ',
      headlineHighlight: 'Look Sharp & Convert.',
      subheadline:
        'Stand out with a fast, mobile-first business website tailored to your brand—engineered for clear navigation, accessible typography, and effortless enquiry capture.',
      primaryCta: 'Start a Website Project',
      trustSignals: [
        { icon: 'devices', color: '#2F6BCB', text: 'Mobile-First Responsive Design' },
        { icon: 'speed', color: '#2E7D55', text: 'Fast Page Loads & Clean Code' },
        { icon: 'verified', color: '#0E1A33', text: '100% Owned by Your Business' },
      ],
      scorecardTitle: 'Website Delivery Focus',
      metrics: [
        { value: 'Responsive', label: 'Phone to Desktop', color: '#0E1A33' },
        { value: 'SEO-Ready', label: 'Clean Structure', color: '#2F6BCB' },
        { value: 'Accessible', label: 'WCAG AA Contrast', color: '#2E7D55' },
        { value: '100%', label: 'Source Code Owned', color: '#3c4459' },
      ],
      scorecardNote:
        'Every website ships with semantic HTML, metadata, sitemap, analytics readiness, and full ownership of the code and hosting.',
    },
    challengesHeader: {
      eyebrow: 'Why Upgrade Your Website',
      title: 'Fix the Issues That Drive Visitors Away',
      subtitle:
        'Most visitors decide within seconds whether your business feels credible. Outdated templates, slow pages, and confusing layouts quietly cost you enquiries.',
    },
    challenges: [
      {
        icon: 'web_asset_off',
        color: '#2F6BCB',
        title: 'Outdated Look That Weakens First Impressions',
        description:
          'Generic, cluttered templates make established businesses look smaller than they are and fail to highlight what sets your offer apart.',
      },
      {
        icon: 'signal_wifi_bad',
        color: '#2E7D55',
        title: 'Slow Loading on Mobile Networks',
        description:
          'Heavy page builders, oversized images, and bloated plugins frustrate mobile visitors and hurt both engagement and search visibility.',
      },
      {
        icon: 'group_off',
        color: '#0a5bbe',
        title: 'Confusing Navigation & Low Enquiries',
        description:
          'When calls to action are buried and service pages lack clear structure, qualified visitors leave without reaching out.',
      },
      {
        icon: 'lock_open',
        color: '#0E1A33',
        title: 'Hard-to-Update & Locked-In Builders',
        description:
          'Rigid drag-and-drop platforms make simple edits brittle and lock your content behind recurring vendor fees.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Web Design & Build Scope',
      title: 'Everything Needed to Launch a Modern Website',
      subtitle:
        'We handle visual design, responsive front-end engineering, technical SEO foundations, and deployment under one roof.',
    },
    deliverables: [
      {
        icon: 'palette',
        badge: 'UI & Brand Design',
        title: 'Custom Layouts & Visual Direction',
        description:
          'Purpose-built page designs using clear typography, balanced spacing, and accessible color palettes aligned with your brand identity.',
      },
      {
        icon: 'devices',
        badge: 'Responsive Build',
        title: 'Mobile, Tablet & Desktop Engineering',
        description:
          'Pixel-clean layouts tested across common screen sizes so menus, forms, and visuals feel effortless on every device.',
      },
      {
        icon: 'code',
        badge: 'Performance',
        title: 'Modern, Lightweight Codebase',
        description:
          'Built with Next.js and clean CSS for crisp rendering, optimized images, and minimal JavaScript overhead.',
      },
      {
        icon: 'travel_explore',
        badge: 'Search Foundations',
        title: 'SEO-Friendly Structure & Schema',
        description:
          'Clean heading hierarchy, OpenGraph previews, XML sitemaps, canonical URLs, and structured data wired from day one.',
      },
      {
        icon: 'ads_click',
        badge: 'Lead Capture',
        title: 'Enquiry Forms & Direct Contact Flows',
        description:
          'Clear call-to-action placement, validated contact forms, email routing, and optional WhatsApp or CRM integration.',
      },
      {
        icon: 'cloud_done',
        badge: 'Launch & Handover',
        title: 'Hosting Setup, SSL & Analytics',
        description:
          'Deployment to your own domain and cloud account with HTTPS, redirects, and clean handover documentation.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'B2B & Service Companies',
        accent: '#2F6BCB',
        icon: 'work',
        solution: 'Clear Service Hubs & Lead-Ready Company Sites',
        impact: 'Helps prospective clients quickly understand what you do, review your capabilities, and book a consultation.',
      },
      {
        sector: 'Clinics & Professional Practices',
        accent: '#2E7D55',
        icon: 'medical_services',
        solution: 'Accessible, Trust-First Information Websites',
        impact: 'Makes services, credentials, timings, and appointment enquiries easy to find on mobile phones.',
      },
      {
        sector: 'Retail & D2C Brands',
        accent: '#0a5bbe',
        icon: 'storefront',
        solution: 'Fast Product Showcases & Campaign Landing Pages',
        impact: 'Presents catalogs cleanly and connects marketing campaigns directly to focused landing pages.',
      },
      {
        sector: 'Startups & New Launches',
        accent: '#0E1A33',
        icon: 'rocket_launch',
        solution: 'Polished Marketing Sites Ready to Grow',
        impact: 'Gives early teams a sharp web presence that expands cleanly as new products and case studies launch.',
      },
    ],
    techStack: [
      { category: 'Design & Prototyping', items: ['Figma', 'Wireframes & User Flows', 'Design Systems', 'WCAG AA Contrast'] },
      { category: 'Frontend Build', items: ['Next.js', 'React', 'Tailwind CSS', 'Optimized Images'] },
      { category: 'SEO & Analytics', items: ['Semantic HTML', 'Structured Data (JSON-LD)', 'XML Sitemap', 'Analytics Setup'] },
      { category: 'Hosting & Forms', items: ['Cloud Deployment', 'SSL & Domain Setup', 'Contact API Routing', 'Redirects & QA'] },
    ],
    // TODO(owner): confirm FAQs and typical timelines
    faqs: [
      {
        question: 'Do you provide web design in Mangalore (Mangaluru) in person?',
        answer:
          'Yes. Our studio is located at Milestone 25, Balmatta, Mangaluru, Karnataka, and we work with businesses across Mangalore as well as remotely across India and globally.',
      },
      {
        question: 'Can you redesign our existing website without losing our search rankings?',
        answer:
          'Yes. We map existing URLs, preserve important page content, set up clean 301 redirects for any changed paths, and carry forward metadata and sitemaps during launch.',
      },
      {
        question: 'Will the website work properly on mobile phones and tablets?',
        answer:
          'Every site is built mobile-first and checked across phone, tablet, and desktop widths so text stays readable, buttons stay easy to tap, and nothing overflows.',
      },
      {
        question: 'Do we own the design files and website source code?',
        answer:
          'Yes. Your business receives full ownership of the codebase, assets, domain configuration, and hosting setup—no proprietary lock-in.',
      },
      {
        question: 'Can you connect contact forms to our email, WhatsApp, or CRM?',
        answer:
          'Yes. We wire validated enquiry forms directly to your business email, WhatsApp chat link, or CRM/ERP workflow so no lead gets missed.',
      },
    ],
  },
  {
    slug: 'digital-marketing',
    order: '09',
    bannerMetric: { label: 'FOCUS', value: 'GROWTH & LEADS' },
    name: 'Digital Marketing',
    shortDesc:
      'Targeted campaigns across search, social, and content built to bring relevant traffic and enquiries.',
    icon: 'campaign',
    meta: {
      title: 'Digital Marketing Services | Search, Social & Lead Campaigns | Atherminds',
      description:
        'Plan, run, and measure digital marketing campaigns across Google Ads, social media, content, and conversion landing pages focused on real business enquiries.',
      keywords: [
        'Digital Marketing Services',
        'Performance Marketing',
        'Google Ads Management',
        'Social Media Marketing',
        'Lead Generation Campaigns',
        'Content Marketing Strategy',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 09 • Digital Marketing',
      headlineBefore: 'Digital Campaigns Built Around ',
      headlineHighlight: 'Qualified Enquiries.',
      subheadline:
        'Reach the right audience across search and social channels with clear messaging, focused landing pages, and transparent reporting tied to real leads—not vanity impressions.',
      primaryCta: 'Plan a Campaign',
      trustSignals: [
        { icon: 'ads_click', color: '#2F6BCB', text: 'Search & Social Campaign Management' },
        { icon: 'analytics', color: '#2E7D55', text: 'Clear Conversion Tracking & Reporting' },
        { icon: 'security', color: '#0E1A33', text: 'Your Own Ad Accounts & Data' },
      ],
      scorecardTitle: 'Campaign Principles',
      metrics: [
        { value: 'Owned', label: 'Your Ad Accounts', color: '#0E1A33' },
        { value: 'Tracked', label: 'End-to-End Events', color: '#2F6BCB' },
        { value: 'Focused', label: 'Landing Pages', color: '#2E7D55' },
        { value: 'Monthly', label: 'Plain-English Reports', color: '#3c4459' },
      ],
      scorecardNote:
        'All campaigns run directly inside your own ad and analytics accounts so spend, creative assets, and audience data stay 100% under your control.',
    },
    challengesHeader: {
      eyebrow: 'Why Campaigns Stall',
      title: 'Stop Spending Budget Without Knowing What Works',
      subtitle:
        'Unfocused targeting, mismatched landing pages, and missing tracking quickly drain marketing budgets without delivering steady sales enquiries.',
    },
    challenges: [
      {
        icon: 'money_off',
        color: '#2F6BCB',
        title: 'Ad Spend Going to Irrelevant Clicks',
        description:
          'Broad keywords, vague audiences, and missing negative filters pull in traffic that is unlikely to enquire or buy.',
      },
      {
        icon: 'web_asset_off',
        color: '#2E7D55',
        title: 'Ads Sending Visitors to Generic Pages',
        description:
          'Dropping paid visitors onto a crowded homepage instead of a tailored offer page leads to quick exits and wasted spend.',
      },
      {
        icon: 'analytics',
        color: '#0a5bbe',
        title: 'Unclear Tracking & Vanity Reports',
        description:
          'Reports focused on clicks and impressions alone make it hard to tell which campaigns actually generate calls or form submissions.',
      },
      {
        icon: 'warning',
        color: '#0E1A33',
        title: 'Inconsistent Messaging Across Channels',
        description:
          'Disconnected social posts, ads, and website copy confuse prospective customers and slow down trust-building.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'Digital Marketing Scope',
      title: 'Practical Channels Managed With Clear Accountability',
      subtitle:
        'We combine campaign strategy, creative coordination, landing pages, and analytics so every channel pulls in the same direction.',
    },
    deliverables: [
      {
        icon: 'ads_click',
        badge: 'Paid Search',
        title: 'Search Ads Setup & Optimization',
        description:
          'Keyword research, ad copy variations, negative keyword hygiene, and ongoing bid/budget refinement inside your Google Ads account.',
      },
      {
        icon: 'campaign',
        badge: 'Social Media',
        title: 'Paid & Organic Social Campaigns',
        description:
          'Audience targeting, content calendars, campaign creatives coordination, and retargeting across relevant social platforms.',
      },
      {
        icon: 'dashboard_customize',
        badge: 'Conversion Pages',
        title: 'Campaign Landing Pages',
        description:
          'Fast, focused pages matched directly to each campaign message to turn visitors into enquiries and calls.',
      },
      {
        icon: 'auto_stories',
        badge: 'Content Strategy',
        title: 'Brand & Educational Content Planning',
        description:
          'Topic plans, service explainers, and campaign messaging aligned to questions your prospective buyers actually ask.',
      },
      {
        icon: 'mail',
        badge: 'Retention',
        title: 'Email & Lead Follow-Up Flows',
        description:
          'Structured welcome sequences, newsletter campaigns, and follow-up reminders connected to your enquiry forms.',
      },
      {
        icon: 'query_stats',
        badge: 'Measurement',
        title: 'Conversion Tracking & Monthly Reviews',
        description:
          'Clean event setup for form fills, calls, and WhatsApp clicks paired with straightforward monthly performance summaries.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'B2B Services & Agencies',
        accent: '#2F6BCB',
        icon: 'work',
        solution: 'High-Intent Search & LinkedIn Outreach Support',
        impact: 'Focuses budget on decision-makers actively researching solutions rather than broad browsing traffic.',
      },
      {
        sector: 'Local & Multi-Branch Businesses',
        accent: '#2E7D55',
        icon: 'domain',
        solution: 'Location-Targeted Ads & Enquiry Funnels',
        impact: 'Connects nearby searchers straight to call, direction, WhatsApp, or booking actions.',
      },
      {
        sector: 'E-Commerce & Product Brands',
        accent: '#0a5bbe',
        icon: 'shopping_bag',
        solution: 'Full-Funnel Product & Retargeting Campaigns',
        impact: 'Coordinates awareness ads, product landing pages, and follow-up campaigns to keep your brand top of mind.',
      },
      {
        sector: 'Education & Healthcare',
        accent: '#0E1A33',
        icon: 'school',
        solution: 'Seasonal Intake & Awareness Campaigns',
        impact: 'Supports admissions, consultations, and awareness drives with clear, mobile-friendly enquiry paths.',
      },
    ],
    techStack: [
      { category: 'Advertising Platforms', items: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'YouTube Ads'] },
      { category: 'Analytics & Tracking', items: ['Google Analytics 4', 'Google Tag Manager', 'UTM Frameworks', 'Conversion Events'] },
      { category: 'Landing Pages', items: ['Next.js Landing Pages', 'A/B Copy Variants', 'Form Validation', 'CRM/Email Handoff'] },
      { category: 'Reporting & Content', items: ['Content Calendars', 'Email Campaigns', 'Monthly Performance Docs', 'Funnel Audits'] },
    ],
    // TODO(owner): confirm FAQs, budgets, and channel mix
    faqs: [
      {
        question: 'Do we pay ad spend directly to Google or Meta?',
        answer:
          'Yes. All campaigns run inside your own ad accounts with your own billing method, so you always have full visibility into spend and invoices.',
      },
      {
        question: 'How do you track whether campaigns are producing real enquiries?',
        answer:
          'Before launching, we configure conversion tracking for form submissions, phone link clicks, and WhatsApp taps so reporting focuses on actual enquiries rather than clicks alone.',
      },
      {
        question: 'Do you build dedicated landing pages for campaigns?',
        answer:
          'Yes. Because we also design and build websites in-house, we can launch fast landing pages tailored to each ad group and offer.',
      },
      {
        question: 'Can we start with one channel and expand later?',
        answer:
          'Yes. Many teams start with high-intent search ads or a single social campaign, validate what converts best, and then expand into additional channels.',
      },
    ],
  },
  {
    slug: 'seo',
    order: '10',
    bannerMetric: { label: 'VISIBILITY', value: 'TECHNICAL + CONTENT' },
    name: 'SEO',
    shortDesc:
      'Technical fixes, on-page structure, and content planning to improve organic search visibility over time.',
    icon: 'travel_explore',
    meta: {
      title: 'SEO Services | Technical, On-Page & Local Search | Atherminds',
      description:
        'Improve organic search visibility with technical SEO audits, on-page optimization, structured data, local SEO, and content roadmaps engineered for sustainable growth.',
      keywords: [
        'SEO Services',
        'Technical SEO Audit',
        'On-Page SEO',
        'Local SEO',
        'Search Engine Optimization',
        'Schema Markup',
        'Atherminds',
      ],
    },
    hero: {
      badge: 'Expertise 10 • SEO',
      headlineBefore: 'Search Engine Optimization Built on ',
      headlineHighlight: 'Clean Technical Foundations.',
      subheadline:
        'Help prospective customers find you naturally with thorough technical audits, clear on-page structure, structured data, and practical content plans—without spammy shortcuts.',
      primaryCta: 'Request an SEO Audit',
      trustSignals: [
        { icon: 'manage_search', color: '#2F6BCB', text: 'Technical & On-Page Audits' },
        { icon: 'speed', color: '#2E7D55', text: 'Core Web Vitals & Speed Focus' },
        { icon: 'verified', color: '#0E1A33', text: 'White-Hat, Sustainable Practices' },
      ],
      scorecardTitle: 'SEO Delivery Standard',
      metrics: [
        { value: 'Technical', label: 'Crawl & Indexing', color: '#0E1A33' },
        { value: 'On-Page', label: 'Titles & Structure', color: '#2F6BCB' },
        { value: 'Schema', label: 'Rich JSON-LD Markup', color: '#2E7D55' },
        { value: 'Transparent', label: 'Search Console Tracking', color: '#3c4459' },
      ],
      scorecardNote:
        'We follow search engine guidelines strictly—fixing crawlability, speed, and relevance first so gains are built to last.',
    },
    challengesHeader: {
      eyebrow: 'Why Pages Stay Hidden',
      title: 'Fix Technical & Content Gaps Holding Back Organic Search',
      subtitle:
        'Great services often stay invisible in search results because of crawl errors, slow pages, thin copy, or unclear page hierarchy.',
    },
    challenges: [
      {
        icon: 'search_off',
        color: '#2F6BCB',
        title: 'Indexing, Redirect & Crawl Errors',
        description:
          'Broken links, duplicate URLs, missing canonical tags, and messy sitemaps stop search engines from indexing your key pages properly.',
      },
      {
        icon: 'speed',
        color: '#2E7D55',
        title: 'Slow Page Experience & Mobile Issues',
        description:
          'Layout shifts, unoptimized images, and slow server responses frustrate users and hold back organic visibility.',
      },
      {
        icon: 'edit',
        color: '#0a5bbe',
        title: 'Unclear Headings, Metadata & Content Gaps',
        description:
          'Pages without focused keywords, descriptive titles, or clear answers fail to match what prospective buyers actually search for.',
      },
      {
        icon: 'warning',
        color: '#0E1A33',
        title: 'Missing Local & Structured Signals',
        description:
          'Incomplete business profiles, inconsistent contact details, and missing schema markup reduce visibility for relevant local and service searches.',
      },
    ],
    deliverablesHeader: {
      eyebrow: 'SEO Scope',
      title: 'Practical Optimization Across Code, Content & Local Search',
      subtitle:
        'Because our team builds websites directly, we can both diagnose SEO issues and implement technical fixes cleanly in code.',
    },
    deliverables: [
      {
        icon: 'manage_search',
        badge: 'Technical SEO',
        title: 'Crawl, Indexing & Site Health Audits',
        description:
          'Reviews of robots.txt, XML sitemaps, canonical tags, redirect chains, broken links, and Search Console coverage issues.',
      },
      {
        icon: 'code',
        badge: 'On-Page Optimization',
        title: 'Titles, Headings & Internal Linking',
        description:
          'Clear meta titles, descriptions, semantic heading hierarchy, alt text, and internal links connecting related service pages.',
      },
      {
        icon: 'hub',
        badge: 'Structured Data',
        title: 'JSON-LD Schema Implementation',
        description:
          'Clean Organization, Service, Breadcrumb, and FAQ schema markup so search engines understand your pages accurately.',
      },
      {
        icon: 'speed',
        badge: 'Performance',
        title: 'Core Web Vitals & Mobile Tuning',
        description:
          'Targeted improvements for image sizing, font loading, script weight, and layout stability across mobile and desktop.',
      },
      {
        icon: 'domain',
        badge: 'Local Search',
        title: 'Local SEO & Business Profile Alignment',
        description:
          'Consistent name, address, and phone details across your site and local profile setup for region-specific searches.',
      },
      {
        icon: 'auto_stories',
        badge: 'Content & Reporting',
        title: 'Keyword Mapping & Monthly Progress',
        description:
          'Search-intent topic plans tied to your services, paired with clear Search Console trend reports and next-step priorities.',
      },
    ],
    industryOutcomes: [
      {
        sector: 'Service & Consulting Firms',
        accent: '#2F6BCB',
        icon: 'work',
        solution: 'Focused Service Pages & FAQ Search Coverage',
        impact: 'Structures pages around the specific problems and questions buyers search before reaching out.',
      },
      {
        sector: 'Local Businesses & Clinics',
        accent: '#2E7D55',
        icon: 'domain',
        solution: 'Local Profile & On-Site Contact Signals',
        impact: 'Helps nearby customers discover accurate services, hours, and contact options in search.',
      },
      {
        sector: 'E-Commerce & Catalog Sites',
        accent: '#0a5bbe',
        icon: 'shopping_bag',
        solution: 'Clean Category Structure & Product Schema',
        impact: 'Prevents duplicate-page clutter and improves how category and product pages are crawled.',
      },
      {
        sector: 'SaaS & Product Companies',
        accent: '#0E1A33',
        icon: 'rocket_launch',
        solution: 'Technical Foundations & Content Architecture',
        impact: 'Pairs fast marketing pages with scalable blog/resource templates as organic content expands.',
      },
    ],
    techStack: [
      { category: 'Search Tooling', items: ['Google Search Console', 'Google Analytics 4', 'XML Sitemaps', 'Robots.txt Rules'] },
      { category: 'Technical Fixes', items: ['Canonical Tags', '301 Redirect Maps', 'Core Web Vitals', 'Image & Font Optimization'] },
      { category: 'Structured Data', items: ['Organization Schema', 'Service Schema', 'FAQ Schema', 'Breadcrumb Schema'] },
      { category: 'Content & Local', items: ['Keyword & Intent Maps', 'On-Page Copy Reviews', 'Internal Linking', 'Local Profile Hygiene'] },
    ],
    // TODO(owner): confirm FAQs and reporting cadence
    faqs: [
      {
        question: 'Can you guarantee a #1 ranking on Google?',
        answer:
          'No honest agency can guarantee specific rankings because search algorithms change constantly. We focus on technical health, fast pages, clean structure, and relevant content that steadily improves visibility.',
      },
      {
        question: 'How long does SEO typically take to show progress?',
        answer:
          'Technical fixes and indexing cleanups show up quickly in Search Console, while meaningful organic traffic growth generally builds gradually over several months of consistent optimization and content work.',
      },
      {
        question: 'Do you implement the technical fixes directly or only send a PDF report?',
        answer:
          'We can do both. If your website is built on a modern stack like Next.js or React, our engineers can implement metadata, schema, speed, and redirect fixes directly.',
      },
      {
        question: 'Will we have access to our Search Console and analytics data?',
        answer:
          'Yes. Everything is configured inside your company’s own Search Console and analytics properties so you always own the historical data.',
      },
    ],
  },
];

export const servicesMap = Object.fromEntries(servicesList.map((srv) => [srv.slug, srv]));
