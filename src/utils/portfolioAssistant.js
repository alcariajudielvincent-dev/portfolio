import { profile } from '../data/profile';
import { projects } from '../data/projects';

/**
 * DIEL.DEV Interview-Ready Portfolio Assistant
 * --------------------------------------------
 * Handles recruiter & technical interview questions ("Tell me about yourself",
 * "Why hire you?", strengths/weaknesses, STAR project challenges, teamwork,
 * career goals, salary, availability) plus full portfolio deep-dives synced
 * directly from `profile.js` and `projects.js`.
 */

export const QUICK_PROMPTS = [
  'Tell me about yourself',
  'Why hire Judiel?',
  'Tell me about BITTrack',
  'MBGSP Internship',
  'Strengths & weaknesses',
  'Tech Stack',
];

export const INITIAL_ASSISTANT_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: `Hey! I'm **DIEL**, Judiel's portfolio assistant. Ask me interview questions (*"Tell me about yourself"*, *"Why hire you?"*, *"Biggest challenge?"*) or anything about his **MBGSP internship**, **BITTrack**, and **tech stack**.`,
  actions: [],
  followUps: QUICK_PROMPTS,
};

const bittrack = projects.find((p) => p.id === 'bittrack');

function normalize(input) {
  return input
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^\w\s+#.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchTerm(text, term) {
  if (term.length <= 2) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|\\s)${escaped}(\\s|$)`).test(text);
  }
  return text.includes(term);
}

const INTENTS = [
  // =========================================================================
  // 1. CORE INTERVIEW QUESTIONS
  // =========================================================================
  {
    id: 'tell-me-about-yourself',
    weight: 12,
    phrases: [
      'tell me about yourself',
      'about yourself',
      'introduce yourself',
      'walk me through your background',
      'walk me through your resume',
      'who is judiel',
      'who are you',
      'tell me about judiel',
      'elevator pitch',
      'sino ka',
      'kinsa ka',
      'kinsa si judiel',
    ],
    terms: ['introduce', 'introduction', 'background', 'bio', 'story', 'profile', 'judiel'],
    reply: () => ({
      text: `I'm **${profile.fullName}** — a **4th-year BIT Computer Technology student** at **CTU – Argao Campus** currently interning in the **${profile.department}** at **Mercedes-Benz Group Services Phils., Inc. (MBGSP)**.\n\nI started in computer hardware and microcontroller programming (**C, C++, Arduino, ESP32**), then transitioned into software and web development. Today I build internal enterprise workflow apps with **Power Platform & SQL Server** alongside full-stack web apps like **BITTrack** using **TypeScript, React, Supabase, and PostgreSQL**.`,
      actions: [{ label: 'Read About Section', scrollTo: 'about' }],
      followUps: ['Why hire Judiel?', 'MBGSP Internship', 'Tell me about BITTrack', 'Hardware roots'],
    }),
  },
  {
    id: 'why-hire-you',
    weight: 13,
    phrases: [
      'why should we hire',
      'why hire you',
      'why hire judiel',
      'why should i hire',
      'what sets you apart',
      'what makes you different',
      'what makes you unique',
      'what can you bring',
      'value you bring',
      'why pick you',
      'why choose you',
    ],
    terms: ['stand out', 'value', 'unique', 'hire you'],
    reply: () => ({
      text: `Three things set Judiel apart as an early-career developer:\n• **Real enterprise exposure**: He ships practical internal tools inside **MBGSP's Business Solutions – Web Dev Department** with clean UX and data discipline.\n• **Full product ownership**: He designed, architected, and deployed **BITTrack** end-to-end as a live PWA used to solve a real student OJT problem.\n• **Fast, systems-first learner**: Starting from **C, C++, and hardware** gave him strong debugging habits and the adaptability to pick up new stacks quickly.`,
      actions: [
        { label: 'View Projects', scrollTo: 'works' },
        {
          label: 'Email Judiel',
          href: `mailto:${profile.email}?subject=${encodeURIComponent('Interview / Role Opportunity — DIEL.DEV')}`,
        },
      ],
      followUps: ['Strengths & weaknesses', 'Proudest project?', 'Career goals', 'How to contact?'],
    }),
  },
  {
    id: 'strengths-and-weaknesses',
    weight: 13,
    phrases: [
      'strengths and weaknesses',
      'strength and weakness',
      'pros and cons',
    ],
    terms: [],
    reply: () => ({
      text: `**Strengths**:\n• Turning messy manual workflows into clean, usable web or Power Platform apps.\n• Strong adaptability — smoothly bridging hardware roots (**C/C++**) with modern web (**React/TypeScript**) and enterprise tools.\n• High attention to UI clarity, responsiveness, and edge-case handling.\n\n**Area of Growth**:\n• Sometimes tending to over-polish UI details early on. He actively manages this by shipping a working core version first, gathering real feedback, and refining iteratively.`,
      actions: [{ label: 'Inspect 3D Skills', scrollTo: 'skills' }],
      followUps: ['Proudest project?', 'How does he debug?', 'Teamwork style', 'Career goals'],
    }),
  },
  {
    id: 'strengths',
    weight: 12,
    phrases: [
      'greatest strength',
      'biggest strength',
      'your strengths',
      'his strengths',
      'what are you good at',
      'what is he good at',
      'best skill',
      'strongest skill',
    ],
    terms: ['strength', 'strengths', 'superpower', 'strongest', 'excel'],
    reply: () => ({
      text: `Judiel's biggest strengths are **practical problem-solving, fast learning, and clean UI execution**.\n\nBecause he started with **C, C++, and hardware**, he thinks carefully about data flow and reliability — while still caring deeply about making interfaces intuitive and pleasant for everyday users (as seen in **BITTrack** and his **MBGSP** internal app).`,
      actions: [{ label: 'View Projects', scrollTo: 'works' }],
      followUps: ['Biggest weakness?', 'Proudest project?', 'Tech Stack'],
    }),
  },
  {
    id: 'weaknesses',
    weight: 12,
    phrases: [
      'biggest weakness',
      'greatest weakness',
      'your weakness',
      'his weakness',
      'area of improvement',
      'areas to improve',
      'area for growth',
      'what do you struggle with',
    ],
    terms: ['weakness', 'weaknesses', 'struggle', 'flaw', 'weak'],
    reply: () => ({
      text: `Judiel's honest growth area is **over-polishing details too early** — wanting every animation, edge case, and layout to feel spotless right away.\n\nHe actively counters this by prioritizing a **clean working MVP first**, validating real functionality with users or mentors, and then doing focused polish passes afterward.`,
      actions: [],
      followUps: ['Greatest strengths?', 'How does he work in a team?', 'Career goals'],
    }),
  },
  {
    id: 'challenge-star',
    weight: 12,
    phrases: [
      'proudest project',
      'favorite project',
      'biggest challenge',
      'hardest problem',
      'difficult problem',
      'challenging project',
      'problem you solved',
      'problem he solved',
      'greatest achievement',
      'biggest achievement',
      'proud of',
    ],
    terms: ['challenge', 'challenging', 'achievement', 'accomplishment', 'proudest', 'hardest', 'star'],
    reply: () => ({
      text: `**Proudest Build — BITTrack (STAR)**:\n• **Situation**: BIT OJT students relied on paper DTRs, manual spreadsheets, and chasing physical signatures — leading to miscounted 1,700-hour logs.\n• **Action**: Built an installable **TypeScript + React + Supabase + PostgreSQL PWA** with AI-assisted paper DTR scanning, day-by-day verification, AI weekly journals, a 3-step digital signing workflow, and a Coordinator review portal.\n• **Result**: Turned a fragmented paper process into one fast, mobile-friendly workflow deployed live on Vercel.\n\nAt **MBGSP**, he also solved SharePoint delegation limits using delegation-safe queries, local caching, and custom pagination.`,
      actions: [
        ...(bittrack?.liveUrl
          ? [{ label: 'Open BITTrack', href: bittrack.liveUrl, external: true }]
          : []),
        { label: 'View Projects', scrollTo: 'works' },
      ],
      followUps: ['MBGSP Internship', 'How does he debug?', 'Why hire Judiel?'],
    }),
  },
  {
    id: 'why-transition-web',
    weight: 12,
    phrases: [
      'why web development',
      'why did you switch',
      'why transition',
      'hardware to web',
      'from hardware to',
      'why software',
      'why coding',
      'why programming',
      'why become a developer',
    ],
    terms: ['transition', 'transitioned', 'passion', 'motivation', 'inspired'],
    reply: () => ({
      text: `Judiel started with **hardware, Arduino, ESP32, and C/C++** in BIT Computer Technology, which built his love for making systems actually work.\n\nJoining **MBGSP's Business Solutions – Web Dev Department** showed him how fast web and enterprise apps can impact real teams every day — anyone can open a browser or phone and immediately use what you built. That blend of systems thinking and visual craft is what hooked him on web development.`,
      actions: [{ label: 'See Experience Timeline', scrollTo: 'resume' }],
      followUps: ['Hardware roots', 'MBGSP Internship', 'Career goals'],
    }),
  },
  {
    id: 'teamwork-culture',
    weight: 11,
    phrases: [
      'work in a team',
      'working in a team',
      'handle feedback',
      'handle criticism',
      'handle conflict',
      'code review',
      'work style',
      'collaboration style',
      'difficult teammate',
    ],
    terms: ['team', 'teamwork', 'feedback', 'criticism', 'conflict', 'communication', 'culture', 'mentor', 'mentors'],
    reply: () => ({
      text: `Judiel thrives in collaborative, feedback-driven teams. During his **MBGSP internship**, he works alongside developers and stakeholders — clarifying requirements early, welcoming code and UX feedback without ego, keeping Git commits clean, and focusing on solutions rather than blame when issues come up.`,
      actions: [],
      followUps: ['How does he debug?', 'Why hire Judiel?', 'Availability & setup'],
    }),
  },
  {
    id: 'debugging-learning',
    weight: 11,
    phrases: [
      'how do you learn',
      'how does he learn',
      'how do you debug',
      'how does he debug',
      'when stuck',
      'problem solving',
      'approach to learning',
      'new technology',
      'fast learner',
      'currently learning',
      'learning right now',
    ],
    terms: ['debug', 'debugging', 'stuck', 'learn', 'learning', 'adapt', 'adaptable', 'troubleshoot', 'explore', 'exploring'],
    reply: () => ({
      text: `**Debugging & Learning Approach**:\n1. **Reproduce & isolate** the smallest failing case rather than guessing.\n2. **Read docs & inspect data/state** directly (DevTools, SQL queries, network payloads).\n3. **Learn by shipping** — he picked up TypeScript, Supabase/PostgreSQL, and Microsoft Power Platform by building real working apps (**BITTrack** and **MBGSP** tools) instead of staying stuck in tutorials.\n\nRight now he's deepening **full-stack TypeScript/React architecture, SQL data modeling, and practical AI integrations**.`,
      actions: [{ label: 'Inspect 3D Skills', scrollTo: 'skills' }],
      followUps: ['Tech Stack', 'Proudest project?', 'Career goals'],
    }),
  },
  {
    id: 'career-goals',
    weight: 11,
    phrases: [
      '5 years',
      'five years',
      '3 years',
      'three years',
      'where do you see yourself',
      'career goals',
      'career plan',
      'future plans',
      'after graduation',
      'next step',
      'long term',
    ],
    terms: ['goal', 'goals', 'future', 'ambition', 'aspiration', 'graduation', 'graduate', 'roadmap'],
    reply: () => ({
      text: `**Short-term**: Finish his **MBGSP internship** strongly, graduate with his **BIT – Computer Technology** degree from CTU – Argao Campus, and keep growing real projects like **BITTrack**.\n\n**3–5 Years**: Grow into a well-rounded **Full-Stack / Enterprise Web Engineer** capable of owning production web systems end-to-end — from clean frontend architecture and databases to cloud deployment and AI-powered workflows.`,
      actions: [{ label: 'See Experience Timeline', scrollTo: 'resume' }],
      followUps: ['Availability & setup', 'Why hire Judiel?', 'How to contact?'],
    }),
  },
  {
    id: 'work-setup-availability',
    weight: 11,
    phrases: [
      'work setup',
      'work arrangement',
      'available for',
      'are you available',
      'is he available',
      'open to remote',
      'open to work',
      'full time',
      'part time',
      'can you relocate',
      'time zone',
      'when can you start',
    ],
    terms: [
      'remote',
      'hybrid',
      'onsite',
      'on-site',
      'relocate',
      'relocation',
      'timezone',
      'schedule',
      'availability',
      'available',
      'freelance',
      'collaborate',
      'collaboration',
      'opportunity',
      'opportunities',
      'hiring',
      'hire',
      'interview',
    ],
    reply: () => ({
      text: `Judiel is based in **${profile.location} (PHT / UTC+8)** and is currently completing his **MBGSP Web Development Internship**.\n\nHe's **open to connecting** about upcoming developer roles, remote/hybrid/Cebu-based opportunities, freelance web projects, and Power Platform collaborations. Reach out directly at **${profile.email}** — he typically replies within 24 hours.`,
      actions: [
        {
          label: 'Email Judiel',
          href: `mailto:${profile.email}?subject=${encodeURIComponent('Opportunity / Interview Inquiry — DIEL.DEV')}`,
        },
        { label: 'Copy Email', copyEmail: true },
      ],
      followUps: ['Resume / CV', 'Why hire Judiel?', 'Salary expectations?'],
    }),
  },
  {
    id: 'salary',
    weight: 12,
    phrases: [
      'expected salary',
      'salary expectation',
      'salary expectations',
      'how much do you charge',
      'hourly rate',
      'project rate',
      'compensation expectation',
    ],
    terms: ['salary', 'compensation', 'pay', 'rate', 'budget', 'stipend', 'pricing', 'quote'],
    reply: () => ({
      text: `Judiel's priority is **impactful engineering work, strong mentorship, and growth**. He's flexible and happy to discuss fair compensation or project scope directly once the role requirements or project deliverables are clear.\n\nDrop him a quick note with the details and he'll reply promptly!`,
      actions: [
        {
          label: 'Discuss via Email',
          href: `mailto:${profile.email}?subject=${encodeURIComponent('Role / Project Scope Inquiry — DIEL.DEV')}`,
        },
      ],
      followUps: ['Availability & setup', 'Why hire Judiel?', 'Resume / CV'],
    }),
  },
  {
    id: 'resume-cv',
    weight: 11,
    phrases: ['your resume', 'his resume', 'download cv', 'download resume', 'send cv', 'see cv'],
    terms: ['resume', 'cv', 'pdf', 'curriculum'],
    reply: () => ({
      text: `You can request Judiel's latest **CV / Resume PDF** directly by emailing **${profile.email}**, or review his live **Experience Timeline**, **Projects**, and **GitHub** right here on **DIEL.DEV**.`,
      actions: [
        {
          label: 'Request CV via Email',
          href: `mailto:${profile.email}?subject=${encodeURIComponent('CV / Resume Request — DIEL.DEV')}`,
        },
        { label: 'See Experience', scrollTo: 'resume' },
        { label: 'GitHub', href: profile.githubUrl, external: true },
      ],
      followUps: ['MBGSP Internship', 'Tell me about BITTrack', 'Tech Stack'],
    }),
  },
  {
    id: 'personality-hobbies',
    weight: 10,
    phrases: [
      'free time',
      'outside of work',
      'outside work',
      'outside coding',
      'fun fact',
      'for fun',
      'what do you like',
      'about his personality',
      'think solve build',
      'personal motto',
      'your motto',
      'his motto',
      'rubiks cube',
      "rubik's cube",
    ],
    terms: [
      'hobby',
      'hobbies',
      'personality',
      'interests',
      'weekend',
      'relax',
      'fun',
      'chess',
      'cubing',
      'cube',
      'motto',
      'philosophy',
    ],
    reply: () => ({
      text: `Judiel lives by three connected hobbies — **THINK · SOLVE · BUILD**:\n• **THINK (Chess)**: Planning moves ahead and weighing strategic trade-offs.\n• **SOLVE (Rubik's Cube)**: Spotting patterns and applying clean algorithms (the inspiration behind the **DIEL.DEV** 3×3 cube logo and startup intro!).\n• **BUILD (Coding)**: Turning logic into reliable enterprise workflows and polished interactive web apps.`,
      actions: [{ label: 'See About & Motto', scrollTo: 'about' }],
      followUps: ['Tell me about BITTrack', 'Hardware roots', 'Portfolio easter eggs'],
    }),
  },

  // =========================================================================
  // 2. PORTFOLIO & TECHNICAL DEEP-DIVES
  // =========================================================================
  {
    id: 'bittrack',
    weight: 11,
    phrases: ['tell me about bittrack', 'what is bittrack', 'bit track'],
    terms: ['bittrack', 'bitty', 'dtr', 'ojt app', 'hour tracker', 'mini games', 'gear catch', 'pwa'],
    reply: () => ({
      text: `**BITTrack** is Judiel's flagship full-stack PWA for BIT Computer Technology OJT students. It tracks **1,700 required hours**, scans paper DTRs with AI day-by-day review, writes weekly journals with AI, handles a **3-step digital Student → Supervisor → Coordinator signing workflow**, and includes **Bitty** (an in-app AI assistant) plus offline mini-games.\n\nBuilt with **TypeScript, React, Vite, Tailwind CSS, Supabase, PostgreSQL, and Vercel**.`,
      actions: [
        ...(bittrack?.liveUrl
          ? [{ label: 'Open Live App', href: bittrack.liveUrl, external: true }]
          : []),
        { label: 'View Projects', scrollTo: 'works' },
      ],
      followUps: ['Request Management App', 'Tech Stack', 'Proudest project?'],
    }),
  },
  {
    id: 'request-app',
    weight: 11,
    phrases: ['request management', 'request app', 'request queue', 'internal app'],
    terms: ['triage', 'excel export', 'shared mailbox', 'delegation'],
    reply: () => ({
      text: `The **Request Management App** is an internal enterprise app Judiel built during his MBGSP internship using **Power Apps, Power Automate, SharePoint, and Fluent UI**. It supports role-based requester/handler views, automated email notifications, delegation-safe SharePoint querying with local caching & custom pagination, and structured Excel exports.\n\n*(Source code and internal corporate data remain private under MBGSP confidentiality.)*`,
      actions: [{ label: 'View Projects', scrollTo: 'works' }],
      followUps: ['MBGSP Internship', 'Power Platform skills', 'Tell me about BITTrack'],
    }),
  },
  {
    id: 'mbgsp',
    weight: 10,
    phrases: ['mbgsp internship', 'business solutions', 'current role', 'current job', 'where do you work', 'where does he work'],
    terms: ['mbgsp', 'mercedes', 'intern', 'internship', 'ojt', 'company', 'workplace', 'department'],
    reply: () => ({
      text: `Judiel is currently a **Web Development Intern** at **${profile.company} (${profile.companyShort})** in the **${profile.department}** (Jun 2026 — Present, ${profile.location}).\n\nThat's where he transitioned from hardware roots into enterprise web development — building internal workflow apps with **Power Apps, Power Automate, SharePoint, and SQL Server (SSMS)** alongside modern interfaces with **React & C#**.`,
      actions: [{ label: 'See Experience Timeline', scrollTo: 'resume' }],
      followUps: ['Request Management App', 'Power Platform skills', 'CTU Education'],
    }),
  },
  {
    id: 'education',
    weight: 10,
    phrases: ['where do you study', 'where does he study', 'what course', 'what degree', 'asa ka nag school'],
    terms: ['ctu', 'argao', 'school', 'college', 'university', 'course', 'degree', 'program', 'student', 'education', 'study'],
    reply: () => ({
      text: `Judiel is a **4th-year student** taking **${profile.program}** at **${profile.school}** (2023 — Present).\n\nHis coursework started deep in **computer hardware, electronics, and microcontroller programming (C, C++, Arduino, ESP32)** before he expanded into enterprise and full-stack web development.`,
      actions: [{ label: 'See Experience Timeline', scrollTo: 'resume' }],
      followUps: ['Hardware roots', 'MBGSP Internship', 'Career goals'],
    }),
  },
  {
    id: 'hardware',
    weight: 10,
    phrases: ['hardware roots', 'what hardware', 'embedded systems'],
    terms: ['hardware', 'arduino', 'esp32', 'microcontroller', 'microcontrollers', 'embedded', 'electronics', 'c++', 'c', 'roots'],
    reply: () => ({
      text: `Judiel's technical journey started in **computer hardware and embedded systems** at **CTU – Argao Campus** — writing **C and C++** for **Arduino and ESP32** microcontrollers.\n\nThat hands-on foundation taught him structured logic and low-level troubleshooting before he transitioned into web development at **MBGSP**.`,
      actions: [
        { label: 'See Timeline', scrollTo: 'resume' },
        { label: 'Inspect 3D Skills', scrollTo: 'skills' },
      ],
      followUps: ['Why transition to web?', 'MBGSP Internship', 'Tech Stack'],
    }),
  },
  {
    id: 'power-platform',
    weight: 9,
    phrases: ['power platform', 'power apps', 'power automate', 'fluent ui', 'low code'],
    terms: ['powerapps', 'powerautomate', 'sharepoint', 'fluent', 'microsoft', 'workflow', 'workflows'],
    reply: () => ({
      text: `On the Microsoft enterprise side, Judiel builds with **Power Apps** (canvas apps, role-based UI, delegation-safe querying), **Power Automate** (approval flows, email alerts, Excel exports), **SharePoint** (list schemas & permissions), **Fluent UI**, and **SQL Server (SSMS)**.`,
      actions: [{ label: 'Inspect 3D Skills', scrollTo: 'skills' }],
      followUps: ['Request Management App', 'Databases & Backend', 'Web Stack'],
    }),
  },
  {
    id: 'databases',
    weight: 9,
    phrases: ['sql server', 'row level security'],
    terms: ['database', 'databases', 'sql', 'ssms', 'supabase', 'postgres', 'postgresql', 'backend', 'auth', 'rls', 'c#', 'csharp'],
    reply: () => ({
      text: `For databases and backend work, Judiel uses **PostgreSQL & Supabase** (authentication, Row-Level Security, normalized relational schemas — powering **BITTrack**), **Microsoft SQL Server (SSMS)** for enterprise querying & reporting, and **C#** for typed OOP backend logic.`,
      actions: [{ label: 'Inspect 3D Skills', scrollTo: 'skills' }],
      followUps: ['Tell me about BITTrack', 'Power Platform skills', 'Tech Stack'],
    }),
  },
  {
    id: 'ai-tools',
    weight: 10,
    phrases: [
      'ai tools',
      'ai workflow',
      'claude code',
      'google antigravity',
      'ai agents',
      'use ai',
      'uses ai',
    ],
    terms: ['ai', 'claude', 'gemini', 'antigravity', 'codex', 'agentic', 'llm', 'prompt'],
    reply: () => ({
      text: `Judiel integrates modern **AI & Agentic tools** into his daily engineering workflow while keeping strong fundamentals:\n• **Claude Code** — agentic terminal workflows, multi-file refactors, and debugging.\n• **Gemini** — multimodal reasoning, UI iteration, and AI-powered app workflows.\n• **Antigravity** — agent-first IDE orchestration, live browser verification, and UI craft.\n• **Codex** — autonomous prototyping and code generation.\n\nYou can inspect all 4 on the right-hand **AI & Agents** column of his 3D Skills keyboard!`,
      actions: [{ label: 'Explore AI & Agents Column', scrollTo: 'skills' }],
      followUps: ['Tech Stack', 'Tell me about BITTrack', 'How does he debug?'],
    }),
  },
  {
    id: 'skills',
    weight: 8,
    phrases: ['tech stack', 'programming languages', 'what languages', 'what tools', 'web stack'],
    terms: [
      'skill',
      'skills',
      'stack',
      'tech',
      'technology',
      'technologies',
      'language',
      'languages',
      'tool',
      'tools',
      'framework',
      'frameworks',
      'react',
      'typescript',
      'javascript',
      'tailwind',
      'vite',
      'html',
      'css',
      'git',
      'vercel',
      'frontend',
    ],
    reply: () => ({
      text: `Judiel's **24-tool stack** spans 5 organized areas:\n• **Languages & Web**: HTML, CSS, JavaScript, TypeScript, React, C, C++, C#\n• **Power Platform**: Power Apps, Power Automate, SharePoint\n• **Databases**: PostgreSQL, Supabase, SQL Server (SSMS)\n• **Tools & Styling**: Tailwind CSS, Fluent UI, Vite, Git, GitHub, Vercel\n• **AI & Agents**: Claude Code, Gemini, Antigravity, Codex\n\nYou can hover or click every keycap on his interactive 3D keyboard in the Skills section!`,
      actions: [{ label: 'Explore 3D Skills Keyboard', scrollTo: 'skills' }],
      followUps: ['AI tools & workflow', 'Tell me about BITTrack', 'Power Platform skills'],
    }),
  },
  {
    id: 'projects',
    weight: 8,
    phrases: ['what projects', 'show projects', 'work samples', 'what have you built', 'what has he built'],
    terms: ['project', 'projects', 'portfolio', 'built', 'apps', 'github', 'repo', 'code'],
    reply: () => ({
      text: `Judiel currently highlights two flagship projects:\n1. **Request Management App** — Internal enterprise workflow & reporting app built during his MBGSP OJT (Power Apps, Power Automate, SharePoint, Fluent UI).\n2. **BITTrack** — Live full-stack OJT companion PWA for BIT CompTech students (TypeScript, React, Supabase, PostgreSQL, Vercel).\n\nMore repos are available on his GitHub profile.`,
      actions: [
        { label: 'View Projects', scrollTo: 'works' },
        { label: 'GitHub Profile', href: profile.githubUrl, external: true },
      ],
      followUps: ['Tell me about BITTrack', 'Request Management App', 'Proudest project?'],
    }),
  },
  {
    id: 'contact',
    weight: 9,
    phrases: ['how to contact', 'how can i reach', 'contact info', 'where are you from', 'where is he from', 'taga asa'],
    terms: ['contact', 'email', 'mail', 'reach', 'facebook', 'fb', 'instagram', 'ig', 'social', 'socials', 'location', 'cebu', 'philippines'],
    reply: () => ({
      text: `You can reach Judiel in **${profile.location}** via:\n• **Email**: ${profile.email}\n• **GitHub**: @alcariajudielvincent-dev\n• **Instagram**: @judiel_alcaria\n• **Facebook**: linked in the Hire Me & Hero sections\n\nOr fill out the **Send a Message** form right in the Hire Me section!`,
      actions: [
        { label: 'Jump to Hire Me', scrollTo: 'contact' },
        { label: 'Copy Email', copyEmail: true },
      ],
      followUps: ['Availability & setup', 'Resume / CV', 'Why hire Judiel?'],
    }),
  },
  {
    id: 'easter-egg',
    weight: 9,
    phrases: ['how did you build this', 'built this website', 'built this site', 'portfolio easter eggs', 'cyber suit'],
    terms: ['suit', 'visor', 'glasses', 'rubik', 'cube', 'keyboard', 'sound', 'thock', 'easter'],
    reply: () => ({
      text: `Good eye! **DIEL.DEV** is built with React, Vite, Tailwind CSS, and Framer Motion — featuring custom touches like the solving **3D Rubik's Cube** startup intro, the clickable **20-key mechanical keyboard** with synthesized switch sounds, the **scroll-illuminated Experience spine**, and the **Steel Cobalt Cyber-Tech Suit + glowing AR visor** hidden inside his About Me portrait!`,
      actions: [
        { label: 'Try Cyber-Suit Reveal', scrollTo: 'about' },
        { label: 'Try 3D Keyboard', scrollTo: 'skills' },
      ],
      followUps: ['Tell me about yourself', 'Tech Stack', 'Tell me about BITTrack'],
    }),
  },
  {
    id: 'greeting',
    weight: 4,
    phrases: ['good morning', 'good afternoon', 'good evening', 'how are you', 'whats up'],
    terms: ['hi', 'hello', 'hey', 'yo', 'sup', 'kumusta', 'kamusta', 'maayong'],
    reply: () => ({
      text: `Hey! Glad you stopped by **DIEL.DEV**. Feel free to ask me any interview question — like *"Tell me about yourself"*, *"Why should we hire you?"*, or *"Tell me about BITTrack"*!`,
      actions: [],
      followUps: QUICK_PROMPTS,
    }),
  },
  {
    id: 'thanks',
    weight: 4,
    phrases: ['thank you', 'appreciate it', 'looks great', 'good job'],
    terms: ['thanks', 'ty', 'salamat', 'awesome', 'cool', 'nice', 'great', 'love', 'impressive'],
    reply: () => ({
      text: `Thank you! Really appreciate you exploring Judiel's portfolio. If you'd like to connect or schedule a chat, feel free to send him a message anytime.`,
      actions: [
        { label: 'Jump to Hire Me', scrollTo: 'contact' },
        {
          label: 'Email Judiel',
          href: `mailto:${profile.email}?subject=${encodeURIComponent('Hello from DIEL.DEV')}`,
        },
      ],
      followUps: ['Why hire Judiel?', 'Tell me about BITTrack', 'Availability & setup'],
    }),
  },
];

