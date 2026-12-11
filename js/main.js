/* =========================================================================
   EDIT EVERYTHING HERE
   All text, photos, projects and links live in this one object (SITE).
   You never need to touch the design code below it.

   - profile: name, location, photo, rotating titles, intro, about text,
     education, skill groups.
   - education.year: the only missing fact on the page — replace the
     [CONFIRM: graduation year] marker with your real year, e.g. '2024'.
   - contact: WhatsApp number (digits only, with country code), email,
     GitHub link. An empty link ('') hides its button.
   - expertise: the four cards in the Expertise section.
   - projects: each project has id, name, short, description, tech, links,
     screenshots, modules, problemSolving (4-6 short points) and
     architecture ({ points, diagram, caption }). Diagrams are built by
     the diagram() function further down, keyed by architecture.diagram.
     A project with an empty screenshots list shows a clean
     "Screenshots coming soon" state instead of broken images.
   - Modules only need an "image" if a screenshot exists for them;
     without one the card renders without an image (no broken images).

   Module icons you can use: user, users, shield, briefcase, folder, hammer,
   star, wallet, chat, bell, chart, dashboard, settings, book, calendar,
   clipboard, school, map, mic, headphones, repeat, globe, wifi, layers,
   target, code, cpu, database, flow, truck, file, box, coins, image
   ========================================================================= */
