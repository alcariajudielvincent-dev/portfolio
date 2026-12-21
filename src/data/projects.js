/**
 * Portfolio Projects Data
 * -----------------------
 * Add new projects by appending an object to `projects` below.
 * Optional `image` field: drop a screenshot into `public/projects/` and set
 * `image: '/projects/your-shot.png'` to replace the conceptual preview.
 */

export const projects = [
  {
    id: 'request-management-app',
    title: 'Request Management App',
    tags: ['Power Apps', 'SharePoint', 'Power Automate'],
    shortDesc:
      'Internal request intake, status triage, and automated reporting app built during my MBGSP internship.',
    year: '2026',
    context: 'Internal App · MBGSP OJT',
    status: 'Deployed · Internal',
    problem:
      'Manual email and spreadsheet tracking slowed request triage, obscured ownership, and required repetitive follow-ups and manual reporting.',
    solution:
      'Built a centralized Power Apps canvas interface backed by SharePoint Lists and automated Power Automate flows with role-based views, automated email notifications, delegation-safe querying, and Excel exports.',
    highlights: [
      'Role-based views separating requester submissions from handler queues',
      'Automated shared-mailbox notifications on submission and status updates',
      'Delegation-safe SharePoint queries with local caching and custom pagination',
      'Structured Excel report exports with clean timer-driven toast feedback',
    ],
    tech: [
      { name: 'Power Apps', logoKey: 'powerapps' },
      { name: 'Power Automate', logoKey: 'powerautomate' },
      { name: 'SharePoint', logoKey: 'sharepoint' },
      { name: 'Fluent UI', logoKey: 'fluentui' },
    ],
    confidentialityNote:
      'Developed internally during my OJT at MBGSP. Source code, live URL, and internal corporate data remain private.',
    githubUrl: '',
    liveUrl: '',
    previewType: 'request-dashboard',
    image: '',
  },
  {
    id: 'bittrack',
    title: 'BITTrack',
    tags: ['TypeScript', 'React', 'Supabase', 'PWA'],
    shortDesc:
      'An all-in-one OJT companion app for BIT Computer Technology students. It tracks hours, scans paper DTRs, writes weekly journals with AI, and handles digital sign-offs, with Bitty, a built-in AI assistant.',
    year: '2026',
    context: 'Personal Web App · PWA',
    status: 'Live · Vercel',
    problem:
      'OJT students juggle paper DTRs, spreadsheets, weekly reports, and signatures from supervisors and coordinators. Hours get miscounted, finish dates are guesswork, and every report means printing, signing, and chasing approvals.',
    solution:
      'An installable web app (PWA) that turns the whole OJT process into one flow: log time or scan a paper DTR, see your exact progress and projected finish date, generate weekly journals with AI, and send documents through a digital Student → Supervisor → Coordinator signing workflow. Coordinators get their own portal to review and correct student records.',
    highlights: [
      'Hours engine: Time In/Out, monthly DTR records, and AI-assisted paper DTR scanning with day-by-day review before saving. It handles day and night shifts and tracks hours across semesters.',
      'Live progress: a 1,700-hour progress ring, streaks, and a projected finish date that updates as you plan absences on a calendar with holidays.',
      'Paperless approvals: AI weekly journal summaries, plus DTR and weekly report PDFs signed through a 3-step e-signature workflow.',
      'Coordinator portal: review, override, and audit student DTR entries, with notifications and secure access rules.',
      'Bitty, the AI buddy: an in-app assistant that answers questions using your own data, gives guided tours, and has voice lines.',
      "Personal touches: light/dark mode, 10 accent colors, and offline mini-games (Gear Catch, Bitty Run, Gear Stack) that open when there's no internet.",
    ],
    tech: [
      { name: 'TypeScript', logoKey: 'typescript' },
      { name: 'React', logoKey: 'react' },
      { name: 'Vite', logoKey: 'vite' },
      { name: 'Tailwind CSS', logoKey: 'tailwind' },
      { name: 'Supabase', logoKey: 'supabase' },
      { name: 'PostgreSQL', logoKey: 'postgresql' },
      { name: 'Vercel', logoKey: 'vercel' },
      { name: 'PWA', logoKey: 'pwa' },
    ],
    confidentialityNote: '',
    githubUrl: '',
    liveUrl: 'https://bit-track.vercel.app/',
    previewUrlLabel: 'bit-track.vercel.app',
    previewType: 'bittrack-ui',
    // Full multi-screen carousel (drop mobile screenshots here later with device: 'mobile')
    screenshots: [
      { id: 'login', label: 'Sign In', src: './projects/bittrack-login.png', device: 'desktop' },
      { id: 'dashboard', label: 'Dashboard', src: './projects/bittrack-desktop.png', device: 'desktop' },
      { id: 'dtr', label: 'DTR', src: './projects/bittrack-dtr.png', device: 'desktop' },
      { id: 'scan', label: 'Scan DTR', src: './projects/bittrack-scan.png', device: 'desktop' },
      { id: 'calendar', label: 'Calendar', src: './projects/bittrack-calendar.png', device: 'desktop' },
      { id: 'journal', label: 'Journal & AI', src: './projects/bittrack-journal.png', device: 'desktop' },
      { id: 'documents', label: 'Documents', src: './projects/bittrack-documents.png', device: 'desktop' },
      { id: 'about', label: 'About', src: './projects/bittrack-about.png', device: 'desktop' },
      { id: 'tutorials', label: 'Tutorials', src: './projects/bittrack-tutorials.png', device: 'desktop' },
      { id: 'tour', label: 'Guided Tour', src: './projects/bittrack-tour.png', device: 'desktop' },
    ],
    desktopImage: './projects/bittrack-desktop.png',
    mobileImage: '',
    image: '',
  },
];
