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
    tags: ['TypeScript', 'React', 'Supabase', 'PostgreSQL'],
    shortDesc:
      'Minimalist internship hour-tracking web app built with React, TypeScript, Supabase, and PostgreSQL for BIT students.',
    year: '2026',
    context: 'Personal Web App',
    status: 'In Development',
    problem:
      'Paper DTR sheets and manual spreadsheets make it tedious for student interns to track daily logs, overtime, and remaining hours.',
    solution:
      'Designing a clean, mobile-friendly React web application focused on fast session entry, real-time progress summaries, and clear hour calculations.',
    highlights: [
      'Fast daily time-in / time-out logging built for phone and desktop screens',
      'Live running totals comparing rendered hours against required OJT hours',
      'Clean minimalist design system with scalable state structure for future exports',
    ],
    tech: [
      { name: 'TypeScript', logoKey: 'typescript' },
      { name: 'React', logoKey: 'react' },
      { name: 'Supabase', logoKey: 'supabase' },
      { name: 'PostgreSQL', logoKey: 'postgresql' },
      { name: 'Tailwind CSS', logoKey: 'tailwind' },
    ],
    confidentialityNote: '',
    githubUrl: '',
    liveUrl: '',
    previewType: 'bittrack-ui',
    image: '',
  },
];
