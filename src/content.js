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
    viewOnGithub: 'GitHub',
    projectViewOnGithub: 'View on GitHub',
    viewOnLinkedin: 'LinkedIn',
    projectTechnologies: 'technologies',
  },
  site: {
    name: 'Rivu Ghosh',
    navigationLabel: 'Portfolio',
    navigationAriaLabel: 'Rivu Ghosh, portfolio home',
    title: 'Rivu Ghosh – Portfolio',
    description: 'Rivu Ghosh — first-year CSE (AI-ML) student building toward machine learning.',
    tagline: 'First-year CSE (AI-ML) student building toward machine learning.',
    portrait: `${import.meta.env.BASE_URL}Rivu-Photo.jpeg`,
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
    ctaLabel: 'Explore my work',
    contactLabel: 'Contact me',
    interactionHint: 'Hover or tap the bubbles',
    tiles: [
      { label: '01', title: 'Who I am', target: 'about' },
      { label: '02', title: 'Where I’m learning', target: 'education' },
      { label: '03', title: 'What I work with', target: 'skills' },
      { label: '04', title: 'What I’ve built', target: 'projects' },
      { label: '05', title: 'Let’s talk', target: 'contact' },
    ],
    bubbles: [
      {
        label: 'Education',
        preview: 'B.TECH CSE (AI-ML), 1ST YEAR',
        target: 'education',
      },
      {
        label: 'Skills',
        preview: 'Python, C programming, Git; Scikit-learn and PyTorch',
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
    bio: [
      'I’m Rivu Ghosh, a first-year B.Tech Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning. My goal is a career in machine learning, and I build projects to develop the skills it requires.',
      'My work so far spans three areas. STEM-Coding-Website is a gamified e-learning platform that helps middle school students in Classes 5 to 8 visualise everyday STEM concepts. Snake-Game-In-C is a Snake game written in C. FIFA-Probability simulates the 2026 FIFA World Cup in Python using a custom mathematical model and compares predicted tournament progression with real-world performance. For that project I used Pandas to clean the data, and I use NumPy and Matplotlib for numerical work and visualisation.',
      'Outside of technology, I am a football fan and a supporter of FC Barcelona.',
    ],
  },

  education: {
    heading: 'Education',
    entries: [
      {
        qualification: 'B.TECH CSE (AI-ML), 1ST YEAR',
        institution: 'SRM Institute of Science and Technology, Ramapuram, Chennai',
        details: 'I am pursuing a B.Tech in Computer Science and Engineering with a specialisation in Artificial Intelligence and Machine Learning at SRM Institute of Science and Technology, Ramapuram campus, Chennai. Currently in my first year, I am building a strong foundation in programming, mathematics and the sciences, with coursework in Programming for Problem Solving using C, Python-based computational work and Physics. Alongside my classes, I turn what I learn into projects, from a Snake game in C to a World Cup simulation in Python. My focus is on building the skills needed for a career in machine learning.',
      },
    ],
  },

  skills: {
    heading: 'Skills',
    groups: [
      {
        label: 'Working with',
        items: ['Python (NumPy, Pandas, Matplotlib)', 'C programming', 'Git version control and workflow management'],
      },
      {
        label: 'Learning',
        items: ['Scikit-learn and PyTorch', 'Mathematics for machine learning', 'GDScript (game development fundamentals)'],
      },
    ],
  },

  projects: {
    heading: 'Projects',
    builtWithLabel: 'Built with',
    openLabel: 'Open on GitHub',
    previousLabel: 'Previous project',
    nextLabel: 'Next project',
    dragHint: 'Drag or swipe',
    carouselLabel: 'Projects carousel',
    fpsMonitorLabel: 'Development FPS meter',
    fpsMonitorTitle: 'FPS monitor',
    fpsLiveLabel: 'Live',
    fpsMinimumLabel: 'Min / 3s',
    fpsSlowFramesLabel: 'Frames over 41ms',
    fpsNoSlowFrames: 'No frames over 41ms',
    items: [
      {
        name: 'STEM-Coding-Website',
        language: 'JavaScript',
        description: 'A gamified e-learning platform website for STEM-based education, designed for middle school students (Class 5–8) to help them visualize everyday concepts and understand them properly.',
        tech: ['JavaScript'],
        repo: 'https://github.com/Rivu-Codez/STEM-Coding-Website',
      },
      {
        name: 'Snake-Game-In-C',
        language: 'C',
        description: 'A Snake game made in the C programming language.',
        tech: ['C'],
        repo: 'https://github.com/Rivu-Codez/Snake-Game-In-C',
      },
      {
        name: 'FIFA-Probability',
        language: 'Python',
        description: 'Simulating the 2026 FIFA World Cup in Python using a custom mathematical model, evaluating predicted tournament progression against real-world performance.',
        tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
        repo: 'https://github.com/Rivu-Codez/FIFA-Probability',
      },
    ],
  },

  contact: {
    heading: 'Contact',
    intro: 'I am looking for internship opportunities and hackathon teams to join. If you have a role, a project or a team that could use a motivated machine learning student, I would be glad to hear from you.',
    github: 'https://github.com/Rivu-Codez',
    linkedin: 'https://www.linkedin.com/in/rivu-ghosh-abc2026/',
    emailParts: ['rivughosh2021', '@gmail.com'],
    emailLabel: 'Email me',
  },

  footer: {
    copyrightName: 'Rivu Ghosh',
  },
}
