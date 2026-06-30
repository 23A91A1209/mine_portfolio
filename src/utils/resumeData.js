// All content sourced directly from Chilakapati Mounika's resume.
// Do not add facts that are not present in the original resume.
import mailoraImg from '../assets/mailora.png'
import skillhanceImg from '../assets/skillhance.png'
export const personal = {
  name: 'Chilakapati Mounika',
  title: 'Full-Stack Developer',
  summary:
    'IT undergraduate building scalable full-stack web applications with React.js, Node.js, and modern APIs.',
  email: 'chilakapatimouni8052@gmail.com',
  phone: '+91 9849742367',
  github: 'https://github.com/23A91A1209', // placeholder — replace with actual profile URL
  linkedin: 'https://www.linkedin.com/in/mounika-chilakapati-53bb32299/', // placeholder — replace with actual profile URL
  leetcode: 'https://leetcode.com/u/Mounika_chilakapati/', // placeholder — replace with actual profile URL
  portfolio: 'https://your-portfolio.com/', // placeholder — replace with actual URL
  resumeFile: '/resume.pdf', // place your resume file in /public as resume.pdf
}

export const careerObjective =
  'IT undergraduate with hands-on experience building scalable full-stack web applications using React.js, Node.js, Express.js, MongoDB, PostgreSQL, and REST APIs. Strong foundation in Data Structures & Algorithms (500+ LeetCode problems), Object-Oriented Programming, SQL, Computer Networks, and Operating Systems. Passionate about building user-centric applications and leveraging AI-powered tools to improve developer productivity. Seeking Full-Stack Developer opportunities where I can contribute to impactful engineering solutions.'

export const stats = [
  { label: 'CGPA', value: 8.89, suffix: '/10', isDecimal: true },
  { label: 'LeetCode Problems', value: 500, suffix: '+' },
  { label: 'Projects', value: 3, suffix: '' },
  { label: 'Certifications', value: 6, suffix: '' },
  { label: 'Internship Experience', value: 1, suffix: '', display: '1' },
]

export const strengths = [
  { title: 'Full Stack Development', description: 'Building end-to-end applications across the front end and back end.' },
  { title: 'React', description: 'Crafting reusable, component-driven user interfaces.' },
  { title: 'Backend Development', description: 'Designing REST APIs with Node.js, Express.js, and SQL/NoSQL databases.' },
  { title: 'Problem Solving', description: '500+ DSA problems solved with consistent algorithmic thinking.' },
  { title: 'Clean Code', description: 'Writing maintainable, well-structured, and reviewed code.' },
  { title: 'AI Integration', description: 'Using AI-powered tools and APIs to improve developer productivity.' },
]

export const skillCategories = [
  {
    category: 'Languages',
    icon: 'code',
    skills: ['C++', 'Java', 'Python', 'JavaScript (ES6+)'],
  },
  {
    category: 'Frontend',
    icon: 'layout',
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
  },
  {
    category: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    category: 'Core CS',
    icon: 'cpu',
    skills: ['OOP', 'Data Structures & Algorithms', 'Computer Networking', 'Operating Systems'],
  },
  {
    category: 'AI',
    icon: 'sparkles',
    skills: ['Generative AI Concepts', 'API-driven Automation (SerpAPI)'],
  },
  {
    category: 'Tools',
    icon: 'tool',
    skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Linux', 'Vercel'],
  },
]

export const experience = [
  {
    role: 'Frontend Developer Intern',
    organization: 'Technical Hub, Aditya University',
    duration: 'May 2025 – Jul 2025',
    achievements: [
      'Developed and maintained SkillHance, a responsive React.js web platform serving 200+ engineering students with structured programming, aptitude, and career preparation resources.',
      'Built reusable React.js components using HTML5, CSS3, and JavaScript (ES6+), while collaborating in an agile team with Git-based version control, code reviews, and iterative development.',
    ],
    technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'Git'],
  },
]

export const projects = [
  {
    title: 'MailOra',
    subtitle: 'AI-Powered Career Email Organiser',
    duration: 'Mar 2026 – Apr 2026',
    description:
      'Collaborated as part of a team to build an intelligent full-stack platform that automatically detects, categorises, and tracks career opportunities (jobs, internships, hackathons) from Gmail, with automated deadline reminders.',
    features: [
      'Real-time dashboard integrating SerpAPI for live job recommendations',
      'RESTful API design with MongoDB for persistent storage',
      'AI-driven automation that reduces manual tracking effort',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'SerpAPI', 'JavaScript (ES6+)'],
    github: '#', // placeholder — replace with actual repo URL
    demo: null,
    image: mailoraImg,
  },
  {
    title: 'SkillHance',
    subtitle: 'Student Resource Web Platform',
    duration: 'Mar 2025 – Apr 2025',
    description:
      'Developed a fully responsive, accessible front end using React.js, HTML5, and CSS3 with component reuse and state management for an optimised user experience.',
    features: [
      'Curated programming and career resources delivered to 200+ students',
      'Interactive modules and structured content navigation',
      'Component reuse and state management for a smooth experience',
    ],
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    github: '#', // placeholder — replace with actual repo URL
    demo: null,
    image:skillhanceImg,
  },
  {
    title: 'Personal Portfolio Website',
    subtitle: 'Modern Developer Portfolio',
    duration: 'Jun 2026',
    description:
      'Designed and developed a fully responsive personal portfolio website showcasing projects, technical skills, certifications, and achievements with a modern, user-friendly interface.',
    features: [
      'Fully responsive layout across devices',
      'Showcases projects, skills, certifications, and achievements',
      'Deployed on Vercel',
    ],
    techStack: ['React.js', 'Vite', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Git', 'GitHub', 'Vercel'],
    github: '#', // placeholder — replace with actual repo URL
    demo: null,
    image: null,
  },
]

export const education = [
  {
    institution: 'Aditya University',
    degree: 'B.Tech, Information Technology',
    duration: 'Expected 2027',
    cgpa: '8.89 / 10',
    achievements: [],
  },
]

export const certifications = [
  { name: 'Oracle Certified Foundations Associate (Java)', org: 'Oracle', year: '2025' },
  { name: 'MongoDB Developer Certification', org: 'MongoDB', year: '2026' },
  { name: 'GitHub Foundations', org: 'GitHub', year: '2026' },
  { name: 'Oracle Database Foundations Certification (SQL)', org: 'Oracle', year: '2025' },
  { name: 'HTML & CSS IT Specialist', org: 'Certiport / Pearson', year: '2024' },
  { name: 'Red Hat System Administration (RHCSA)', org: 'Red Hat', year: '2025' },
]

export const achievements = [
  {
    title: '500+ LeetCode Problems',
    description: 'Solved 500+ Data Structures and Algorithms problems on LeetCode using Java and C++, demonstrating consistent algorithmic thinking over 12+ months.',
    value: 500,
    suffix: '+',
  },
  {
    title: 'MailOra Team Collaboration',
    description: 'Contributed across architecture, API integration, and deployment — demonstrating real ownership and quality-first engineering beyond coursework.',
  },
  {
    title: 'Strong DSA Foundation',
    description: 'Consistent algorithmic thinking and problem-solving built over 12+ months of practice.',
  },
  {
    title: 'Continuous Learning',
    description: '6 industry certifications across cloud, database, and version control platforms.',
    value: 6,
    suffix: '',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
