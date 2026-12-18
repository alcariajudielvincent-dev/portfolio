export const profile = {
  name: 'Alex Mercer',
  monogram: 'AM',
  role: 'Software & Systems Engineer',
  tagline:
    'Building fast, minimalist web applications, resilient backends, and connected hardware-to-cloud systems.',
  location: 'San Francisco, CA',
  availability: 'Available for select projects',
  email: 'hello@alexmercer.dev',
  socials: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
  },
  about: {
    headline: 'Minimalist code. Measurable performance. End-to-end ownership.',
    bio: [
      'I am a developer focused on crafting clean, reliable software across the full stack—from tactile React interfaces and low-latency APIs to embedded hardware telemetry.',
      'I value simple architectures, clear documentation, and thoughtful UX details that stay out of the way so people can get work done faster.',
    ],
    highlights: [
      {
        label: 'Focus',
        value: 'Full-Stack Web, Systems & Connected Devices',
      },
      {
        label: 'Approach',
        value: 'Performance-first architecture with refined UI craft',
      },
      {
        label: 'Currently Exploring',
        value: 'Edge computing, real-time telemetry, and local-first apps',
      },
    ],
  },
  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'Layout',
      description: 'Responsive interfaces, state architecture, and smooth UI motion.',
      skills: [
        'React',
        'TypeScript',
        'JavaScript (ES6+)',
        'Tailwind CSS',
        'Framer Motion',
        'Vite',
        'HTML5 / CSS3',
      ],
    },
    {
      id: 'backend',
      title: 'Backend & Database',
      icon: 'Database',
      description: 'APIs, data modeling, authentication, and real-time pipelines.',
      skills: [
        'Node.js',
        'Express',
        'Python',
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'REST & WebSockets',
      ],
    },
    {
      id: 'hardware',
      title: 'Hardware & IoT',
      icon: 'Cpu',
      description: 'Microcontrollers, sensor networks, and edge-to-cloud telemetry.',
      skills: [
        'ESP32 / Arduino',
        'Raspberry Pi',
        'C / C++',
        'MQTT',
        'Serial / I2C / SPI',
        'Embedded Linux',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Workflow',
      icon: 'Wrench',
      description: 'Version control, containerization, testing, and CI/CD.',
      skills: [
        'Git & GitHub',
        'Docker',
        'Linux / CLI',
        'GitHub Actions',
        'Figma',
        'Postman',
        'VS Code',
      ],
    },
  ],
};
