export const profile = {
  name: 'Kishore Kumar T R',
  handle: 'kishore2006-kumar',
  degree: 'B.E. Computer Science and Engineering · 2023–2027',
  direction: 'Software Engineering',
  interests: 'Full Stack · Blockchain · Cybersecurity · Artificial Intelligence',
  summary: 'Computer Science undergraduate passionate about Full Stack Development, Blockchain, Cybersecurity, and Artificial Intelligence. Skilled in building scalable web applications and intelligent systems using modern development technologies.',
  photo: '/src/assets/kishore-portrait.png',
}

type TimelineEntry = { year: string; label: string; status: 'done' | 'pending'; fingerprint?: string }
export const education: TimelineEntry[] = [
  { year: '2021', label: 'Secondary School', status: 'done' },
  { year: '2023', label: 'Higher Secondary, 88%', status: 'done' },
  { year: '2023', label: 'B.E. Computer Science begins', status: 'done' },
  { year: '2026', label: 'Infosys Springboard Internship', status: 'done' },
  { year: '2026', label: 'CivicPulse Hub: Smart City Feedback and Redressal System', status: 'done', fingerprint: '#9D4E…A7C1' },
]

export const experience = {
  organization: 'Infosys Springboard',
  role: 'Infosys Springboard Internship 6.0',
  dates: 'February 2026 – April 2026',
  description: 'Completed a project on Smart City Feedback and Grievance Redressal Systems, gaining practical experience in software development and project implementation.',
  fingerprint: '#5BA0…3FE2',
}

export const projects = [
  { title: 'Vision AI', subtitle: 'Intelligent Image Recognition & Interaction System', description: 'AI-powered image recognition chatbot for visual analysis.', detail: 'Conversational visual analysis powered by image recognition and interaction.', tech: ['React', 'Python', 'FastAPI', 'MongoDB', 'Gemini API'], fingerprint: '#C18D…45EF', url: 'https://github.com/kishore2006-kumar/Vision-AI' },
  { title: 'SecureChain', subtitle: 'Blockchain and Cybersecurity Platform', description: 'Blockchain-based cybersecurity platform for secure authentication and protected data management.', detail: 'Secure authentication · protected data management · decentralized system design', tech: ['Python', 'Flask', 'MySQL', 'Flask-SocketIO', 'Solidity', 'Blockchain'], fingerprint: '#E651…0AD8', url: 'https://github.com/Ponabinanth/BCS' },
] as const

export const skills = {
  Languages: ['C', 'Python', 'Java'],
  Frontend: ['React', 'HTML', 'CSS'],
  Backend: ['Node.js', 'Java', 'Flask', 'Flask-SocketIO', 'FastAPI'],
  Databases: ['MongoDB', 'MySQL'],
  'Web3 / Blockchain': ['Solidity', 'Blockchain'],
  Tooling: ['Git', 'GitHub'],
} as const

type Certification = { name: string; date?: string; url: string }
export const certifications: Certification[] = [
  { name: 'Foundations of Prompt Engineering — AWS Training & Certification', date: 'July 25, 2026', url: 'https://drive.google.com/file/d/1xxJauiOFcpeoWEYA8CzKFYhsIUOs9_xU/view?usp=sharing' },
  { name: 'Introduction to IoT and Digital Transformation — Cisco Networking Academy', date: 'January 7, 2026', url: 'https://drive.google.com/file/d/1IMls6YFadGUsr5w17l8rMGW_A4GP5ROn/view?usp=sharing' },
  { name: 'SQL and Relational Databases 101 — IBM Developer Skills Network', date: 'July 25, 2026', url: 'https://drive.google.com/file/d/1M2E7Jbg6XqOu8lv0Xger3T_nqh_dJvXQ/view?usp=drive_link' },
  { name: 'Java Foundation Certification — Infosys Springboard', date: 'September 14, 2024', url: 'https://drive.google.com/file/d/1-yaG6eu5i-NFK9X9UTwgy08uClNwP8Sv/view?usp=drive_link' },
  { name: 'Internship 6.0: CivicPulse Hub — Infosys Springboard', date: 'June 1, 2026', url: 'https://drive.google.com/file/d/1JTaCstJeLAFrhgOu6rZEaiNnOI29kHko/view?usp=drive_link' },
]

export const contact = {
  email: 'kishorekumartr006@gmail.com', phone: '+91 9952475493', github: 'https://github.com/kishore2006-kumar', linkedin: 'https://www.linkedin.com/in/kishore-kumar-3581b1374/', resume: 'https://drive.google.com/file/d/1LyQIrkTyc5KfrOi3HW3bGle_jhu1JW0l/view?usp=sharing', drive: 'https://drive.google.com/drive/folders/1QoZgNjOecVFAAsbcQRqTiq_vFghLWBq7?usp=sharing',
}
