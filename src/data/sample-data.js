/* ============================================
   Sample Resume Data (for preview / demo)
   ============================================ */

export const sampleData = {
  personal: {
    name: 'Alex Johnson',
    title: 'Full-Stack Software Engineer',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexjohnson',
    website: 'alexjohnson.dev',
    summary: 'Passionate full-stack engineer with 5+ years of experience building scalable web applications. Skilled in React, Node.js, and cloud architecture. Led multiple cross-functional teams and delivered products used by 100K+ users.',
  },
  education: [
    {
      school: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: '2015',
      endDate: '2019',
      gpa: '3.8',
    },
  ],
  experience: [
    {
      company: 'TechCorp Inc.',
      role: 'Senior Software Engineer',
      startDate: 'Jan 2022',
      endDate: 'Present',
      description: 'Led a team of 6 engineers to rebuild the core platform, reducing page load times by 60%. Architected a microservices infrastructure serving 2M+ daily requests. Mentored 3 junior developers and established code review best practices.',
    },
    {
      company: 'StartupXYZ',
      role: 'Software Engineer',
      startDate: 'Jun 2019',
      endDate: 'Dec 2021',
      description: 'Built and launched a real-time collaboration tool used by 50K+ users. Implemented CI/CD pipelines that reduced deployment time by 75%. Developed RESTful APIs and integrated third-party payment processing systems.',
    },
  ],
  skills: [
    { name: 'JavaScript / TypeScript', level: 'Expert' },
    { name: 'React & Next.js', level: 'Expert' },
    { name: 'Node.js & Express', level: 'Advanced' },
    { name: 'Python', level: 'Advanced' },
    { name: 'AWS / Cloud Architecture', level: 'Advanced' },
    { name: 'PostgreSQL & MongoDB', level: 'Advanced' },
    { name: 'Docker & Kubernetes', level: 'Intermediate' },
    { name: 'GraphQL', level: 'Intermediate' },
    { name: 'Git & CI/CD', level: 'Expert' },
    { name: 'System Design', level: 'Advanced' },
  ],
  projects: [
    {
      name: 'DevBoard',
      description: 'A real-time developer dashboard that aggregates GitHub activity, CI/CD pipeline status, and deployment metrics into a single view.',
      techStack: 'React, Node.js, WebSockets, Redis, Docker',
      liveUrl: 'https://devboard.app',
      repoUrl: 'https://github.com/alexj/devboard',
    },
    {
      name: 'CloudSync',
      description: 'Cross-platform file synchronization tool with end-to-end encryption. Handles 10K+ concurrent connections with conflict resolution.',
      techStack: 'Electron, Rust, AWS S3, PostgreSQL',
      liveUrl: '',
      repoUrl: 'https://github.com/alexj/cloudsync',
    },
  ],
  certifications: [
    {
      name: 'AWS Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: '2023',
    },
    {
      name: 'Google Cloud Professional Developer',
      issuer: 'Google Cloud',
      date: '2022',
    },
  ],
  selectedTemplate: 'modern',
};
