export interface FeaturedProject {
  id: 'banking-fraud' | 'ecommerce-intelligence' | 'startup-growth';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  dataNote: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface SkillGroup {
  title: string;
  items: { name: string; tag?: string }[];
}

export const PROFILE = {
  fullName: 'HRUTUJA CHAMPANERKAR',
  displayName: 'Hrutuja Champanerkar',
  handle: 'hrutujachampanerkar',
  role: 'Aspiring Data Analyst | Data Science Enthusiast',
  location: 'Mumbai, India',
  heroIntro:
    'I enjoy transforming complex data into meaningful insights and building practical technology solutions. With an interest in data analytics, business intelligence, and AI-driven applications, I work with Python, SQL, Excel, and Power BI to explore problems, uncover patterns, and develop data-driven solutions.',
  aboutSummary:
    'Currently pursuing a B.Tech in Computer Science Engineering (Data Science) at St. John College of Engineering & Management, building on my Diploma in Computer Engineering from Bhausaheb Vartak Polytechnic.',
  aboutFocus:
    'My curiosity sits at the intersection of data analytics, business intelligence, and AI/machine learning. I enjoy picking up new tools quickly and turning real-world questions into clean, practical projects.',
  links: {
    github: 'https://github.com/hrutujachampanerkar',
    linkedin: 'https://www.linkedin.com/in/hrutuja-champanerkar/' as string | null,
    email: 'hrutujachampanerkar41845@gmail.com' as string | null,
    resumeUrl: '/Hrutuja_resume.pdf' as string | null,
  },
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'banking-fraud',
    index: '01',
    title: 'Banking Fraud Detection System',
    subtitle: 'VaultSense · Fraud Intelligence & Risk Analytics',
    description:
      'An end-to-end banking fraud analytics platform unifying star-schema warehousing, automated ETL, imbalanced machine learning, Isolation Forest anomaly detection, and analyst triage dashboards.',
    status: 'Portfolio Ready · Synthetic Demo',
    dataNote: '5,000 synthetic demo rows (Kaggle MLG-ULB upload supported)',
    technologies: [
      'Python',
      'FastAPI',
      'Scikit-learn',
      'SQL / Star Schema',
      'React',
      'TypeScript',
      'Recharts',
    ],
    githubUrl: 'https://github.com/hrutujachampanerkar/banking-fraud-intelligence',
  },
  {
    id: 'ecommerce-intelligence',
    index: '02',
    title: 'E-Commerce Intelligence',
    subtitle: 'Interactive Business Intelligence Workspace',
    description:
      'An 8-page BI dashboard built to explore sales trends, customer CLV segments, product margins, filterable order management with CSV export, and a 6-stage data warehouse architecture.',
    status: 'Portfolio Ready · Synthetic Demo',
    dataNote: 'Deterministic demo dataset (1,000 customers · 5,000 orders)',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Recharts',
      'CSS Variables',
      'CSV Export',
    ],
    githubUrl: 'https://github.com/hrutujachampanerkar/E-Commerce-Intelligence',
  },
  {
    id: 'startup-growth',
    index: '03',
    title: 'Startup Growth Analytics',
    subtitle: 'Real-Data Analytics Engineering Platform',
    description:
      'A zero-synthetic analytics engineering project pairing live World Bank India macroeconomic data with Snowflake Bronze/Silver/Gold SQL DDL, dbt Core models, Power BI DAX guides, and FastAPI.',
    status: 'Portfolio Ready · Real Public Data',
    dataNote: 'World Bank India macro CSV (2015–2024) + Kaggle funding upload',
    technologies: [
      'Python',
      'FastAPI',
      'Snowflake DDL',
      'dbt Core',
      'Power BI (DAX)',
      'Tableau',
      'React',
    ],
    githubUrl: 'https://github.com/hrutujachampanerkar/startup-growth-opportunities',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming',
    items: [
      { name: 'Python' },
      { name: 'SQL' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'Java' },
      { name: 'JavaScript' },
    ],
  },
  {
    title: 'Data Analytics',
    items: [
      { name: 'Excel' },
      { name: 'PivotTables' },
      { name: 'Power BI' },
      { name: 'Power Query' },
      { name: 'DAX' },
      { name: 'Data Cleaning' },
      { name: 'EDA' },
      { name: 'KPI / MIS Reporting' },
      { name: 'Data Visualization' },
    ],
  },
  {
    title: 'Cloud',
    items: [{ name: 'AWS', tag: 'Beginner / Basic Knowledge' }],
  },
  {
    title: 'Databases',
    items: [{ name: 'MySQL' }, { name: 'MongoDB' }],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'FastAPI' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Google Colab' },
      { name: 'Postman' },
    ],
  },
  {
    title: 'AI Tools',
    items: [{ name: 'Claude' }, { name: 'GitHub Copilot' }],
  },
];

export const EXPERIENCE = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Branding Catalyst',
    period: '12 May 2026 – 11 June 2026',
    note: '1-month internship',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech CSE (Data Science)',
    institution: 'St. John College of Engineering & Management',
    meta: '2024–Present · CGPA: 9.15 / 10.00',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Bhausaheb Vartak Polytechnic',
    meta: '2024 · Aggregate: 78.6%',
  },
];

export const CERTIFICATIONS = [
  { title: 'Excel Skills Job Simulation', issuer: 'Forage · Nov 2026' },
  { title: 'Data Analytics using Power BI & Excel', issuer: 'TestriqQA Labs' },
  { title: 'Data Science & Prompt Engineering', issuer: 'TestriqQA Labs' },
  { title: 'App Development using Android Studio', issuer: 'Prayas Developers' },
  { title: 'Artificial Intelligence', issuer: 'STTP (Short-Term Training Program)' },
];

export const ACHIEVEMENTS = [
  { title: '2nd Prize – Technowvent 2023 (Bhausaheb Vartak Polytechnic)' },
  { title: 'Intercollege Technical Events – CODEVERSE 2023 & MEGALIO 5.0' },
];

export const LANGUAGES = ['English', 'Hindi', 'Marathi'];
