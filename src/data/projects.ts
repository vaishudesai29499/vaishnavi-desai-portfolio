export interface Contribution {
  title: string
  text: string
}

export interface SubProject {
  name: string
  points: string[]
  url?: string
  linkLabel?: string
}

export interface Project {
  id: string
  number: string
  category: string
  name: string
  url?: string
  /** Button text for `url`. Defaults to "Live Project". */
  linkLabel?: string
  /** e.g. "In progress". */
  period?: string
  /** Technologies shown as chips. */
  stack: string[]
  /** Full description paragraphs. The first one is also used on the card. */
  overview: string[]
  contributions: Contribution[]
  /** Accent hue (0-360) for the generated artwork. */
  hue: number
  /** Optional line under the title (used by combined cards). */
  subtitle?: string
  /** Combined card: independent sub-projects shown as side-by-side blocks. */
  subProjects?: SubProject[]
  /** Combined card: classification badge and footnote. */
  badge?: string
  note?: string
  /** Optional screenshot: drop `<id>.webp` into src/data/images/ and it is picked up automatically. */
  image?: string
}

export const projects: Project[] = [

  {
    id: 'cyberinsurify',
    number: '01',
    category: 'Cyber Insurance · Risk Scoring',
    name: 'CyberInsurify',
    url: 'https://www.cyberinsurifylabs.com/',
    stack: ['PHP', 'REST APIs', 'SQL', 'Apache 2', 'HTML5/CSS3', 'JavaScript', 'Linux','React.js'],
    overview: [
      'An enterprise cyber underwriting platform that calculates real-time organisational risk scores for ransomware and breach exposure.',
    ],
    contributions: [
      { title: 'ML Risk Scoring', text: 'Integrated machine learning models and risk scoring formulas.' },
      { title: 'Multi-Tenant Architecture', text: 'Architected a multi-tenant subdomain setup with isolated API endpoints.' },
      { title: 'React Migration', text: 'Migrated legacy server-rendered PHP modules to a responsive React.js UI.' },
      { title: 'Hybrid REST APIs', text: 'Built REST APIs that combine Django/Python and PHP.' },
      { title: 'Hosting Cost Reduction', text: 'Cut cloud hosting costs by 15% through container and database query tuning.' },
    ],
    hue: 285,
  },
  {
    id: 'loanshastra',
    number: '02',
    category: 'Fintech · Loan Workflows',
    name: 'Loanshastra',
    stack: ['Python (Flask)', 'JavaScript', 'RESTful APIs', 'SQL', 'HTML5', 'CSS3', 'RBAC'],
    overview: [
      'A fintech platform that automates loan origination, document verification and multi-stakeholder workflows across lending partners and financial consultants.',
    ],
    contributions: [
      { title: 'Full-Stack Features', text: 'Built features in Python (Flask), JavaScript, HTML5 and CSS3.' },
      { title: 'Concurrent Users', text: 'Supports 300+ concurrent institutional users with zero session drop-off.' },
      { title: 'Task Allocation', text: 'Custom task allocation across stakeholders.' },
      { title: 'Role-Based Access Control', text: 'RBAC across 2 enterprise clients and 4 co-partner firms.' },
      { title: 'Secure Financial Data APIs', text: 'APIs built for secure handling of financial data.' },
    ],
    hue: 25,
  },
  {
    id: 'learnqoch',
    number: '03',
    category: 'EdTech · Management Platform',
    name: 'LearnQoch',
    url: 'https://ves.learnqoch.com/',
    stack: ['REST APIs', 'SQL', 'Manual Testing', 'Performance Testing', 'Software Testing', 'Postman API'],
    overview: [
      'An enterprise educational management platform for automated grading, attendance tracking, scheduling and student performance analytics.',
    ],
    contributions: [
      { title: 'API Performance', text: 'Profiled and tuned bottlenecks to cut API response times by 30%.' },
      { title: 'SQL & Schema Optimisation', text: 'Optimised SQL queries and relational schemas for assessment and attendance records.' },
      { title: 'Reporting Modules', text: 'Delivered timetable and student progress reporting modules.' },
    ],
    hue: 210,
  },
    {
    id: 'ai-job-intelligence',
    number: '04',
    category: 'AI Workflows · Job Automation',
    name: 'AI Job Intelligence & Automation Suite',
    period: 'In progress· 2026-Present',
    stack: ['Python', 'Gemini API', 'OpenAI API', 'n8n','FastAPI', 'TypeScript', 'Node.js',' PostgreSQL', 'Evolution API', 'Webhooks', 'LLM Evaluation', 'AI Workflows', 'LLM APIs', 'Automation', 'Data Enrichment', 'Web Application Stack'],    overview: [
      'A self-built, multi-module AI agent platform designed to automate my end-to-end job search workflow, combining job discovery, AI-powered resume matching, interview preparation, and WhatsApp/Email workflow automation with human-in-the-loop approval.',
    ],
    contributions: [
      { title: 'Automated Job Discovery & Filtering', text: 'Automates job discovery from my own profile.' },
      { title: 'AI Resume Matching & Interview Preparation', text: 'Calculates a match score between my resume and each job.' },
      { title: 'WhatsApp & Email Workflow Automation', text: 'Researches companies and the business problems they are working on.' },
      // { title: 'Recruiter Emails with Human Review', text: 'Generates personalised recruiter emails that I review manually before sending.' },
      // { title: 'Deduplication Filters', text: '24-hour and 7-day deduplication filters keep the same job from appearing twice.' },
      // { title: 'Application Tracking', text: 'Tracks applications, responses and progress.' },
    ],
    hue: 265,
  },
]