const SITE = {
  profile: {
    name: 'Abdilahi',
    location: 'Based in Nairobi, Kenya',
    photo: 'assets/profile.jpg', // <-- your photo
    titles: ['IT Graduate', 'WordPress Developer', 'AI Software Engineer', 'AI-Assisted Full-Stack Developer'],
    intro:
      'Software developer based in Nairobi, Kenya. I build WordPress plugins and full-stack products ' +
      'with AI-assisted development, from first design to hand-over.',
    education: {
      degree: 'BIT, Amoud University',
      year: '[CONFIRM: graduation year]', // <-- CONFIRM: replace with your graduation year, e.g. '2024'
    },
    about:
      'I am an IT graduate of Amoud University based in Nairobi, Kenya. I build WordPress plugins and websites, ' +
      'and I develop complete products with AI-assisted development: I plan the system, review the generated code, ' +
      'and test the result before it ships. My projects include UNISCO, a hiring and mobile-money platform built ' +
      'for Somaliland; a school management plugin for WordPress; Sema Kenya, a Kenyan Swahili learning platform; ' +
      'and a load-centric accounting and analytics tool for US truck dispatchers. My work covers PHP and Laravel ' +
      'back ends, MySQL data models, and React, Flutter and NestJS applications.',
    skillGroups: [
      { label: 'WordPress & CMS', skills: ['WordPress', 'PHP'] },
      { label: 'Back End & Data', skills: ['Laravel', 'MySQL', 'NestJS'] },
      { label: 'Front End & Mobile', skills: ['JavaScript', 'TypeScript', 'React', 'Flutter'] },
      { label: 'Ways of Working', skills: ['AI-assisted development'] },
    ],
  },

  contact: {
    whatsapp: '252636276247', // with country code, digits only (rendered as +252636276247)
    email: 'cabdallejeesto@gmail.com',
    github: 'https://github.com/ABDULLAAHI-DEVELOPER',
  },

  expertise: [
    {
      icon: 'code',
      title: 'WordPress & Plugin Engineering',
      text: 'Custom plugins built on WordPress core APIs: custom database tables, roles and capabilities, admin screens, shortcodes and REST endpoints. My School CMS plugin runs students, teachers, classes, results and fees for five different roles in one install.',
    },
    {
      icon: 'cpu',
      title: 'AI-Assisted Full-Stack Delivery',
      text: 'I use AI-assisted development to plan, generate and review code. Every change is held to the same standard as hand-written code: a clear specification first, readable code, and tested flows before release. This is how UNISCO, Sema Kenya and the truck accounting tool were built end to end.',
    },
    {
      icon: 'database',
      title: 'Systems Architecture & Data Modelling',
      text: 'Each product starts with its data model: entities, relations, roles, permissions and money flows. I keep back ends layered (client, API, data, integrations) so new features attach without rewrites: NestJS and PostgreSQL for UNISCO, MySQL for Laravel and WordPress work.',
    },
    {
      icon: 'flow',
      title: 'Delivery Process',
      text: 'Understand the problem, design, build, test, hand over. I scope the work from real workflows, keep releases small, and hand over a system with its data model, backups and admin tasks documented.',
    },
  ],

  projects: [
    {
      id: 'unisco',
      name: 'UNISCO',
      short: 'A platform that connects project owners, engineers and verified workers, with staffing and mobile-money payments.',
      description:
        'UNISCO connects project owners, engineers and skilled workers. Owners post projects, positions are staffed with ' +
        'verified workers, and money moves through ZAAD and eDahab mobile money. It has a Flutter mobile app, a React ' +
        'admin portal and a NestJS backend.',
      tech: ['Flutter', 'NestJS', 'TypeScript', 'PostgreSQL', 'React', 'Ant Design', 'AWS S3'],
      github: '', // <-- add a GitHub link if you make the repo public
      demo: '',
      screenshots: [
        'assets/projects/unisco/shot-1.webp', // admin portal dashboard
        'assets/projects/unisco/shot-2.webp', // mobile app: log in, jobs, verified profile
        'assets/projects/unisco/shot-3.webp', // portal: users
        'assets/projects/unisco/shot-4.webp', // portal: projects
        'assets/projects/unisco/shot-5.webp', // portal: verification queue
        'assets/projects/unisco/shot-6.webp', // mobile app: wallet, company profile, disputes (Somali)
        'assets/projects/unisco/shot-7.webp', // portal: withdrawals
      ],
      modules: [
        { icon: 'users', name: 'Accounts and Roles', text: 'Sign-up with phone or email. Separate roles for owners, engineers, workers, companies and admins.', image: 'assets/projects/unisco/module-1.webp' },
        { icon: 'user', name: 'Worker Profiles', text: 'Workers and companies show their photo, business details and verification status.', image: 'assets/projects/unisco/module-2.webp' },
        { icon: 'shield', name: 'Identity Verification', text: 'Admins check documents in a verification queue and approve trusted workers.', image: 'assets/projects/unisco/module-3.webp' },
        { icon: 'folder', name: 'Projects and Milestones', text: 'Engineers post projects split into milestones, with clear pay per worker type.', image: 'assets/projects/unisco/module-4.webp' },
        { icon: 'briefcase', name: 'Staffing and Hiring', text: 'Projects list the skills they need, and verified workers apply to fill the positions.', image: 'assets/projects/unisco/module-5.webp' },
        { icon: 'wallet', name: 'Mobile Money Payments', text: 'Owners fund milestones and workers withdraw to ZAAD or eDahab, with admin approval.', image: 'assets/projects/unisco/module-6.webp' },
        { icon: 'shield', name: 'Disputes and Holds', text: 'Problems with a milestone are raised as disputes, and the payment is held until resolved.', image: 'assets/projects/unisco/module-7.webp' },
        { icon: 'bell', name: 'Notifications and Integrations', text: 'WhatsApp sign-up codes, email, push notifications, file storage and payment providers.', image: 'assets/projects/unisco/module-8.webp' },
        { icon: 'dashboard', name: 'Admin Dashboard', text: 'One screen showing what needs attention: withdrawals, verifications, disputes and more.', image: 'assets/projects/unisco/module-9.webp' },
        { icon: 'hammer', name: 'Worker Types and Rates', text: 'Admins set worker types (like Kuuli and Wastaad) and their standard daily rates.', image: 'assets/projects/unisco/module-10.webp' },
      ],
      problemSolving: [
        'The problem: hiring for project work ran on informal networks, so owners had no way to check who they were hiring. The platform adds an admin-run verification queue where documents are checked before a worker counts as verified.',
        'The constraints: payments run on ZAAD and eDahab mobile money rather than cards, workers use phones rather than office computers, and every payout needs a record an admin can review.',
        'Key decision: milestones hold the money. An owner funds a milestone, the payment is held while the work runs, and the worker withdraws only after approval.',
        'Key decision: disputes freeze the held payment until an admin resolves them, so neither side can move the money mid-conflict.',
        'Key decision: admins define worker types (like Kuuli and Wastaad) with standard daily rates, so pricing stays consistent across projects.',
        'The result: verification, staffing, milestone payments, disputes and withdrawals run in one system, and the admin dashboard shows everything that needs attention.',
      ],
      architecture: {
        points: [
          'Clients: a Flutter mobile app for workers and companies, and a React admin portal (Ant Design) for the operations team.',
          'API: one NestJS service in TypeScript serves both clients; accounts sign in with phone or email.',
          'Data: PostgreSQL holds accounts, projects, milestones, staffing, payments and disputes.',
          'Integrations: ZAAD and eDahab for money in and out, WhatsApp for sign-up codes, email and push for notifications, AWS S3 for document and file storage.',
          'Roles: owners, engineers, workers, companies and admins each get their own permissions inside the same system.',
          'Trade-off: withdrawals pass through admin approval, which adds oversight on every payout at the cost of a manual step.',
        ],
        diagram: 'unisco',
        caption: 'UNISCO layers: Flutter and React clients, one NestJS API, PostgreSQL, and payment, messaging and storage integrations.',
      },
    },
    {
      id: 'school-cms',
      name: 'School CMS Plugin',
      short: 'A WordPress plugin that runs a whole school: students, teachers, classes, results, fees and more.',
      description:
        'SchoolCore CMS is a complete school management system built as a WordPress plugin. Administrators, teachers, ' +
        'parents, students and cashiers each get their own dashboard to manage classes, timetables, attendance, ' +
        'results, assignments, announcements, reports and school fees.',
      tech: ['WordPress', 'PHP', 'MySQL', 'JavaScript'],
      github: '',
      demo: '',
      screenshots: [
        'assets/projects/school-cms/shot-3.webp', // classes
        'assets/projects/school-cms/shot-2.webp', // students
        'assets/projects/school-cms/shot-4.webp', // timetable
        'assets/projects/school-cms/shot-5.webp', // finance
        'assets/projects/school-cms/shot-6.webp', // teachers
        'assets/projects/school-cms/shot-1.webp', // dashboard overview
      ],
      modules: [
        { icon: 'users', name: 'Students', text: 'Register students, search them and import many at once from a CSV file.', image: 'assets/projects/school-cms/module-1.webp' },
        { icon: 'user', name: 'Teachers', text: 'Teacher accounts with subject assignments, password resets and suspension.', image: 'assets/projects/school-cms/module-2.webp' },
        { icon: 'layers', name: 'Classes', text: 'Every class with its students, subjects and academic year at a glance.', image: 'assets/projects/school-cms/module-3.webp' },
        { icon: 'book', name: 'Subjects', text: 'Set the subjects taught in each grade and copy them to other grades.', image: 'assets/projects/school-cms/module-4.webp' },
        { icon: 'calendar', name: 'Timetable', text: 'School sessions and a weekly timetable for every class and teacher.', image: 'assets/projects/school-cms/module-5.webp' },
        { icon: 'clipboard', name: 'Attendance', text: 'Daily attendance by class and date, with a full attendance history.', image: 'assets/projects/school-cms/module-6.webp' },
        { icon: 'target', name: 'Results', text: 'Upload class results and view or correct them by class and exam.', image: 'assets/projects/school-cms/module-7.webp' },
        { icon: 'chart', name: 'Performance', text: 'Compare performance by year, grade and class.', image: 'assets/projects/school-cms/module-8.webp' },
        { icon: 'folder', name: 'Assignments', text: 'Teachers post assignments and track them per class.', image: 'assets/projects/school-cms/module-9.webp' },
        { icon: 'bell', name: 'Announcements', text: 'Publish announcements to students, parents and staff.', image: 'assets/projects/school-cms/module-10.webp' },
        { icon: 'chart', name: 'Reports', text: 'Run reports such as attendance summaries for any date range.', image: 'assets/projects/school-cms/module-11.webp' },
        { icon: 'wallet', name: 'Finance', text: 'Monthly fees, payments, unpaid balances and a class payment overview for cashiers.', image: 'assets/projects/school-cms/module-12.webp' },
        { icon: 'settings', name: 'Branding and Settings', text: 'School name, colours and logo, plus system settings.', image: 'assets/projects/school-cms/module-13.webp' },
      ],
      problemSolving: [
        'The problem: a school needs attendance, results, timetables and fees in one system, and five very different roles need different views of the same data.',
        'The constraint: it runs as a WordPress plugin, so the stack stays PHP and MySQL and school data lives in the school\u2019s own WordPress database.',
        'Key decision: each role gets its own dashboard. Administrators, teachers, parents, students and cashiers do not see each other\u2019s screens.',
        'Key decision: students, attendance, results and fees get structured storage instead of generic WordPress posts, so attendance-by-date and fee-balance queries stay simple.',
        'Key decision: bulk student registration works through CSV import, because registering students one by one does not scale for a school.',
        'The result: one plugin covers registration, classes, attendance, results, assignments, announcements, reports and fees, with a finance view built for cashiers.',
      ],
      architecture: {
        points: [
          'Client: WordPress admin screens and front-end views, with JavaScript for interactive lists and forms.',
          'Application layer: the plugin hooks into WordPress and registers admin pages, roles and capabilities, and its own endpoints.',
          'Data: MySQL tables for students, classes, subjects, timetables, attendance, results, assignments, announcements and fees.',
          'Roles: WordPress accounts map to administrator, teacher, parent, student and cashier, each limited by capabilities.',
          'Trade-off: structured tables are more work than posts and meta, but results and fee balances need queries that generic post storage cannot answer well.',
        ],
        diagram: 'school-cms',
        caption: 'School CMS layers: role dashboards on WordPress admin screens, the PHP plugin, and structured MySQL tables.',
      },
    },
    {
      id: 'sema-kenya',
      name: 'Sema Kenya Platform',
      short: 'A Duolingo-style app for learning Kenyan Swahili, with English and Somali explanations and recorded audio.',
      description:
        'Sema Kenya teaches Kenyan Swahili the way Kenyans speak it, from beginner (A1) to upper intermediate (B2): 32 units, ' +
        '208 lessons and 1,176 words and phrases, with explanations in English or Somali and over 3,000 recorded audio clips.',
      tech: ['React', 'TypeScript', 'Vite', 'PWA', 'Python (audio)', 'GitHub Actions'],
      github: 'https://github.com/ABDULLAAHI-DEVELOPER/sema-kenya',
      demo: 'https://abdullaahi-developer.github.io/sema-kenya/',
      screenshots: [
        'assets/projects/sema-kenya/shot-1.webp', // welcome, learning path, new word
        'assets/projects/sema-kenya/shot-2.webp', // exercise, conversation, story
        'assets/projects/sema-kenya/shot-3.webp', // unit guide, Somali interface, settings
      ],
      modules: [
        { icon: 'map', name: 'Learning Path', text: '32 units in four levels, A1 to B2. Lessons unlock one after another.', image: 'assets/projects/sema-kenya/module-1.webp' },
        { icon: 'target', name: 'Lessons and Exercises', text: 'Word cards, multiple choice, matching, sentence building, typing and fill-the-gap.', image: 'assets/projects/sema-kenya/module-2.webp' },
        { icon: 'headphones', name: 'Recorded Kenyan Audio', text: 'Every word and sentence has a speaker button, with a man and a woman Kenyan voice and a slow mode.', image: 'assets/projects/sema-kenya/module-3.webp' },
        { icon: 'book', name: 'Stories', text: 'Short Kenyan stories, read aloud line by line, with questions after.', image: 'assets/projects/sema-kenya/module-4.webp' },
        { icon: 'chat', name: 'Conversations', text: 'Real-life Kenyan dialogues with a different voice for each speaker.', image: 'assets/projects/sema-kenya/module-5.webp' },
        { icon: 'star', name: 'Goals, XP and Streaks', text: 'Learners pick goals like travel or street Sheng, and earn XP and daily streaks.', image: 'assets/projects/sema-kenya/module-6.webp' },
        { icon: 'globe', name: 'English and Somali', text: 'The whole app works in English or Somali, with Kenyan, Sheng and coastal labels on every word.', image: 'assets/projects/sema-kenya/module-7.webp' },
        { icon: 'school', name: 'Unit Guides and Offline', text: 'Each unit has a guide with culture and grammar tips, and the app keeps working offline.', image: 'assets/projects/sema-kenya/module-8.webp' },
      ],
      problemSolving: [
        'The problem: mainstream Swahili courses teach a generic curriculum. Sema Kenya teaches Kenyan Swahili the way Kenyans speak it, with Kenyan, Sheng and coastal labels on every word.',
        'The constraints: Somali-speaking learners need explanations in their own language, thousands of items need consistent audio, and learners need the app without internet.',
        'Key decision: the whole interface works in English or Somali, so explanations never force learners through English first.',
        'Key decision: Python audio tooling prepares the clips (over 3,000, with a male and a female Kenyan voice plus a slow mode), and GitHub Actions builds and publishes them with the app.',
        'Key decision: the app is a PWA, so lessons, audio and unit guides keep working offline.',
        'The result: 32 units, 208 lessons and 1,176 words and phrases from A1 to B2, published free on GitHub Pages.',
      ],
      architecture: {
        points: [
          'Client: a React and TypeScript single-page app built with Vite and installed as a PWA.',
          'Content: the course is structured data (units, lessons, exercise items) shipped with the app so the whole path works offline.',
          'Audio: Kenyan recordings are prepared with Python tooling and shipped as app assets, with slow-mode playback handled in the player.',
          'Progress: lesson unlock order, XP and streaks are stored on the device.',
          'Delivery: GitHub Actions builds and deploys the static app to GitHub Pages; no server is involved at runtime.',
          'Trade-off: shipping content and audio inside the app makes the download bigger, but keeps every lesson available offline.',
        ],
        diagram: 'sema-kenya',
        caption: 'Sema Kenya pipeline: course data and audio are built by Vite into a static PWA served from GitHub Pages.',
      },
    },
    {
      id: 'truck-accounting',
      name: 'Truck Accounting & Analyzing',
      short: 'A load-centric accounting and analytics tool for US truck dispatchers: one load record drives invoicing, settlements, profit and market analytics.',
      description:
        'Truck Accounting & Analyzing is a load-centric accounting and analytics tool for US truck dispatchers. A load is ' +
        'entered once and everything else derives from it: driver pay, invoices and aging, settlements, expenses, factoring ' +
        'and profit by truck, driver or broker. Market analytics cover lane rates, in/out ratios and diesel prices on an ' +
        'offline US map. It is built with Laravel 11, MySQL, Blade, Tailwind and Alpine.js, packaged with Docker, and was ' +
        'developed with AI assistance.',
      tech: ['Laravel 11', 'MySQL', 'Blade', 'Tailwind', 'Alpine.js', 'Leaflet', 'Docker'],
      github: 'https://github.com/ABDULLAAHI-DEVELOPER/truck-accounting', // <-- TODO: replace with the real repo link when the repository is up
      demo: '',
      screenshots: [
        'assets/projects/truck-accounting/shot-1.webp', // loads table: lane, rate, driver, broker, status
        'assets/projects/truck-accounting/shot-2.webp', // one load detail: money breakdown, accessorials, net margin
        'assets/projects/truck-accounting/shot-3.webp', // drivers with per-driver pay rules (CPM or percentage)
        'assets/projects/truck-accounting/shot-4.webp', // profit report by truck and by driver
        'assets/projects/truck-accounting/shot-5.webp', // market intelligence: diesel price, lane rates, inbound/outbound
        'assets/projects/truck-accounting/shot-6.webp', // rate table and offline US rate map
        'assets/projects/truck-accounting/shot-7.webp', // invoices with aging buckets
        'assets/projects/truck-accounting/shot-8.webp', // broker directory with ratings
        'assets/projects/truck-accounting/shot-9.webp', // control data: demo vs real data, CSV import, JSON backup
      ],
      modules: [
        { icon: 'box', name: 'Loads', text: 'Entered once; invoices, settlements, expenses and reports all derive from the load record.' },
        { icon: 'user', name: 'Drivers and Pay Rules', text: 'Company drivers and owner-operators, each with their own pay rules.' },
        { icon: 'star', name: 'Brokers with Ratings', text: 'Broker directory with ratings, so payment history stays with the broker.' },
        { icon: 'file', name: 'Invoices and Aging', text: 'Invoices generated from loads, with aging to track what is outstanding.' },
        { icon: 'repeat', name: 'Settlements', text: 'Driver settlements calculated from loads and pay rules.' },
        { icon: 'wallet', name: 'Expenses', text: 'Costs recorded against the loads and trucks they belong to.' },
        { icon: 'coins', name: 'Factoring', text: 'Factored invoices tracked alongside direct payments.' },
        { icon: 'chart', name: 'Profit Analytics', text: 'Profit by truck, driver and broker, computed from the same load data.' },
        { icon: 'globe', name: 'Market Analytics', text: 'Lane rates, in/out ratios and diesel prices.' },
        { icon: 'map', name: 'Offline US Map', text: 'Leaflet map with rate, volume and 5-zone modes that works without internet.' },
        { icon: 'database', name: 'Data In and Out', text: 'CSV import, JSON backup, and separate demo and real datasets.' },
      ],
      problemSolving: [
        'The problem: dispatchers repeat the same load across spreadsheets for pay, invoices, expenses and reports, and the copies drift apart until the numbers stop matching.',
        'Key decision: the load record is the single source. A load is entered once, and invoices, settlements, expenses, factoring and profit reports all derive from it.',
        'Key decision: pay rules are per driver, because company drivers and owner-operators are paid differently.',
        'Key decision: brokers carry ratings, so a dispatcher\u2019s history with a broker stays next to the loads that broker brings.',
        'Key decision: the US map works offline in Leaflet with rate, volume and 5-zone modes, so lane checks do not depend on internet access.',
        'The result: one tool covers invoicing and aging, settlements, expenses, factoring and profit by truck, driver or broker, with CSV import and JSON backup keeping the data portable.',
      ],
      architecture: {
        points: [
          'Client: server-rendered Blade pages styled with Tailwind, with Alpine.js for interactive parts and Leaflet for the offline map.',
          'Application: Laravel 11 holds the business logic: load derivation, driver pay rules, invoice aging, settlements, factoring and analytics.',
          'Data: MySQL stores loads, drivers, brokers, invoices, settlements, expenses and factoring records; profit per truck, driver and broker is computed from the same tables.',
          'Integrations: CSV import brings records in, JSON backup exports the full dataset, and the app ships with demo and real datasets.',
          'Deployment: Docker packages the app so it can run on any host.',
          'Trade-off: server-rendered Blade with Alpine keeps the app light and simple to deploy instead of a JavaScript SPA.',
        ],
        diagram: 'truck-accounting',
        caption: 'Truck Accounting layers: Blade + Alpine UI, Laravel 11 domain logic, MySQL, Docker packaging, and CSV/JSON data ports.',
      },
    },
  ],
};

