export const personal = {
  name:     'Rajesh P',
  initials: 'RP',
  email:    'rajeshmanikandan01@gmail.com',
  phone:    '+91 93454 26012',
  github:   'https://github.com/rajeshmanikandan5',
  linkedin: 'https://linkedin.com/in/rajeshp',
  resume:   '/Rajesh_P_Resume.pdf',
  cgpa:     '7.78',
  college:  'Anna University',
  location: 'Madurai, Tamil Nadu',
  about1:   "I'm a third-year B.E. Computer Science Engineering student at Anna University, building intelligent web systems at the intersection of clean engineering and real-world impact. My stack centers on Python, Django, and React — with a growing focus on AI integrations using LLMs and smart APIs.",
  about2:   "Beyond code, I'm an active hackathon participant, technical speaker, and open-source contributor. I approach every project with product-minded thinking — from architecture to UX — and I'm actively targeting internships at product-based companies and AI startups.",
}

export const skills = [
  { name: 'Python',       pct: 92, cat: 'Language', color: '#3b82f6' },
  { name: 'Django',       pct: 87, cat: 'Backend',  color: '#00e5ff' },
  { name: 'React',        pct: 80, cat: 'Frontend', color: '#06b6d4' },
  { name: 'TypeScript',   pct: 73, cat: 'Language', color: '#818cf8' },
  { name: 'JavaScript',   pct: 84, cat: 'Language', color: '#f59e0b' },
  { name: 'REST APIs',    pct: 86, cat: 'Backend',  color: '#00e5ff' },
  { name: 'AI / LLMs',   pct: 76, cat: 'AI',       color: '#f43f5e' },
  { name: 'PostgreSQL',   pct: 71, cat: 'Database', color: '#3b82f6' },
  { name: 'Git & GitHub', pct: 89, cat: 'DevOps',   color: '#94a3b8' },
  { name: 'HTML & CSS',   pct: 91, cat: 'Frontend', color: '#f97316' },
  { name: 'Tailwind CSS', pct: 79, cat: 'Frontend', color: '#06b6d4' },
  { name: 'Linux / CLI',  pct: 74, cat: 'DevOps',   color: '#84cc16' },
]

export const projects = [
  {
    id: 1,
    num: '01',
    icon: '🏥',
    title:    'AI Healthcare Appointment System',
    subtitle: 'MediConnect AI',
    desc:     'Multi-page healthcare coordination platform with AI symptom checking, smart doctor matching, lab test booking, and AI-driven medical report analysis. Built end-to-end as a PM-grade production product.',
    status:      'Live',
    statusColor: '#00e5ff',
    type:        'AI · Healthcare · Full Stack',
    tech:        ['Python', 'Django', 'React', 'Claude API', 'PostgreSQL', 'Vercel'],
    accent:      '#00e5ff',
    github:      'https://github.com/rajeshmanikandan5',
    live:        '#',
  },
  {
    id: 2,
    num: '02',
    icon: '🎓',
    title:    'College Management Web Portal',
    subtitle: 'ERP Platform — Upcoming',
    desc:     'Comprehensive ERP-style portal for college operations — student records, attendance tracking, result portal, faculty dashboard, and real-time notifications. Solving real pain points at Anna University.',
    status:      'In Progress',
    statusColor: '#f59e0b',
    type:        'Web App · ERP · Full Stack',
    tech:        ['React', 'TypeScript', 'Django', 'PostgreSQL', 'REST API'],
    accent:      '#818cf8',
    github:      'https://github.com/rajeshmanikandan5',
    live:        null,
  },
  {
    id: 3,
    num: '03',
    icon: '✅',
    title:    'Django ToDo Application',
    subtitle: 'Task Manager',
    desc:     'Production-ready task manager with JWT authentication, priority tagging, deadline tracking, and a clean responsive UI. Demonstrates Django MVC architecture and REST Framework best practices.',
    status:      'Live',
    statusColor: '#00e5ff',
    type:        'CRUD · Django · Web App',
    tech:        ['Python', 'Django', 'SQLite', 'Bootstrap', 'HTML/CSS'],
    accent:      '#84cc16',
    github:      'https://github.com/rajeshmanikandan5',
    live:        '#',
  },
]

