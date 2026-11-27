export const name = 'Gemmeli Vishnu Vardhan'
export const headline = 'MERN Stack Developer'
export const program = 'AAROHAN AI Fellowship 2026, Batch 2026'

export const education = {
  degree: 'B.Sc (Zoology)',
  college: 'Dr. Lankapalli Bullayya UG/PG College',
  university: 'Andhra University',
  institution: 'Dr. Lankapalli Bullayya UG/PG College, Andhra University',
  period: 'Aug 2023 - Present',
}

export const photo = 'https://api.careerezi.com/static/uploads/avatars/avatar_106_06ee39bad185.webp'
export const photoLocal = '/vishnu-vardhan.webp'
export const careerEzi = 'https://www.careerezi.com/u/vardhan'
export const email = '[EMAIL]'
export const linkedIn = '[LINKEDIN_PROFILE_URL]'
export const resume = '[RESUME_PDF]'

export const aboutContent = {
  eyebrow: 'About',
  title: 'A little about me',
  bio: 'I am a Zoology undergraduate pursuing a B.Sc at Dr. Lankapalli Bullayya UG/PG College, Andhra University. I build full-stack applications with the MERN stack. I am part of the AAROHAN AI Fellowship 2026, Batch 2026. I participated in Aarohan Hackathon 2026 with a team that placed 8th.',
  factsTitle: 'Quick facts',
  facts: [
    { label: 'Degree', value: education.degree, detail: education.institution, icon: 'degree' },
    { label: 'Fellowship', value: program, icon: 'fellowship' },
    { label: 'Hackathon result', value: 'Aarohan Hackathon 2026: Team placed 8th.', icon: 'achievement' },
    { label: 'JavaScript', value: '13 problems solved', detail: 'CareerEzi', icon: 'javascript' },
  ],
}

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code',
    items: [
      { name: 'JavaScript', detail: '13 problems solved on CareerEzi', badge: 'Verified on CareerEzi' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    title: 'Frameworks and libraries',
    icon: 'layers',
    items: [{ name: 'React.js' }, { name: 'Node.js' }, { name: 'Express.js' }],
  },
  {
    title: 'Tools and platforms',
    icon: 'tools',
    items: [{ name: 'MongoDB' }, { name: 'VS Code' }],
  },
  {
    title: 'Other',
    icon: 'other',
    items: [{ name: 'Antigravity' }],
  },
]

export const skillsContent = {
  eyebrow: 'Skills',
  title: 'Tools I work with',
  description: 'Technologies and tools from my current skill set.',
}

export const project = {
  title: 'Personal Carbon Footprint Tracker with Marketplace Offsets',
  type: 'Solo project',
  period: 'Sep 2026 - Oct 2026',
  summary: 'Full-stack web app that helps individuals and organizations measure, monitor and reduce carbon emissions.',
  features: [
    'Footprint calculation from transport, electricity, food and lifestyle',
    'Personalized recommendations',
    'Sustainability challenges',
    'Marketplace for verified carbon offsets',
  ],
  roles: {
    user: 'Track, join challenges, buy credits',
    verifiedOffsetProvider: 'List and manage offset projects',
    admin: 'Manage users, verify providers, monitor transactions, security',
  },
  stack: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
  source: 'https://github.com/gemmelivishnu17-sudo/HAKOTHON-PROJECT',
  liveDemo: '[LIVE_DEMO_URL]',
  screenshots: [],
  roleTabs: [
    { id: 'user', label: 'User' },
    { id: 'verifiedOffsetProvider', label: 'Offset Provider' },
    { id: 'admin', label: 'Admin' },
  ],
}

export const projects = [project]

export const projectsContent = {
  eyebrow: 'Selected work',
  title: 'Projects',
  sourceCode: 'Source Code',
  liveDemo: 'Live Demo',
  details: 'Details',
  previewLabel: 'Illustrated project preview',
  featuresTitle: 'Features',
  rolesTitle: 'Explore by role',
  closeDetails: 'Close project details',
  openDetails: 'Open project details',
  stackLabel: 'Project technology stack',
}

export const achievement = {
  title: 'Aarohan Hackathon 2026',
  organizer: 'ITDA-Paderu',
  period: 'Sep 2026',
  result: 'Team placed 8th.',
  steps: [
    { day: 'Day 1', title: 'Debugging challenge', detail: 'HTML, CSS, JavaScript and React (6 hours)' },
    { day: 'Day 2', title: 'React and GitHub challenge' },
    { day: 'Day 3', title: 'Building an application for a real-world problem' },
  ],
  note: 'AI tools were allowed.',
  post: 'https://www.linkedin.com/posts/gemmeli-vishnu-vardhan-2a4051434_aarohan-hackathon-2026-code-solve-activity-7514267320878379008-5biK',
}

export const timelineContent = {
  educationEyebrow: 'Education',
  educationTitle: 'Learning journey',
  fellowshipBadge: program,
  achievementsEyebrow: 'Achievement',
  achievementsTitle: 'Aarohan Hackathon 2026',
  organizerLabel: 'Organizer',
  dateLabel: 'Date',
  collegeLabel: 'College',
  universityLabel: 'University',
  linkedInPost: 'View LinkedIn post',
}

export const navigation = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const heroActions = [
  { label: 'View Project', href: '#projects', style: 'primary' },
  { label: 'Contact Me', href: '#contact', style: 'secondary' },
]

export const socialProfiles = [
  { label: 'GitHub project', href: project.source, icon: 'github' },
  { label: 'CareerEzi', href: careerEzi, icon: 'external' },
  { label: 'LinkedIn', href: linkedIn, icon: 'external' },
]

export const fellowshipLine = 'AAROHAN AI Fellowship 2026, Batch 2026'
export const heroGreeting = 'Hello, I am'
export const interfaceText = {
  portfolio: 'Portfolio',
  primaryNavigation: 'Primary navigation',
  footerNavigation: 'Footer navigation',
  socialProfiles: 'Social profiles',
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
  resume: 'Resume',
  skipToContent: 'Skip to content',
  backToTop: 'Back to top',
  lightTheme: 'light',
  darkTheme: 'dark',
}

export const contactContent = {
  eyebrow: 'Contact',
  title: 'Let us connect',
  description: 'Use the form or reach me through one of these profiles.',
  emailLabel: 'Email',
  copyEmail: 'Copy email',
  copiedEmail: 'Email copied',
  copyFailed: 'Could not copy the email. Please copy it manually.',
  linksLabel: 'Contact links',
  linkedIn: 'LinkedIn',
  github: 'GitHub',
  careerEzi: 'CareerEzi',
  formTitle: 'Send a message',
  nameLabel: 'Name',
  namePlaceholder: 'Your name',
  emailFieldLabel: 'Email address',
  emailPlaceholder: 'you@example.com',
  messageLabel: 'Message',
  messagePlaceholder: 'Write your message',
  submit: 'Send message',
  sending: 'Sending message...',
  success: 'Thanks for your message. It has been sent.',
  failure: 'Your message could not be sent. Please try again or use one of the contact links.',
  notConfigured: 'The contact form is not connected yet. Add your Formspree endpoint to the local .env file and restart the dev server.',
  nameRequired: 'Please enter your name.',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address.',
  messageRequired: 'Please enter a message.',
  honeypotLabel: 'Leave this field empty',
}