/* =========================================================================
   DESIGN AND BEHAVIOUR CODE (no need to edit below this line)
   ========================================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Small line icons (24x24)
const ICON_PATHS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2.4.6 4 2.3 4 5.2"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  hammer: '<path d="m14 6 4 4M3 21l9-9M12 8l3-3 4 4-3 3z"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  dashboard: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 12l2 2 4-4"/>',
  school: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
  repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v13c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-13"/><path d="M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8"/>',
  flow: '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M6.5 8 10.5 16M17.5 8 13.5 16"/>',
  truck: '<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  coins: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 9.8c0-1 1.1-1.6 2.5-1.6s2.5.6 2.5 1.6-1 1.4-2.5 1.7-2.5.7-2.5 1.7 1.1 1.6 2.5 1.6 2.5-.6 2.5-1.6"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 19 5.5-5.5L15 18l2.5-2.5L21 19"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.4-1.9-1.3-2.3-2.3l1-1-1-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
};
const icon = (name, size = 22) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.layers}</svg>`;

/* ---------- Lightweight architecture diagrams (inline SVG, no image files) ---------- */
function diagram(key) {
  const T = 'text-anchor="middle" font-family="Inter, system-ui, sans-serif"';
  const box = (x, y, w, h, title, lines = [], accent = false) => {
    const stroke = accent ? '#22d3ee' : 'rgba(255,255,255,.30)';
    const fill = accent ? 'rgba(34,211,238,.07)' : 'rgba(255,255,255,.05)';
    const base = y + (lines.length ? 20 : h / 2 + 4);
    const ls = lines
      .map((l, i) => `<text ${T} x="${x + w / 2}" y="${base + 15 + i * 13}" font-size="10.5" fill="#9fb0cf">${esc(l)}</text>`)
      .join('');
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${accent ? 1.6 : 1}"/>` +
      `<text ${T} x="${x + w / 2}" y="${base}" font-size="12" font-weight="600" fill="#dbe4f5">${esc(title)}</text>` +
      ls
    );
  };
  const svg = (w, h, inner) =>
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">` +
    `<defs><marker id="arw-${key}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">` +
    `<path d="M0 0 10 5 0 10z" fill="rgba(34,211,238,.8)"/></marker></defs>${inner}</svg>`;
  const arrow = (x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(34,211,238,.55)" stroke-width="1.5" marker-end="url(#arw-${key})"/>`;

  if (key === 'unisco') {
    return svg(
      560,
      232,
      box(20, 26, 170, 54, 'Flutter app', ['workers and companies']) +
        box(20, 148, 170, 54, 'React admin portal', ['Ant Design']) +
        box(250, 86, 130, 56, 'NestJS API', ['TypeScript'], true) +
        box(420, 26, 120, 54, 'PostgreSQL', ['accounts, projects,', 'milestones, payments']) +
        box(420, 130, 120, 74, 'Integrations', ['ZAAD / eDahab', 'WhatsApp / email', 'push / AWS S3']) +
        arrow(190, 53, 250, 100) +
        arrow(190, 175, 250, 128) +
        arrow(380, 108, 420, 62) +
        arrow(380, 122, 420, 160),
    );
  }
  if (key === 'school-cms') {
    return svg(
      560,
      286,
      box(150, 20, 260, 56, 'Five role dashboards', ['admin - teacher - parent - student - cashier']) +
        box(150, 112, 260, 62, 'WordPress plugin (PHP)', ['admin pages - roles and capabilities', 'AJAX / REST endpoints'], true) +
        box(150, 212, 260, 56, 'MySQL', ['structured tables: students, classes,', 'attendance, results, fees']) +
        arrow(280, 76, 280, 112) +
        arrow(280, 174, 280, 212),
    );
  }
  if (key === 'sema-kenya') {
    return svg(
      560,
      216,
      box(20, 30, 130, 54, 'Course data', ['32 units, 208 lessons']) +
        box(20, 128, 130, 54, 'Audio clips', ['3,000+ Kenyan recordings']) +
        box(215, 78, 130, 56, 'Vite build', ['React + TypeScript PWA'], true) +
        box(400, 62, 140, 88, 'GitHub Pages', ['static hosting', 'works offline as PWA', 'progress on device']) +
        arrow(150, 57, 215, 92) +
        arrow(150, 155, 215, 120) +
        arrow(345, 106, 400, 106),
    );
  }
  if (key === 'truck-accounting') {
    return svg(
      560,
      300,
      box(165, 22, 230, 58, 'Blade + Tailwind + Alpine.js', ['server-rendered UI - Leaflet offline map']) +
        box(165, 118, 230, 66, 'Laravel 11', ['load engine - pay rules', 'invoices - settlements - analytics'], true) +
        box(165, 224, 230, 56, 'MySQL', ['loads, drivers, brokers,', 'invoices, settlements, expenses']) +
        box(20, 124, 110, 54, 'Docker host', ['packaged app']) +
        box(430, 124, 110, 54, 'CSV / JSON', ['import - backup']) +
        arrow(280, 80, 280, 118) +
        arrow(280, 184, 280, 224) +
        arrow(130, 151, 165, 151) +
        arrow(430, 151, 395, 151),
    );
  }
  return svg(560, 120, box(180, 35, 200, 50, 'Diagram', [], true));
}

/* ---------- Fill the page from SITE ---------- */
function renderPage() {
  const p = SITE.profile;
  const edu = p.education;
  const eduLine = `IT graduate, ${edu.degree} \u00b7 ${edu.year}`;

  $('#hero-name').textContent = p.name;
  $('#hero-location').textContent = p.location;
  $('#hero-intro').textContent = p.intro;
  $('#hero-edu').textContent = eduLine;
  $('#hero-photo').src = p.photo;
  $('#hero-photo').alt = `Photo of ${p.name}`;
  $('#intro-letter').textContent = p.name.charAt(0);
  $('#logo').innerHTML = `${esc(p.name.charAt(0))}<span>.</span>`;
  $('#footer-name').textContent = p.name;
  $('#year').textContent = new Date().getFullYear();

  $('#about-edu').textContent = `Education: ${edu.degree} \u00b7 ${edu.year}`;
  $('#about-text').textContent = p.about;
  $('#skill-groups').innerHTML = p.skillGroups
    .map(
      (g) => `
      <div class="skill-group">
        <h3>${esc(g.label)}</h3>
        <div class="chips">${g.skills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      </div>`,
    )
    .join('');

  $('#expertise-grid').innerHTML = SITE.expertise
    .map(
      (e) => `
      <article class="glass expertise-card reveal">
        <span class="expertise-icon">${icon(e.icon, 24)}</span>
        <h3>${esc(e.title)}</h3>
        <p>${esc(e.text)}</p>
      </article>`,
    )
    .join('');

  $('#project-grid').innerHTML = SITE.projects
    .map((pr) => {
      const cover = pr.screenshots.length
        ? `<img src="${esc(pr.screenshots[0])}" alt="${esc(pr.name)} screenshot" width="1600" height="1000" loading="lazy" decoding="async" />`
        : `<div class="cover-empty">${icon(pr.id === 'truck-accounting' ? 'truck' : 'image', 42)}<span>Screenshots coming soon</span></div>`;
      return `
      <button class="glass project-card reveal" data-project="${esc(pr.id)}" aria-label="Open ${esc(pr.name)} details">
        <div class="project-cover">${cover}</div>
        <div class="project-body">
          <h3>${esc(pr.name)}</h3>
          <p>${esc(pr.short)}</p>
          <div class="tags">${pr.tech.slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <div class="project-open">View details <span aria-hidden="true">&rarr;</span></div>
        </div>
      </button>`;
    })
    .join('');

  const c = SITE.contact;
  const links = [
    c.whatsapp && { href: `https://wa.me/${c.whatsapp}`, icon: 'whatsapp', title: 'WhatsApp', sub: `+${c.whatsapp}` },
    c.email && { href: `mailto:${c.email}`, icon: 'mail', title: 'Email', sub: c.email },
    c.github && { href: c.github, icon: 'github', title: 'GitHub', sub: c.github.replace('https://', '') },
  ].filter(Boolean);
  $('#contact-links').innerHTML = links
    .map(
      (l) => `
      <a class="glass contact-link" href="${esc(l.href)}" target="_blank" rel="noopener">
        <span class="icon">${icon(l.icon, 24)}</span>
        <span><strong>${esc(l.title)}</strong><small>${esc(l.sub)}</small></span>
      </a>`,
    )
    .join('');
}

/* ---------- Rotating titles ---------- */
function startTyping() {
  const el = $('#typing');
  const words = SITE.profile.titles;
  if (reduceMotion || !words.length) return void (el.textContent = words[0] || '');
  let w = 0, i = 0, deleting = false;
  const tick = () => {
    const word = words[w];
    i += deleting ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = deleting ? 38 : 80;
    if (!deleting && i === word.length) { deleting = true; delay = 1700; }
    else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 380; }
    setTimeout(tick, delay);
  };
  tick();
}

