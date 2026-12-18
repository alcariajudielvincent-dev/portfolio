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
  department: 'Web Development Department',
  program: 'Bachelor of Industrial Technology — Major in Computer Technology',
  yearLevel: '4th Year (Ongoing)',
  school: 'Cebu Technological University – Argao Campus',
  location: 'Cebu, Philippines',

  heroIntro:
    'A 4th-year Computer Technology student and Web Development Intern at Mercedes-Benz Group Services Phils., Inc., building internal workflow apps with Power Platform and clean modern interfaces with React.',

  aboutBio:
    "I'm a 4th-year Bachelor of Industrial Technology — Major in Computer Technology student at Cebu Technological University – Argao Campus, currently completing my internship in the Web Development Department at Mercedes-Benz Group Services Phils., Inc. I focus on building practical internal workflow applications with Power Apps, Power Automate, SharePoint, and SQL Server alongside clean, responsive web interfaces using React, JavaScript, HTML, CSS, and C#.",

  // Drop your portrait into public/profile.jpg (supports regular headshot or transparent cutout)
  profileImage: '/profile.jpg?v=2',

  // Drop your PDF into public/resume.pdf and set showResumeButton to true
  resumeUrl: '/resume.pdf',
  showResumeButton: false,

  // Public contact & form configuration (leave empty "" until ready)
  githubUrl: 'https://github.com/alcariajudielvincent-dev',
  linkedinUrl: '',
  email: '',
  contactEndpoint: '', // Optional: Formspree or Web3Forms POST endpoint URL

  marqueeItems: [
    'Web Development Intern',
    'Power Apps & Automate',
    'SharePoint & SQL Server',
    'React · HTML · CSS · JS · C#',
  ],

  // 9 Core Skills displayed with official full-color logos
  coreSkills: [
    {
      id: 'html5',
      name: 'HTML5',
      category: 'Web & Frontend',
      logoKey: 'html5',
      description: 'Semantic page structure and accessible document foundations.',
    },
    {
      id: 'css3',
      name: 'CSS3',
      category: 'Web & Frontend',
      logoKey: 'css3',
      description: 'Responsive grid and flexbox layouts with clean visual hierarchy.',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Web & Frontend',
      logoKey: 'javascript',
      description: 'Modern ES6+, async data handling, and client-side application logic.',
    },
    {
      id: 'react',
      name: 'React',
      category: 'Web & Frontend',
      logoKey: 'react',
      description: 'Component-based user interfaces, hooks, and interactive state flows.',
    },
    {
      id: 'csharp',
      name: 'C#',
      category: 'Backend & Database',
      logoKey: 'csharp',
      description: 'Object-oriented programming, typed business logic, and backend foundations.',
    },
    {
      id: 'sql',
      name: 'SQL Server',
      category: 'Backend & Database',
      logoKey: 'sqlserver',
      description:
        'Relational database design, queries, and data management using SQL Server Management Studio (SSMS).',
    },
    {
      id: 'power-apps',
      name: 'Power Apps',
      category: 'Power Platform',
      logoKey: 'powerapps',
      description: 'Internal canvas applications, Fluent UI controls, and role-based screens.',
    },
    {
      id: 'power-automate',
      name: 'Power Automate',
      category: 'Power Platform',
      logoKey: 'powerautomate',
      description: 'Multi-step approval flows, email notifications, and automated exports.',
    },
    {
      id: 'sharepoint',
      name: 'SharePoint',
      category: 'Power Platform',
      logoKey: 'sharepoint',
      description: 'Structured list schemas, permissions, and delegation-safe queries.',
    },
  ],

  // Quiet secondary row underneath Core Skills
  secondaryTools: [
    { id: 'tailwind', name: 'Tailwind CSS', logoKey: 'tailwind' },
    { id: 'vite', name: 'Vite', logoKey: 'vite' },
    { id: 'fluent-ui', name: 'Fluent UI', logoKey: 'fluentui' },
    { id: 'git', name: 'Git & GitHub', logoKey: 'git' },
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
    {
      id: 'independent',
      period: '2026',
      organization: 'Independent & Academic Projects',
      role: 'Web Application Developer',
      details:
        'Building minimalist web tools including BITTrack for college interns.',
    },
  ],
};
