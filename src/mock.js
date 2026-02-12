// Mock data for Sumanth Ponnam's Portfolio

export const personalInfo = {
  name: "Sai Sumanth Ponnam",
  title: "Senior Front End Engineer",
  tagline: "Building scalable, user-centric web applications with React, Next.js, and TypeScript",
  email: "sumanthponnam01@gmail.com",
  phone: "+1 (602) 657-2855",
  linkedin: "https://www.linkedin.com/in/sumanth-p-b07994210/",
  github: "https://github.com/Sumanth-ponnam",
  location: "Phoenix, AZ"
};

export const about = {
  summary: "Front End Engineer with 4+ years of experience building and optimizing large-scale, user-centric web applications using React.js, Next.js, and TypeScript. Strong expertise in frontend architecture, state management, and cross-platform performance optimization. Proven record of transforming complex business requirements into scalable UI systems that deliver measurable performance gains and superior accessibility compliance.",
  highlights: [
    { metric: "4+", label: "Years Experience" },
    { metric: "1M+", label: "Users Impacted" },
    { metric: "97", label: "Lighthouse Score" },
    { metric: "35%", label: "Bundle Size Reduced" }
  ]
};

export const experience = [
  {
    id: 1,
    company: "Comcast",
    role: "Senior Front End Engineer",
    period: "Jan 2025 – Present",
    location: "Remote",
    description: "Leading frontend modernization for high-traffic customer portals",
    achievements: [
      "Modernized customer self-service portal for 1M+ monthly users, improving Lighthouse score from 68 → 97",
      "Architected modular component library reducing duplicate code by 45%",
      "Implemented Webpack optimizations reducing bundle size by 35%",
      "Championed WCAG 2.1 compliance across 80+ components",
      "Mentored 3 junior developers on performance best practices"
    ],
    tech: ["React.js", "Redux", "Tailwind CSS", "Material UI", "Webpack", "GraphQL"]
  },
  {
    id: 2,
    company: "eBay",
    role: "Front End Engineer Intern",
    period: "Jun 2024 – Aug 2024",
    location: "San Jose, CA",
    description: "Built interactive analytics dashboards and performance optimization",
    achievements: [
      "Launched seller analytics dashboard improving feature adoption by 22%",
      "Optimized rendering logic reducing re-renders by 28%",
      "Improved CLS scores by 0.15 points through performance profiling",
      "Increased code coverage from 68% → 93% with Jest and React Testing Library",
      "Reduced production defects by 40% through TDD practices"
    ],
    tech: ["React", "Tailwind CSS", "Chart.js", "Jest", "Lighthouse"]
  },
  {
    id: 3,
    company: "Dentsu",
    role: "Front End Developer",
    period: "May 2021 – Nov 2022",
    location: "India",
    description: "Developed marketing analytics dashboards and modernized legacy systems",
    achievements: [
      "Built campaign analytics dashboards improving reporting efficiency by 50%",
      "Migrated jQuery applications to React reducing defect rates by 35%",
      "Implemented SEO best practices increasing landing page visibility by 20%",
      "Built automated Cypress pipelines cutting QA turnaround by 25%",
      "Maintained 95% on-time sprint completion rate"
    ],
    tech: ["React", "Redux", "Bootstrap", "Cypress", "Jenkins"]
  },
  {
    id: 4,
    company: "The Sparks Foundation",
    role: "Front End Developer Intern",
    period: "Jan 2021 – May 2021",
    location: "Remote",
    description: "Built analytics dashboards and improved team workflows",
    achievements: [
      "Built analytics dashboards improving reporting speed by 30%",
      "Created modular UI components for faster feature rollout",
      "Reduced onboarding time by 40% through documentation",
      "Maintained 99% deployment success rate"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "REST APIs"]
  }
];

export const skills = {
  languages: [
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Python", level: 75 }
  ],
  frameworks: [
    { name: "React.js", level: 95 },
    { name: "Next.js", level: 85 },
    { name: "Redux", level: 90 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Material UI", level: 85 },
    { name: "Bootstrap", level: 85 }
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Webpack", level: 85 },
    { name: "Docker", level: 75 },
    { name: "Jest", level: 85 },
    { name: "Cypress", level: 80 },
    { name: "Figma", level: 85 }
  ],
  cloud: [
    { name: "AWS (EC2, S3)", level: 75 },
    { name: "Firebase", level: 80 },
    { name: "Vercel", level: 85 },
    { name: "Netlify", level: 80 }
  ],
  expertise: [
    "Responsive Design",
    "Accessibility (WCAG 2.1)",
    "SEO Optimization",
    "Component Architecture",
    "Performance Optimization",
    "Design Systems",
    "Agile/Scrum",
    "CI/CD",
    "RESTful APIs",
    "GraphQL"
  ]
};

export const projects = [
  {
    id: 1,
    title: "AWS Research Platform UI",
    description: "Migrated legacy UI to modern React.js architecture, deployed on AWS EC2 with automated CI/CD pipelines",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tech: ["React.js", "AWS EC2", "GitHub Actions", "TypeScript"],
    highlights: [
      "Reduced deployment errors by 40%",
      "Enhanced accessibility compliance",
      "Improved cross-device performance"
    ],
    github: "https://github.com/sumanthponnam/aws-research-platform",
    demo: "https://aws-research-demo.vercel.app"
  },
  {
    id: 2,
    title: "Diabetes Risk ML App",
    description: "React-based frontend for Python ML API with real-time data visualization and prediction results",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    tech: ["React", "Chart.js", "Python API", "Axios"],
    highlights: [
      "Real-time data visualization",
      "Error handling flows",
      "Responsive design"
    ],
    github: "https://github.com/sumanthponnam/diabetes-risk-app",
    demo: "https://diabetes-risk-demo.vercel.app"
  },
  {
    id: 3,
    title: "Inventory Management System",
    description: "Full-featured React dashboard with CRUD operations for Java/MySQL backend",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
    tech: ["React", "Context API", "Axios", "Java", "MySQL"],
    highlights: [
      "Complete CRUD functionality",
      "Efficient state management",
      "Real-time inventory updates"
    ],
    github: "https://github.com/sumanthponnam/inventory-system",
    demo: "https://inventory-demo.vercel.app"
  }
];

export const certifications = [
  {
    id: 1,
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    icon: "Cloud"
  },
  {
    id: 2,
    name: "Meta Front End Developer Certificate",
    issuer: "Meta",
    icon: "Code"
  },
  {
    id: 3,
    name: "Google UX Design Certificate",
    issuer: "Google",
    icon: "Palette"
  },
  {
    id: 4,
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    icon: "Layout"
  },
  {
    id: 5,
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    icon: "Code2"
  }
];

export const education = [
  {
    id: 1,
    degree: "Master of Science in Information Technology",
    school: "Arizona State University",
    period: "2022 – 2024",
    gpa: "4.00/4.00"
  },
  {
    id: 2,
    degree: "Bachelor of Technology in Computer Science",
    school: "GITAM University",
    period: "2017 – 2021",
    gpa: "3.30/4.00"
  }
];