export function generateAssistantReply(rawInput) {
  const clean = normalize(rawInput);
  if (!clean) {
    return {
      text: `Ask me any interview question about Judiel — like *"Tell me about yourself"*, *"Why hire you?"*, *"Strengths & weaknesses"*, or about his projects!`,
      actions: [],
      followUps: QUICK_PROMPTS,
    };
  }

  let bestIntent = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    let score = 0;

    if (intent.phrases) {
      for (const phrase of intent.phrases) {
        if (clean.includes(phrase)) {
          // Strong precision boost for exact multi-word interview phrasing
          score += intent.weight * 4;
        }
      }
    }

    if (intent.terms) {
      for (const term of intent.terms) {
        if (matchTerm(clean, term)) {
          score += intent.weight * (term.includes(' ') ? 2 : 1);
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent) {
    return bestIntent.reply();
  }

  // Polite, helpful fallback with direct email handoff carrying their exact question
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Question from DIEL.DEV Portfolio'
  )}&body=${encodeURIComponent(`Hi Judiel,\n\n${rawInput.trim()}\n`)}`;

  return {
    text: `That's a great question for Judiel directly! I can answer interview questions about his **background, strengths, projects (BITTrack & MBGSP), tech stack, career goals, and availability** — or you can send that exact question straight to his inbox.`,
    actions: [
      { label: 'Email This Question', href: mailHref },
      { label: 'Copy Email', copyEmail: true },
    ],
    followUps: ['Tell me about yourself', 'Why hire Judiel?', 'Proudest project?', 'Tech Stack'],
  };
}