/* ---------- Fade and slide in on scroll ---------- */
function startReveal() {
  const els = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) return void els.forEach((el) => el.classList.add('in'));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Sticky navbar, active link and mobile menu ---------- */
function startNav() {
  const nav = $('#nav');
  const links = [...document.querySelectorAll('#nav-links a')];
  const menuBtn = $('#menu-btn');
  const closeMenu = () => { menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); $('#nav-links').classList.remove('open'); };
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 16);
    let current = '';
    for (const a of links) {
      const sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.getBoundingClientRect().top < window.innerHeight * 0.4) current = a.getAttribute('href');
    }
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('#nav-links').classList.toggle('open', open);
  });
  links.forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#nav-links').classList.contains('open')) closeMenu(); });
}

/* ---------- Faint background particles (desktop only, very slow) ---------- */
function startParticles() {
  if (reduceMotion || !finePointer) return;
  const cv = $('#particles');
  const ctx = cv.getContext('2d');
  let w, h, parts;
  const resize = () => {
    w = cv.width = window.innerWidth * devicePixelRatio;
    h = cv.height = window.innerHeight * devicePixelRatio;
    const n = Math.min(36, Math.floor(window.innerWidth / 34));
    parts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.09, vy: (Math.random() - 0.5) * 0.09, r: Math.random() * 1.4 + 0.5 }));
  };
  resize();
  window.addEventListener('resize', resize);
  const link = 110 * devicePixelRatio;
  const draw = () => {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(140, 210, 255, 0.16)';
        ctx.fill();
      }
      for (let i = 0; i < parts.length; i++)
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y, d = Math.hypot(dx, dy);
          if (d < link) {
            ctx.strokeStyle = `rgba(120, 160, 255, ${0.05 * (1 - d / link)})`;
            ctx.beginPath(); ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y); ctx.stroke();
          }
        }
    }
    requestAnimationFrame(draw);
  };
  draw();
}

