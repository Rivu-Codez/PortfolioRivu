// All editable website text and links live in this file.
// Add or update content here without changing the component files.

export const content = {
  sectionNumbers: {
    about: '01',
    education: '02',
    skills: '03',
    projects: '04',
    contact: '05',
  },
  labels: {
    projectScreenshotPlaceholder: 'Screenshot coming later',
    viewOnGithub: 'View on GitHub',
    viewOnLinkedin: 'View on LinkedIn',
    projectTechnologies: 'technologies',
  },
  site: {
    name: 'Rivu Ghosh',
    title: 'Rivu Ghosh – Portfolio',
    description: 'Rivu Ghosh — first-year CSE (AI-ML) student building toward machine learning.',
    tagline: 'First-year CSE (AI-ML) student building toward machine learning.',
    portrait: '/Rivu-Photo.jpeg',
    portraitAlt: 'Portrait of Rivu Ghosh',
  },

  navigation: [
    { label: 'About', target: 'about' },
    { label: 'Education', target: 'education' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Contact', target: 'contact' },
  ],

  hero: {
    eyebrow: 'Portfolio',
    ctaLabel: 'View selected work',
    interactionHint: 'Hover or tap the bubbles',
    bubbles: [
      {
        label: 'Education',
        preview: 'B.Tech CSE (AI-ML), 1st year',
        target: 'education',
      },
      {
        label: 'Skills',
        preview: 'Python (NumPy, Matplotlib, Pandas), C, Git; learning AI tools',
        target: 'skills',
      },
      {
        label: 'Projects',
        preview: 'STEM-Coding-Website, Snake-Game-In-C and FIFA-Probability',
        target: 'projects',
      },
      {
        label: 'Contact',
        preview: 'GitHub, LinkedIn, Email me',
        target: 'contact',
      },
      {
        label: 'Interests',
        preview: 'Football fan — FC Barcelona supporter',
        target: null,
      },
    ],
  },

  about: {
    heading: 'About',
    bio: 'I’m Rivu Ghosh, a first-year B.Tech CSE (AI-ML) student building toward a career in machine learning. I learn by building and sharing honest progress through practical projects. I work with Python, NumPy, Matplotlib and Pandas for numerical work and visualisation, with C, and with Git. I’m also exploring game development with GDScript and I’m a football fan who supports FC Barcelona.',
  },

  education: {
    heading: 'Education',
    entries: [
      {
        qualification: 'B.Tech CSE (AI-ML), 1st year',
        institution: 'SRM University, Ramapuram, Chennai',
      },
    ],
  },

  skills: {
    heading: 'Skills',
    groups: [
      {
        label: 'Working With',
        items: ['Python (with NumPy, Matplotlib and Pandas)', 'C programming language', 'managing workflows using git'],
      },
      {
        label: 'Learning',
        items: ['GDScript (preliminary)', 'Mathematics for ML', 'Learning AI Tools'],
      },
    ],
  },

  projects: {
    heading: 'Projects',
    items: [
      {
        name: 'STEM-Coding-Website',
        language: 'JavaScript',
        description: 'A gamified e-learning platform website for STEM-based education, designed for middle school students (Class 5–8) to help them visualize everyday concepts and understand them properly.',
        tags: ['JavaScript'],
        repo: 'https://github.com/Rivu-Codez/STEM-Coding-Website',
        screenshot: null,
      },
      {
        name: 'Snake-Game-In-C',
        language: 'C',
        description: 'A Snake game made in the C programming language.',
        tags: ['C'],
        repo: 'https://github.com/Rivu-Codez/Snake-Game-In-C',
        screenshot: null,
      },
      {
        name: 'FIFA-Probability',
        language: 'Python',
        description: 'Simulating the 2026 FIFA World Cup in Python using a custom mathematical model, evaluating predicted tournament progression against real-world performance.',
        tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
        repo: 'https://github.com/Rivu-Codez/FIFA-Probability',
        screenshot: null,
      },
    ],
  },

  contact: {
    heading: 'Contact',
    intro: 'Interested in working with projects or learning together? Reach out',
    github: 'https://github.com/Rivu-Codez',
    linkedin: 'https://www.linkedin.com/in/rivu-ghosh-abc2026/',
    emailParts: ['rivughosh2021', '@gmail.com'],
    emailLabel: 'Email me',
  },

  footer: {
    copyrightName: 'Rivu Ghosh',
  },
}
