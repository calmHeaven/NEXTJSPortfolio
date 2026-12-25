export const personalInfo = {
  name: 'Abenezer Tessema',
  shortName: 'Abenezer.',
  positioning: 'Software Engineer | Full-Stack Development & Application Architecture',
  location: 'Winnipeg, Manitoba, Canada',
  summary:
    'Software engineer with hands-on experience building scalable applications, designing microservices architectures, and developing secure full-stack solutions. Experienced in AI-assisted software development, distributed systems, modern web technologies, and technical leadership. Passionate about creating practical, maintainable software that solves real-world problems.',
  github: 'https://github.com/calmHeaven',
  linkedin: 'https://www.linkedin.com/in/agt700',
  email: 'abenezer4989@gmail.com',
  phone: '+1 (431)-877-6710',
  phoneHref: 'tel:+14318776710',
  resumeUrl: 'https://pdfhost.io/v/MBBZRyy6AW_Abenezer_Resume_2025-26_AT_NEW',
};

export const education = {
  degree: 'Bachelor of Computer Science',
  institution: 'University of Winnipeg',
  location: 'Winnipeg, Manitoba, Canada',
  graduation: 'Expected April 2027',
};

export const experiences = [
  {
    id: 'imt-2026',
    role: 'Software Developer Intern',
    company: 'IMT Corporation',
    period: 'May 2026 – August 2026',
    location: 'Winnipeg, MB',
    achievements: [
      {
        text: 'Reduced estimated AI-assisted development costs by 58% through context engineering and tiered model orchestration, using advanced reasoning models for planning and cost-efficient models for executing human-reviewed plans.',
        highlights: ['58%'],
      },
      {
        text: 'Designed a data warehouse model using Slowly Changing Dimensions (SCD) to preserve historical records and enable traceability of data changes.',
        highlights: ['Slowly Changing Dimensions (SCD)'],
      },
    ],
    technologies: [
      'Context Engineering',
      'Multi-Model Orchestration',
      'Data Warehouse Modelling',
      'SQL',
    ],
  },
  {
    id: 'nest-host-2025',
    role: 'Technical Lead Engineer',
    company: 'Nest Host',
    period: 'September 2025 – March 2026',
    location: 'Winnipeg, MB',
    achievements: [
      {
        text: 'Architected a microservices backend using Spring Boot, RabbitMQ, and Redis Stack, enabling 10x scalability and reducing API latency by 40% through distributed caching and asynchronous communication.',
        highlights: ['10x scalability', '40%'],
      },
      {
        text: 'Implemented containerized deployments with Docker and CI/CD pipelines, integrated Keycloak authentication with RBAC, and deployed Zipkin distributed tracing for enhanced observability.',
        highlights: ['Keycloak', 'RBAC', 'Zipkin'],
      },
      {
        text: 'Led the team to improve on-time project delivery by 30% and reduce technical incident resolution time by 40% through task prioritization and hands-on technical support.',
        highlights: ['30%', '40%'],
      },
    ],
    technologies: [
      'Spring Boot',
      'Microservices',
      'RabbitMQ',
      'Redis Stack',
      'Docker',
      'CI/CD',
      'Keycloak',
      'RBAC',
      'Zipkin',
    ],
  },
  {
    id: 'imt-2025',
    role: 'Software Developer Intern',
    company: 'IMT Corporation',
    period: 'May 2025 – August 2025',
    location: 'Winnipeg, MB',
    achievements: [
      {
        text: 'Modernized a legacy Vue.js frontend using React, TypeScript, and Tailwind CSS, improving load times by 35% through code splitting, lazy loading, and asset optimization.',
        highlights: ['35%'],
      },
      {
        text: 'Integrated more than five REST APIs, implementing error handling and data layer tracking for user interactions.',
        highlights: ['more than five REST APIs'],
      },
      {
        text: 'Collaborated with cross-functional teams, participated in code reviews, and maintained coding standards throughout the development lifecycle.',
        highlights: [],
      },
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'REST APIs'],
  },
];