/* ---------- Very subtle tilt on project cards (mouse only) ---------- */
function startTilt() {
  if (reduceMotion || !finePointer) return;
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 3}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => (card.style.transform = ''));
  });
}

/* ---------- Project modal: 4 accessible tabs, gallery, modules, zoom ---------- */
const modal = $('#modal');
const panel = $('#modal-panel');
const TAB_KEYS = ['overview', 'problem-solving', 'architecture', 'screenshots'];
const TAB_LABELS = { overview: 'Overview', 'problem-solving': 'Problem Solving', architecture: 'Architecture', screenshots: 'Screenshots & Modules' };
const HASH_RE = /^#project\/([a-z0-9-]+)(?:\/([a-z-]+))?$/;

let currentProject = null;
let currentTab = 'overview';
let gallery = { shots: [], i: 0 };
let lastFocus = null;

function setHash(url, push) {
  if (location.hash === url) return;
  try { push ? history.pushState(null, '', url) : history.replaceState(null, '', url); }
  catch { location.hash = url; } // fallback for environments that block history API
}

function actionButtons(pr, compact = false) {
  const btn = (href, label, primary) =>
    href ? `<a class="btn ${primary ? 'btn-primary' : 'btn-ghost'} btn-small" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>` : '';
  return (
    btn(pr.demo, 'Live Demo', true) +
    btn(pr.github, `${icon('github', 18)} View on GitHub`, !pr.demo)
  );
}

