// Constants for the Indian Job Market

export const SALARY_RANGES_INR = {
  fresher: { min: 300000, max: 600000 },
  junior: { min: 600000, max: 1200000 },
  mid: { min: 1200000, max: 2500000 },
  senior: { min: 2500000, max: 5000000 },
  lead: { min: 5000000, max: 10000000 }
};

export const INDIAN_CITIES = [
  'Mumbai',
  'Bangalore',
  'Delhi NCR',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Chandigarh'
];

export const CITY_MULTIPLIERS = {
  'Mumbai': 1.2,
  'Bangalore': 1.15,
  'Delhi NCR': 1.15,
  'Hyderabad': 1.1,
  'Pune': 1.05,
  'Chennai': 1.0,
  'Kolkata': 0.95,
  'Ahmedabad': 0.9,
  'Jaipur': 0.85,
  'Chandigarh': 0.9
};

export const EXPERIENCE_LEVELS = [
  { label: 'Fresher (0-1 years)', value: 'fresher', years: 0 },
  { label: 'Junior (1-3 years)', value: 'junior', years: 2 },
  { label: 'Mid-Level (3-6 years)', value: 'mid', years: 4 },
  { label: 'Senior (6-10 years)', value: 'senior', years: 8 },
  { label: 'Lead (10+ years)', value: 'lead', years: 12 }
];

export const LEARNING_PLATFORMS_INDIA = [
  {
    name: 'NPTEL',
    url: 'https://nptel.ac.in',
    type: 'Free',
    focus: 'Engineering & Sciences'
  },
  {
    name: 'Coursera India',
    url: 'https://www.coursera.org',
    type: 'Freemium',
    focus: 'All Domains'
  },
  {
    name: 'Udemy',
    url: 'https://www.udemy.com',
    type: 'Paid',
    focus: 'Tech & Business'
  },
  {
    name: 'Great Learning',
    url: 'https://www.greatlearning.in',
    type: 'Paid',
    focus: 'Data Science & AI'
  },
  {
    name: 'Simplilearn',
    url: 'https://www.simplilearn.com',
    type: 'Paid',
    focus: 'IT & Software'
  },
  {
    name: 'upGrad',
    url: 'https://www.upgrad.com',
    type: 'Paid',
    focus: 'Higher Education'
  },
  {
    name: 'Scaler Academy',
    url: 'https://www.scaler.com',
    type: 'Paid',
    focus: 'Programming'
  }
];

export const TOP_SKILLS_INDIA = {
  'Software Development': [
    'React', 'Node.js', 'Python', 'Java', 'JavaScript', 
    'TypeScript', 'Angular', 'Vue.js', 'Spring Boot', 'Django'
  ],
  'Data Science': [
    'Python', 'R', 'SQL', 'Machine Learning', 'Deep Learning',
    'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Data Visualization'
  ],
  'DevOps': [
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'Jenkins',
    'Git', 'CI/CD', 'Terraform', 'Ansible', 'Linux'
  ],
  'Mobile Development': [
    'React Native', 'Flutter', 'Android', 'iOS', 'Swift',
    'Kotlin', 'Java', 'Firebase', 'REST API', 'GraphQL'
  ],
  'Cloud Computing': [
    'AWS', 'Azure', 'Google Cloud', 'Serverless', 'Lambda',
    'S3', 'EC2', 'Cloud Architecture', 'Microservices', 'API Gateway'
  ]
};

export const JOB_CATEGORIES = [
  'Software Development',
  'Data Science & Analytics',
  'DevOps & Cloud',
  'Mobile Development',
  'UI/UX Design',
  'Product Management',
  'Quality Assurance',
  'Business Analyst',
  'Project Management',
  'Digital Marketing'
];

export const BIAS_KEYWORDS = {
  age: ['young', 'energetic', 'recent graduate', 'digital native', 'elderly'],
  gender: ['he', 'she', 'his', 'her', 'guys', 'manpower', 'chairman'],
  caste: ['brahmin', 'SC', 'ST', 'OBC'],
  religion: ['hindu', 'muslim', 'christian', 'sikh'],
  physical: ['fit', 'athletic', 'healthy appearance'],
  marital: ['single', 'married', 'bachelor']
};

export const INCLUSIVE_ALTERNATIVES = {
  'young and energetic': 'enthusiastic and motivated',
  'recent graduate': 'entry-level candidate',
  'digital native': 'tech-savvy professional',
  'guys': 'team members',
  'manpower': 'workforce',
  'chairman': 'chairperson',
  'he/his': 'they/their',
  'she/her': 'they/their'
};

export const MATCH_SCORE_RANGES = {
  excellent: { min: 80, max: 100, label: 'Excellent Match', color: 'green' },
  good: { min: 60, max: 79, label: 'Good Match', color: 'blue' },
  moderate: { min: 40, max: 59, label: 'Moderate Match', color: 'yellow' },
  poor: { min: 0, max: 39, label: 'Poor Match', color: 'red' }
};

export const LOCAL_STORAGE_KEYS = {
  USER: 'ai_resume_matcher_user',
  TOKEN: 'ai_resume_matcher_token',
  ANALYSES: 'ai_resume_matcher_analyses',
  HISTORY: 'ai_resume_matcher_history',
  SETTINGS: 'ai_resume_matcher_settings'
};

export const GUEST_LIMITS = {
  MAX_ANALYSES: 5,
  MAX_FILE_SIZE_MB: 5,
  SESSION_DURATION_HOURS: 24
};

export const FILE_FORMATS = {
  ALLOWED: ['.pdf', '.doc', '.docx', '.txt'],
  MAX_SIZE_MB: 10,
  MIME_TYPES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ]
};

export const API_ENDPOINTS = {
  ANALYZE: '/api/analyze',
  INTERVIEW_QUESTIONS: '/api/interview-questions',
  SALARY_PREDICTION: '/api/salary-prediction',
  SKILLS_GAP: '/api/skills-gap',
  CAREER_PATH: '/api/career-path',
  MARKET_ANALYSIS: '/api/market-analysis',
  BIAS_DETECTION: '/api/bias-detection'
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  ANALYSIS: '/analysis',
  PROFILE: '/profile',
  HISTORY: '/history',
  SETTINGS: '/settings'
};