export const projects = [
  {
    id: 'stay-on-track',
    title: 'StayOnTrack',
    category: 'Featured Live Application',
    flagship: true,
    featured: true,
    highlights: [
      'Led the technical strategy and implementation of a full-stack micro-habit tracking application serving more than 100 users.',
      'Implemented role-based access control and Google and Microsoft OAuth 2.0 authentication to protect user data.',
    ],
    image: 'https://i.imgur.com/B3GVSzY.png',
    tags: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'OAuth 2.0'],
    visit: 'https://stay-on-track.app',
    source: null,
  },
  {
    id: 'secure-api-gateway',
    title: 'Secure API Gateway for Microservices',
    category: 'Security & Microservices Architecture',
    flagship: false,
    featured: true,
    highlights: [
      'Developed a secure API gateway incorporating authentication, authorization, and rate-limiting mechanisms to mitigate common security threats.',
      'Implemented multi-factor authentication and role-based access control.',
      'Conducted penetration testing and network traffic analysis using Burp Suite and Wireshark.',
    ],
    image: null,
    tags: ['Spring Boot', 'OAuth 2.0', 'Burp Suite', 'Wireshark', 'Postman'],
    visit: null,
    source: null,
  },
  {
    id: 'school-management-system',
    title: 'Full Stack School Management System',
    category: 'Full-Stack Web Application',
    flagship: false,
    featured: false,
    description:
      'Spring Boot application for managing school operations including student registration, student record updates and administration, and teacher management.',
    image: 'https://i.imgur.com/Z1KLa13.png',
    fallbackImage: '/images/school-management.png',
    tags: ['Spring Boot', 'JavaScript', 'Bootstrap CSS'],
    source: 'https://github.com/calmHeaven/SpringBootSchoolManagementSystem',
    visit: null,
  },
  {
    id: 'automated-sms-motivator',
    title: 'Automated SMS Motivator',
    category: 'Backend & API Integration',
    flagship: false,
    featured: false,
    description:
      'Spring Boot service integrating the Twilio API to send automated motivational SMS notifications and support daily focus.',
    image: 'https://i.imgur.com/vuzPqhx.png',
    fallbackImage: '/images/spring-new.png',
    tags: ['Spring Boot', 'Twilio API', 'Thymeleaf'],
    source: 'https://github.com/calmHeaven/-Automated-SMS-Motivator-',
    visit: null,
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Java', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'C#', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & Architecture',
    skills: [
      'Spring Boot',
      'Node.js',
      'Express.js',
      'Microservices',
      'REST APIs',
      'RabbitMQ',
      'Redis',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Redux', 'Vue.js'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Data Warehouse Modelling'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Azure', 'GCP', 'Docker', 'Jenkins', 'CI/CD', 'Linux', 'Git'],
  },
  {
    id: 'security-testing',
    title: 'Security & Testing',
    skills: [
      'OAuth 2.0',
      'Keycloak',
      'RBAC',
      'MFA',
      'Cypress',
      'Postman',
      'Burp Suite',
      'Wireshark',
    ],
  },
  {
    id: 'ai-development',
    title: 'AI-Assisted Development',
    skills: ['Context Engineering', 'Prompt Engineering', 'Multi-Model Orchestration'],
  },
  {
    id: 'engineering-practices',
    title: 'Engineering Practices',
    skills: ['Agile', 'Scrum', 'Kanban', 'SDLC', 'UML', 'Jira', 'Bitbucket'],
  },
];

export const TimeLineData = [
  {
    month: 'August',
    year: 2022,
    text: 'Graduated high school and began Computer Science studies at the University of Winnipeg.',
  },
  {
    month: 'November',
    year: 2023,
    text: 'Built a strong foundation in Data Structures and Algorithms.',
  },
  {
    month: 'April',
    year: 2024,
    text: 'Developed my first full-stack web application.',
  },
  {
    month: 'May',
    year: 2024,
    text: 'Joined PolySense Solutions as a Software Development Intern.',
  },
  {
    month: 'June',
    year: 2024,
    text: 'Started architecting and building StayOnTrack.',
  },
  {
    month: 'September',
    year: 2024,
    text: 'Grew as a full-stack developer and peer technical mentor.',
  },
  {
    month: 'October',
    year: 2024,
    text: 'Contributed to an open-source progressive web app for a non-profit.',
  },
  {
    month: 'April',
    year: 2025,
    text: 'Engineered a Secure API Gateway for Microservices with Spring Boot and OAuth 2.0.',
  },
  {
    month: 'May',
    year: 2025,
    text: 'Modernized enterprise frontend systems as a Software Developer Intern at IMT Corporation.',
  },
  {
    month: 'September',
    year: 2025,
    text: 'Led microservices backend architecture as Technical Lead Engineer at Nest Host.',
  },
  {
    month: 'May',
    year: 2026,
    text: 'Returned to IMT Corporation focusing on AI-assisted engineering and data warehouse modelling.',
  },
];