export const education = [
  {
    degree: 'B.E. Computer Science Engineering',
    inst:   'Anna University',
    loc:    'Madurai, Tamil Nadu',
    period: '2022 — Present',
    cgpa:   '7.78',
    status: 'Ongoing',
    detail: 'Specializing in AI/ML, Software Engineering, and Web Technologies. Active in hackathons, technical clubs, and open-source. 4 semesters completed.',
  },
  {
    degree: 'Higher Secondary — Class XII',
    inst:   'Tamil Nadu State Board',
    loc:    'Tamil Nadu',
    period: '2020 — 2022',
    cgpa:   '',
    status: 'Completed',
    detail: 'Computer Science stream. Built strong foundation in programming, mathematics, and analytical problem-solving.',
  },
  {
    degree: 'Secondary Education — Class X',
    inst:   'Tamil Nadu State Board',
    loc:    'Tamil Nadu',
    period: 'Before 2020',
    cgpa:   '',
    status: 'Completed',
    detail: 'Distinction holder in Science and Mathematics. Developed early passion for computing and logical thinking.',
  },
]

export const experience = [
  {
    role:    'Python Developer Intern',
    company: 'Tech Company',
    type:    'Remote',
    period:  '2024 · 3 months',
    desc:    'Developed backend modules with Python and Django. Designed REST APIs, optimized DB queries, and shipped 3 major features from spec to production across agile sprints.',
    tech:    ['Python', 'Django', 'REST API', 'PostgreSQL', 'Git'],
  },
  {
    role:    'Frontend Developer Intern',
    company: 'Startup',
    type:    'Hybrid · Tamil Nadu',
    period:  '2023 · 2 months',
    desc:    'Built responsive React components in collaboration with design and backend teams. Improved page load time by 30% through lazy loading and bundle optimization.',
    tech:    ['React', 'JavaScript', 'CSS3', 'Figma'],
  },
]

export const hackathons = [
  {
    name:   'Smart India Hackathon (SIH) 2024',
    result: 'College Round Qualifier',
    level:  'National',
    badge:  '🏆',
    desc:   'Led backend development for an AI-based government solution. Managed a team of 6, integrated an ML model into a REST API, and presented to 5 expert evaluators.',
    tech:   ['Python', 'AI/ML', 'Django', 'React'],
  },
  {
    name:   'Healthcare Ideathon 2024',
    result: 'Runner-Up 🥈',
    level:  'College Level',
    badge:  '🥈',
    desc:   'Pitched MediConnect AI — AI-powered appointment booking. Scored top marks for innovation and later evolved into a full production project.',
    tech:   ['AI', 'Product Design', 'Figma'],
  },
  {
    name:   'Code Sprint — Algorithm Challenge',
    result: 'Top 15%',
    level:  'Inter-College',
    badge:  '💻',
    desc:   'Solved 8/10 DSA problems under time pressure using Python. Placed in top 15% across all participants.',
    tech:   ['Python', 'DSA', 'Algorithms'],
  },
]

export const certifications = [
  { name: 'Python for Everybody Specialization', issuer: 'Coursera / University of Michigan', icon: '🐍', year: '2024' },
  { name: 'Machine Learning with Python',         issuer: 'IBM / Coursera',                   icon: '🤖', year: '2024' },
  { name: 'React — The Complete Guide',           issuer: 'Udemy',                             icon: '⚛️', year: '2023' },
  { name: 'Django Web Framework',                  issuer: 'Meta / Coursera',                   icon: '🌐', year: '2023' },
  { name: 'Data Structures & Algorithms',          issuer: 'NPTEL',                             icon: '📊', year: '2023' },
  { name: 'Git & GitHub Fundamentals',             issuer: 'GitHub / Coursera',                 icon: '🗂️', year: '2022' },
]

export const achievements = [
  { icon: '🥈', text: 'Runner-Up at College Healthcare Ideathon 2024 — MediConnect AI pitch.' },
  { icon: '🏆', text: 'Smart India Hackathon 2024 College Qualifier — led a 6-member team.' },
  { icon: '🎤', text: 'Delivered 5+ technical talks on AI, Python, Django & React to peers.' },
  { icon: '🌐', text: 'Open-source projects adopted by 50+ college peers for academic use.' },
  { icon: '🎓', text: 'Maintained 7.78 CGPA across 4 semesters while shipping real-world projects.' },
  { icon: '📜', text: 'Earned 6 professional certifications from Coursera, IBM, Meta, and NPTEL.' },
]
