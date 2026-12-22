import { resolveAssetUrl } from '../utils/assetUrl';

/**
 * Centralized Portfolio Profile Data
 * ----------------------------------
 * Single source of truth for DIEL.DEV.
 * Update your personal details, portrait path, resume toggle,
 * contact links, Formspree/Web3Forms endpoint, skills, education,
 * and experience here without touching UI components.
 */

export const profile = {
  brandName: 'DIEL.DEV',
  fullName: 'Judiel Vincent C. Alcaria',
  firstNameLine: 'Judiel Vincent',
  lastNameLine: 'C. Alcaria',
  shortName: 'Judiel Alcaria',
  greeting: 'Hi, I am,',
  roleLabel: 'Web Developer',
  roleBadge: 'Web Dev Intern',
  company: 'Mercedes-Benz Group Services Phils., Inc.',
  companyShort: 'MBGSP',
  department: 'Business Solutions – Web Dev Department',
  program: 'Bachelor of Industrial Technology — Major in Computer Technology',
  yearLevel: '4th Year (Ongoing)',
  school: 'Cebu Technological University – Argao Campus',
  location: 'Cebu, Philippines',

  heroIntro:
    'A 4th-year Computer Technology student and Web Development Intern at Mercedes-Benz Group Services Phils., Inc., building internal workflow apps with Power Platform and clean modern interfaces with React.',

  aboutBio:
    "I'm a 4th-year Bachelor of Industrial Technology — Major in Computer Technology student at Cebu Technological University – Argao Campus, currently completing my internship in the Web Development Department at Mercedes-Benz Group Services Phils., Inc. Starting from foundational programming in C and C++, I now build practical internal workflow applications with Power Apps, Power Automate, SharePoint, and SQL Server alongside modern full-stack web apps using React, TypeScript, Supabase, and PostgreSQL.",

  about: {
    eyebrow: 'About Me',
    headline: 'Bridging enterprise workflows and modern web craft.',
    headlineLines: ['Bridging enterprise workflows', 'and modern web craft.'],
    paragraphs: [
      "I'm Judiel Vincent C. Alcaria — a 4th-year BIT Computer Technology student at CTU – Argao Campus and a Web Development Intern at Mercedes-Benz Group Services Phils., Inc. (MBGSP).",
      'Starting from C and C++ fundamentals, I now focus on building reliable internal business tools on Microsoft Power Platform & SQL Server alongside clean, full-stack web apps with React, TypeScript, and Supabase.',
    ],
    highlights: [
      {
        label: 'Current Role',
        value: 'Web Dev Intern',
        sub: 'MBGSP · Business Solutions',
      },
      {
        label: 'Education',
        value: 'BIT CompTech',
        sub: '4th Year · CTU Argao',
      },
      {
        label: 'Core Craft',
        value: 'Enterprise & Web',
        sub: 'Power Platform · React · SQL',
      },
    ],
    // Pixel-aligned Steel Cobalt Cyber-Tech Suit + Glowing Sci-Fi Visor Shades reveal portrait
    revealImage: resolveAssetUrl('profile-cyber-suit.png?v=3'),
  },

  // De-fringed transparent studio cutout PNG rendered over a dynamic Light/Dark 3D parallax backdrop
  profileImage: resolveAssetUrl('profile-cutout-v2.png'),

  // Drop your PDF into public/resume.pdf and set showResumeButton to true
  resumeUrl: resolveAssetUrl('resume.pdf'),
  showResumeButton: false,

  // Public contact & social configuration
  githubUrl: 'https://github.com/alcariajudielvincent-dev',
  facebookUrl: 'https://www.facebook.com/share/1FFHaH4cCn/?mibextid=wwXlfr',
  instagramUrl: 'https://www.instagram.com/judiel_alcaria/',
  linkedinUrl: '',
  email: 'alcariajudielvincent@gmail.com',
  contactEndpoint: '', // Optional: Formspree or Web3Forms POST endpoint URL

  // Rotating typing / backspacing roles right below your name in the Hero
  heroRoles: [
    'Web Developer',
    'Intern at MBGSP',
    'CompTech Student',
    'Tech Enthusiast',
    'Power Platform Builder',
  ],

  marqueeItems: [
    'Web Development Intern',
    'Power Apps & Automate',
    'TypeScript · React · Supabase',
    'PostgreSQL · SQL Server · C / C++',
  ],

  // Clean, logical technology categories (zero mixed/misplaced tools)
  skillCategories: [
    { id: 'all', label: 'All' },
    { id: 'languages-web', label: 'Languages & Web' },
    { id: 'power-platform', label: 'Power Platform' },
    { id: 'databases', label: 'Databases' },
    { id: 'tools-styling', label: 'Tools & Styling' },
    { id: 'ai-agents', label: 'AI & Agents' },
  ],

  // 24 physical keycaps (4 rows × 6 columns) with a dedicated right-hand AI & Agents macro column:
  // Row 1: [HTML] [CSS] [JS] [TS] [React] | [Claude Code]
  // Row 2: [C] [C++] [C#] [Tailwind] [Fluent UI] | [Gemini]
  // Row 3: [Power Apps] [Automate] [SharePoint] [Vite] [Git] | [Antigravity]
  // Row 4: [Postgres] [Supabase] [SQL Server] [GitHub] [Vercel] | [Codex]
  keyboardSkills: [
    // Row 1 — Core Web Stack (5)
    {
      id: 'html',
      name: 'HTML',
      row: 1,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Web Foundation',
      color: '#E34F26',
      shade: '#A33314',
      ink: 'light',
      logoKey: 'html',
      tagline:
        'Semantic markup and accessible document landmarks that keep every web application clean and crawl-friendly.',
      specs: ['Semantic DOM', 'Accessibility', 'Clean Markup'],
    },
    {
      id: 'css',
      name: 'CSS',
      row: 1,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Layout & Motion',
      color: '#264DE4',
      shade: '#18329E',
      ink: 'light',
      logoKey: 'css',
      tagline:
        'Responsive grids, custom CSS variables, Light/Dark theming, and tactile 3D micro-interactions.',
      specs: ['Responsive Grid', 'Design Tokens', 'CSS 3D & Motion'],
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      row: 1,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Core Web Stack',
      color: '#F7DF1E',
      shade: '#B8A207',
      ink: 'dark',
      logoKey: 'javascript',
      tagline:
        'Modern ES6+ client interactivity, asynchronous workflows, DOM state, and dynamic web interfaces.',
      specs: ['Modern ES6+', 'Async / Promises', 'Interactive UI'],
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      row: 1,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Used in BITTrack',
      color: '#3178C6',
      shade: '#1E508A',
      ink: 'light',
      logoKey: 'typescript',
      tagline:
        'Primary language powering BITTrack—bringing strict type safety, predictable data contracts, and confident refactoring.',
      specs: ['Strict Typing', 'Typed APIs', 'BITTrack Core'],
    },
    {
      id: 'react',
      name: 'React',
      row: 1,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'BITTrack & DIEL.DEV',
      color: '#0891B2',
      shade: '#066078',
      ink: 'light',
      logoKey: 'react',
      tagline:
        'Component-driven architecture, reusable hooks, and responsive state flows for modern web applications.',
      specs: ['Components', 'Custom Hooks', 'Interactive SPAs'],
    },
    {
      id: 'claude-code',
      name: 'Claude Code',
      row: 1,
      group: 'ai-agents',
      category: 'AI & Agents',
      context: 'AI Coding CLI',
      color: '#D97757',
      shade: '#9E4C32',
      ink: 'light',
      logoKey: 'claudecode',
      tagline:
        'Agentic terminal coding assistant used for multi-file architecture planning, deep refactoring, and rapid debugging.',
      specs: ['Agentic CLI', 'Deep Refactors', 'Fast Debugging'],
    },

    // Row 2 — C-Family Languages (3) + Styling & UI (2)
    {
      id: 'c',
      name: 'C',
      row: 2,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Foundational Roots',
      color: '#283593',
      shade: '#192266',
      ink: 'light',
      logoKey: 'c',
      tagline:
        'Where my programming journey began—building disciplined habits in structured logic, pointers, and memory fundamentals.',
      specs: ['Structured Logic', 'Memory & Pointers', 'Algorithms'],
    },
    {
      id: 'cpp',
      name: 'C++',
      row: 2,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Systems & OOP Roots',
      color: '#00599C',
      shade: '#003B6B',
      ink: 'light',
      logoKey: 'cpp',
      tagline:
        'Expanded my foundation into object-oriented architecture, data structures, and performance-aware problem solving.',
      specs: ['OOP Architecture', 'Data Structures', 'Problem Solving'],
    },
    {
      id: 'csharp',
      name: 'C#',
      row: 2,
      group: 'languages-web',
      category: 'Languages & Web',
      context: 'Microsoft / Enterprise',
      color: '#68217A',
      shade: '#461354',
      ink: 'light',
      logoKey: 'csharp',
      tagline:
        'Strongly-typed object-oriented development for clean business logic and structured backend services.',
      specs: ['Typed OOP', 'Backend Logic', '.NET Ecosystem'],
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      row: 2,
      group: 'tools-styling',
      category: 'Tools & Styling',
      context: 'BITTrack & DIEL.DEV',
      color: '#06B6D4',
      shade: '#047E94',
      ink: 'light',
      logoKey: 'tailwind',
      tagline:
        'Utility-first styling for consistent spacing, crisp typography, and rapid responsive iteration.',
      specs: ['Responsive UI', 'Design Systems', 'Rapid Styling'],
    },
    {
      id: 'fluent-ui',
      name: 'Fluent UI',
      row: 2,
      group: 'tools-styling',
      category: 'Tools & Styling',
      context: 'UI Component Library',
      color: '#0F6CBD',
      shade: '#0A4982',
      ink: 'light',
      logoKey: 'fluentui',
      tagline:
        'Microsoft UI design system used alongside Power Apps and web apps for clean, consistent enterprise controls.',
      specs: ['UI Controls', 'Design System', 'Enterprise Polish'],
    },
    {
      id: 'gemini',
      name: 'Gemini',
      row: 2,
      group: 'ai-agents',
      category: 'AI & Agents',
      context: 'Google AI Model',
      color: '#1A1E29',
      shade: '#0D1017',
      accentColor: '#4285F4',
      ink: 'light',
      logoKey: 'gemini',
      tagline:
        'Multimodal AI powering code reasoning, UI iteration, and intelligent app features across modern web builds.',
      specs: ['Multimodal AI', 'Code Reasoning', 'App Integration'],
    },

    // Row 3 — Power Platform (3) + Build & Version Control (2)
    {
      id: 'power-apps',
      name: 'Power Apps',
      row: 3,
      group: 'power-platform',
      category: 'Power Platform',
      context: 'MBGSP Internship',
      color: '#9B2D8A',
      shade: '#6A1C5E',
      ink: 'light',
      logoKey: 'powerapps',
      tagline:
        'Internal enterprise canvas apps with role-based views, custom pagination, caching, and clean UX feedback.',
      specs: ['Canvas Apps', 'Role-Based UI', 'Internal Tools'],
    },
    {
      id: 'power-automate',
      name: 'Power Automate',
      row: 3,
      group: 'power-platform',
      category: 'Power Platform',
      context: 'MBGSP Internship',
      color: '#1D63D8',
      shade: '#134296',
      ink: 'light',
      logoKey: 'powerautomate',
      tagline:
        'Automated multi-step approval workflows, shared-mailbox notifications, and structured Excel report exports.',
      specs: ['Approval Flows', 'Email Alerts', 'Excel Exports'],
    },
    {
      id: 'sharepoint',
      name: 'SharePoint',
      row: 3,
      group: 'power-platform',
      category: 'Power Platform',
      context: 'MBGSP Internship',
      color: '#038387',
      shade: '#02595C',
      ink: 'light',
      logoKey: 'sharepoint',
      tagline:
        'Structured enterprise list schemas, granular permissions, and delegation-safe queries for Power Apps.',
      specs: ['List Schemas', 'Permissions', 'Delegation-Safe'],
    },
    {
      id: 'vite',
      name: 'Vite',
      row: 3,
      group: 'tools-styling',
      category: 'Tools & Styling',
      context: 'Modern Build Tool',
      color: '#646CFF',
      shade: '#4248BA',
      ink: 'light',
      logoKey: 'vite',
      tagline:
        'Instant HMR local development and lean, fast-loading production bundles for React + TypeScript apps.',
      specs: ['Instant HMR', 'Fast Bundling', 'Modern Tooling'],
    },
    {
      id: 'git',
      name: 'Git',
      row: 3,
      group: 'tools-styling',
      category: 'Tools & Styling',
      context: 'Version Control',
      color: '#F05032',
      shade: '#B0341D',
      ink: 'light',
      logoKey: 'git',
      tagline:
        'Clean commit history, feature branching, and safe iteration across personal and team codebases.',
      specs: ['Branching', 'Clean Commits', 'Safe Iteration'],
    },
    {
      id: 'antigravity',
      name: 'Antigravity',
      row: 3,
      group: 'ai-agents',
      category: 'AI & Agents',
      context: 'Agentic IDE',
      color: '#0EA5E9',
      shade: '#0369A1',
      ink: 'light',
      logoKey: 'antigravity',
      tagline:
        'Agent-first IDE for orchestrating full-stack development, live browser testing, and high-craft interactive UI polish.',
      specs: ['Agentic IDE', 'Live Verification', 'Full-Stack Flow'],
    },

    // Row 4 — Databases (3) + Shipping & Hosting (2)
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      row: 4,
      group: 'databases',
      category: 'Databases',
      context: 'Used in BITTrack',
      color: '#336791',
      shade: '#204463',
      ink: 'light',
      logoKey: 'postgresql',
      tagline:
        'Relational database backbone for BITTrack—modeling normalized internship logs, constraints, and accurate hour queries.',
      specs: ['Relational SQL', 'Schema Design', 'Data Integrity'],
    },
    {
      id: 'supabase',
      name: 'Supabase',
      row: 4,
      group: 'databases',
      category: 'Databases',
      context: 'Used in BITTrack',
      color: '#249361',
      shade: '#166340',
      ink: 'light',
      logoKey: 'supabase',
      tagline:
        'Full-stack Postgres backend for BITTrack—handling authentication, Row-Level Security, and instant typed APIs.',
      specs: ['Postgres Auth', 'Row-Level Security', 'BITTrack Backend'],
    },
    {
      id: 'sql-server',
      name: 'SQL Server',
      row: 4,
      group: 'databases',
      category: 'Databases',
      context: 'Enterprise · SSMS',
      color: '#C8322B',
      shade: '#8C1F1A',
      ink: 'light',
      logoKey: 'sqlserver',
      tagline:
        'Enterprise relational database management and structured querying using SQL Server Management Studio (SSMS).',
      specs: ['SSMS Queries', 'Relational Tables', 'Reporting Data'],
    },
    {
      id: 'github',
      name: 'GitHub',
      row: 4,
      group: 'tools-styling',
      category: 'Tools & Styling',
      context: 'Collaboration & CI',
      color: '#24292F',
      shade: '#111418',
      ink: 'light',
      logoKey: 'github',
      tagline:
        'Repository hosting, version tracking, and seamless Git-based deployment pipelines to live platforms.',
      specs: ['Code Hosting', 'Pull Requests', 'Git Workflows'],
    },
    {
      id: 'vercel',
      name: 'Vercel',
      row: 4,
      group: 'tools-styling',
      category: 'Tools & Styling',
      context: 'Hosting & Deployment',
      color: '#F4F5F7',
      shade: '#B9BFC9',
      accentColor: '#1F2024',
      ink: 'dark',
      logoKey: 'vercel',
      tagline:
        'Zero-config production hosting and automatic GitHub preview deployments powering DIEL.DEV and modern web apps.',
      specs: ['Auto Deploys', 'Edge Hosting', 'GitHub CI/CD'],
    },
    {
      id: 'codex',
      name: 'Codex',
      row: 4,
      group: 'ai-agents',
      category: 'AI & Agents',
      context: 'OpenAI Coding Agent',
      color: '#5568FF',
      shade: '#3845C4',
      ink: 'light',
      logoKey: 'codex',
      tagline:
        'Autonomous coding agent leveraged for rapid prototyping, code generation, and streamlined engineering workflows.',
      specs: ['Coding Agent', 'Rapid Prototyping', 'Code Generation'],
    },
  ],

  // Experience Timeline (chronological: starting point at top -> next chapters downward)
  // When you graduate or start a new role, append the next milestone at the bottom of this array.
  timeline: [
    {
      id: 'ctu-argao',
      type: 'education',
      typeLabel: 'Education',
      active: true,
      period: '2023 — Present',
      organization: 'Cebu Technological University – Argao Campus',
      shortOrg: 'CTU – AC',
      role: 'BIT — Major in Computer Technology',
      meta: '4th Year (Ongoing) · Argao, Cebu',
      summary:
        'Where my technical journey started — focused on computer hardware, electronics, and microcontroller programming using C, C++, Arduino, and ESP32.',
      tags: ['C', 'C++', 'Arduino', 'ESP32', 'Hardware'],
    },
    {
      id: 'mbgsp',
      type: 'internship',
      typeLabel: 'Internship',
      active: true,
      period: 'Jun 2026 — Present',
      organization: 'Mercedes-Benz Group Services Phils., Inc.',
      shortOrg: 'MBGSP',
      role: 'Web Development Intern',
      meta: 'Business Solutions – Web Dev Department · Cebu, PH',
      summary:
        'Transitioned from hardware foundations into enterprise web development — building internal workflow apps with Power Platform & SQL Server alongside modern web interfaces.',
      tags: [
        'Power Apps',
        'Power Automate',
        'SharePoint',
        'SQL Server',
        'React',
        'C#',
      ],
    },
  ],

  // Resume Summary: Education
  education: [
    {
      id: 'ctu-argao',
      period: '2023 — Present',
      institution: 'Cebu Technological University – Argao Campus',
      credential:
        'Bachelor of Industrial Technology, Major in Computer Technology (4th Year)',
    },
  ],

  // Resume Summary: Experience
  experience: [
    {
      id: 'mbgsp',
      period: 'Jun 2026 — Present',
      organization: 'Mercedes-Benz Group Services Phils., Inc. (MBGSP)',
      role: 'Web Development Intern',
      details:
        'Power Apps, Power Automate, SharePoint, SQL Server (SSMS), HTML, CSS, JavaScript, C#, and React.',
    },
  ],
};