function pointsList(items, numbered = false) {
  return `<ul class="point-list${numbered ? ' numbered' : ''}">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
}

function shotsMarkup(pr) {
  if (!pr.screenshots.length) {
    return `
      <div class="shots-empty">
        ${icon('image', 36)}
        <p><strong>Screenshots coming soon</strong></p>
        <p>Images for this project will be added here.</p>
      </div>`;
  }
  gallery = { shots: pr.screenshots, i: 0 };
  return `
    <div class="gallery-main">
      <img id="gal-img" src="${esc(pr.screenshots[0])}" alt="${esc(pr.name)} screenshot 1" width="1600" height="1000" loading="lazy" decoding="async" />
      <button class="gal-btn gal-prev" aria-label="Previous screenshot">&#8249;</button>
      <button class="gal-btn gal-next" aria-label="Next screenshot">&#8250;</button>
      <span class="gal-count" id="gal-count">1 / ${pr.screenshots.length}</span>
    </div>
    <div class="thumbs" id="thumbs">
      ${pr.screenshots
        .map((s, i) => `<button class="${i === 0 ? 'active' : ''}" data-shot="${i}" aria-label="Show screenshot ${i + 1}"><img src="${esc(s)}" alt="" width="320" height="200" loading="lazy" decoding="async" /></button>`)
        .join('')}
    </div>`;
}

function moduleMarkup(pr) {
  if (!pr.modules.length) return '';
  return `<h3 class="panel-h">Modules and Features</h3><div class="modules">${pr.modules
    .map(
      (m, i) => `
      <div class="glass module ${m.image ? '' : 'no-img'}">
        <div class="module-text">
          <div class="module-icon">${icon(m.icon)}</div>
          <h4>${esc(m.name)}</h4>
          <p>${esc(m.text)}</p>
        </div>
        ${m.image ? `<img src="${esc(m.image)}" alt="${esc(m.name)} screenshot" width="400" height="300" loading="lazy" decoding="async" data-zoom />` : ''}
      </div>`,
    )
    .join('')}</div>`;
}

function buildModal(pr) {
  const tabBtn = (key, active) =>
    `<button class="tab" role="tab" id="tab-${key}" aria-controls="panel-${key}" aria-selected="${active}" tabindex="${active ? 0 : -1}" data-tab="${key}">${TAB_LABELS[key]}</button>`;

  const overviewPanel = `
    <p class="panel-lead">${esc(pr.description)}</p>
    <div class="tags panel-tags">${pr.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div class="modal-actions">${actionButtons(pr)}</div>`;

  const problemPanel = pointsList(pr.problemSolving, true);

  const archPanel = `
    <div class="arch-grid">
      ${pointsList(pr.architecture.points)}
      <figure class="arch-figure">
        ${diagram(pr.architecture.diagram)}
        <figcaption>${esc(pr.architecture.caption)}</figcaption>
      </figure>
    </div>`;

  const shotsPanel = `${shotsMarkup(pr)}${moduleMarkup(pr)}`;

  return `
    <div class="modal-top">
      <button class="btn btn-ghost btn-small" data-close>&larr; Back to Projects</button>
    </div>
    <div class="modal-head">
      <h2 id="modal-title">${esc(pr.name)}</h2>
      <p class="modal-short">${esc(pr.short)}</p>
    </div>
    <div class="tablist" role="tablist" aria-label="${esc(pr.name)} details">
      ${tabBtn('overview', true)}${tabBtn('problem-solving', false)}${tabBtn('architecture', false)}${tabBtn('screenshots', false)}
    </div>
    <div class="tabpanel" role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" tabindex="0" data-panel="overview">${overviewPanel}</div>
    <div class="tabpanel" role="tabpanel" id="panel-problem-solving" aria-labelledby="tab-problem-solving" tabindex="0" data-panel="problem-solving" hidden>${problemPanel}</div>
    <div class="tabpanel" role="tabpanel" id="panel-architecture" aria-labelledby="tab-architecture" tabindex="0" data-panel="architecture" hidden>${archPanel}</div>
    <div class="tabpanel" role="tabpanel" id="panel-screenshots" aria-labelledby="tab-screenshots" tabindex="0" data-panel="screenshots" hidden>${shotsPanel}</div>
    <div class="modal-top modal-end">
      <button class="btn btn-ghost btn-small" data-close>&larr; Back to Projects</button>
      <div class="modal-actions modal-actions-end">${actionButtons(pr)}</div>
    </div>`;
}

function openProject(id, tab = 'overview', push = true) {
  const pr = SITE.projects.find((p) => p.id === id);
  if (!pr) return;
  const tabGiven = TAB_KEYS.includes(tab);
  const sameOpen = !modal.hidden && currentProject && currentProject.id === id;
  if (sameOpen) {
    setTab(tabGiven ? tab : 'overview');
    if (push) setHash(tabGiven ? `#project/${id}/${currentTab}` : `#project/${id}`, true);
    return;
  }
  lastFocus = document.activeElement;
  currentProject = pr;
  currentTab = 'overview';
  panel.innerHTML = buildModal(pr);
  modal.hidden = false;
  document.body.classList.add('locked');
  panel.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('open')));
  setTab(tabGiven ? tab : 'overview');
  panel.querySelector('[role="tab"][aria-selected="true"]')?.focus();
  if (push) setHash(tabGiven ? `#project/${id}/${currentTab}` : `#project/${id}`, true);
}

function closeProject(push = true) {
  if (modal.hidden) return;
  modal.classList.remove('open');
  document.body.classList.remove('locked');
  const clear = () => { modal.hidden = true; panel.innerHTML = ''; currentProject = null; currentTab = 'overview'; };
  if (reduceMotion) clear(); else setTimeout(clear, 280);
  if (push) setHash('#projects', true);
  lastFocus?.focus();
}

function setTab(key, opts = {}) {
  if (!TAB_KEYS.includes(key)) key = 'overview';
  currentTab = key;
  panel.querySelectorAll('[role="tab"]').forEach((t) => {
    const active = t.dataset.tab === key;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
  });
  panel.querySelectorAll('[role="tabpanel"]').forEach((pn) => { pn.hidden = pn.dataset.panel !== key; });
  if (opts.focusTab) panel.querySelector(`[role="tab"][data-tab="${key}"]`)?.focus();
  if (opts.updateHash && currentProject) setHash(`#project/${currentProject.id}/${key}`, false);
}

function showShot(i) {
  const n = gallery.shots.length;
  if (!n) return;
  gallery.i = (i + n) % n;
  const img = $('#gal-img');
  const swap = () => {
    img.src = gallery.shots[gallery.i];
    img.alt = `Screenshot ${gallery.i + 1}`;
    img.classList.remove('fading');
  };
  if (reduceMotion) swap();
  else { img.classList.add('fading'); setTimeout(swap, 130); }
  $('#gal-count').textContent = `${gallery.i + 1} / ${n}`;
  document.querySelectorAll('#thumbs button').forEach((b, k) => b.classList.toggle('active', k === gallery.i));
}

function zoom(src, alt) {
  const lb = $('#lightbox');
  $('#lightbox-img').src = src;
  $('#lightbox-img').alt = alt || '';
  lb.hidden = false;
}

function syncFromHash() {
  const m = location.hash.match(HASH_RE);
  if (m && SITE.projects.some((p) => p.id === m[1])) {
    const tab = TAB_KEYS.includes(m[2]) ? m[2] : 'overview';
    if (!modal.hidden && currentProject && currentProject.id === m[1]) setTab(tab);
    else openProject(m[1], tab, false);
  } else if (!modal.hidden) closeProject(false);
}

function startModal() {
  $('#project-grid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-project]');
    if (card) openProject(card.dataset.project);
  });

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) return closeProject();
    const tab = e.target.closest('[data-tab]');
    if (tab) return setTab(tab.dataset.tab, { updateHash: true, focusTab: true });
    if (e.target.closest('.gal-prev')) return showShot(gallery.i - 1);
    if (e.target.closest('.gal-next')) return showShot(gallery.i + 1);
    const th = e.target.closest('[data-shot]');
    if (th) return showShot(Number(th.dataset.shot));
    if (e.target.id === 'gal-img' || e.target.matches('[data-zoom]')) return zoom(e.target.src, e.target.alt);
  });

  // Keyboard: tabs use arrows/Home/End on the tablist; gallery uses arrows elsewhere; Escape closes.
  modal.addEventListener('keydown', (e) => {
    if (e.target.closest('[role="tablist"]') && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const idx = TAB_KEYS.indexOf(currentTab);
      const next = e.key === 'ArrowRight' ? (idx + 1) % TAB_KEYS.length
        : e.key === 'ArrowLeft' ? (idx - 1 + TAB_KEYS.length) % TAB_KEYS.length
        : e.key === 'Home' ? 0
        : TAB_KEYS.length - 1;
      setTab(TAB_KEYS[next], { focusTab: true, updateHash: true });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox').hidden) { if (e.key === 'Escape') $('#lightbox').hidden = true; return; }
    if (modal.hidden) return;
    if (e.key === 'Escape') return closeProject();
    if (e.key === 'ArrowRight' && currentTab === 'screenshots' && !e.target.closest('[role="tablist"]')) showShot(gallery.i + 1);
    if (e.key === 'ArrowLeft' && currentTab === 'screenshots' && !e.target.closest('[role="tablist"]')) showShot(gallery.i - 1);
    if (e.key === 'Tab') {
      const focusables = [...panel.querySelectorAll('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => !el.closest('[hidden]') && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  $('#lightbox').addEventListener('click', () => ($('#lightbox').hidden = true));

  // Deep links: #project/<id> and #project/<id>/<tab>. Browser back/forward stays in sync.
  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
}

/* ---------- Contact form: opens WhatsApp or email with the message ---------- */
function startContact() {
  const form = $('#contact-form');
  // Only show the ways of sending that are filled in at the top of this file
  form.querySelector('[value="whatsapp"]').hidden = !SITE.contact.whatsapp;
  form.querySelector('[value="email"]').hidden = !SITE.contact.email;
  if (!SITE.contact.whatsapp && !SITE.contact.email) form.hidden = true;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const name = String(d.get('name') || '').trim();
    const message = String(d.get('message') || '').trim();
    if (!name || !message) { $('#form-note').textContent = 'Please write your name and a message.'; return; }
    const from = String(d.get('email') || '').trim();
    const text = `Hi ${SITE.profile.name}, I'm ${name}${from ? ` (${from})` : ''}.\n\n${message}`;
    const via = e.submitter?.value === 'email' ? 'email' : 'whatsapp';
    if (via === 'whatsapp') window.open(`https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else location.href = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(text)}`;
    $('#form-note').textContent = via === 'whatsapp' ? 'Opening WhatsApp...' : 'Opening your email app...';
  });
}

/* ---------- Start ---------- */
renderPage();
startNav();
startReveal();
startTilt();
startModal();
startContact();
startParticles();
// The intro clears in under a second and does not wait for images or fonts.
setTimeout(() => {
  $('#intro').classList.add('done');
  document.body.classList.add('loaded');
  startTyping();
}, reduceMotion ? 0 : 480);
