import { SALARY_RANGES_INR, CITY_MULTIPLIERS } from './constants';

/**
 * Format currency in Indian Rupees
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Format large numbers with Indian numbering system (Lakhs, Crores)
 */
export const formatIndianNumber = (num) => {
  if (num >= 10000000) {
    return `${(num / 10000000).toFixed(2)} Cr`;
  } else if (num >= 100000) {
    return `${(num / 100000).toFixed(2)} L`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(2)} K`;
  }
  return num.toString();
};

/**
 * Calculate salary based on experience and location
 */
export const calculateSalary = (experienceLevel, city = 'Bangalore', skills = []) => {
  const baseRange = SALARY_RANGES_INR[experienceLevel];
  const cityMultiplier = CITY_MULTIPLIERS[city] || 1.0;
  
  // Skill multiplier (high-demand skills increase salary)
  const highValueSkills = ['React', 'Node.js', 'AWS', 'Docker', 'Kubernetes', 'Python', 'Machine Learning'];
  const matchingSkills = skills.filter(skill => 
    highValueSkills.some(hvs => skill.toLowerCase().includes(hvs.toLowerCase()))
  );
  const skillMultiplier = 1 + (matchingSkills.length * 0.05); // 5% per high-value skill
  
  return {
    min: Math.round(baseRange.min * cityMultiplier * skillMultiplier),
    max: Math.round(baseRange.max * cityMultiplier * skillMultiplier)
  };
};

/**
 * Extract keywords from text
 */
export const extractKeywords = (text) => {
  const commonWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
    'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should',
    'can', 'could', 'may', 'might', 'must', 'shall'
  ]);
  
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3 && !commonWords.has(word));
  
  // Count frequency
  const frequency = {};
  words.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });
  
  // Sort by frequency and return top keywords
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word]) => word);
};

/**
 * Calculate match score between resume and job description
 */
export const calculateMatchScore = (resumeText, jobDescription) => {
  const resumeKeywords = new Set(extractKeywords(resumeText));
  const jobKeywords = extractKeywords(jobDescription);
  
  let matchCount = 0;
  jobKeywords.forEach(keyword => {
    if (resumeKeywords.has(keyword)) {
      matchCount++;
    }
  });
  
  const matchPercentage = (matchCount / jobKeywords.length) * 100;
  return Math.min(Math.round(matchPercentage), 100);
};

/**
 * Determine experience level from text
 */
export const determineExperienceLevel = (text) => {
  const yearsMatch = text.match(/(\d+)\+?\s*(?:years?|yrs?)/i);
  
  if (!yearsMatch) return 'fresher';
  
  const years = parseInt(yearsMatch[1]);
  
  if (years === 0 || years === 1) return 'fresher';
  if (years <= 3) return 'junior';
  if (years <= 6) return 'mid';
  if (years <= 10) return 'senior';
  return 'lead';
};

/**
 * Format date to readable format
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Format time ago
 */
export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  };
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
    }
  }
  
  return 'Just now';
};

/**
 * Generate random ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Validate email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 */
export const validatePassword = (password) => {
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const strength = [minLength, hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar]
    .filter(Boolean).length;
  
  return {
    isValid: strength >= 3,
    strength: strength,
    message: strength >= 4 ? 'Strong' : strength >= 3 ? 'Medium' : 'Weak'
  };
};

/**
 * Parse resume text (simplified version)
 */
export const parseResume = (text) => {
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/);
  const phoneMatch = text.match(/(?:\+91|0)?[6-9]\d{9}/);
  
  const skills = [];
  const commonSkills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'SQL',
    'AWS', 'Docker', 'Kubernetes', 'Git', 'HTML', 'CSS',
    'TypeScript', 'MongoDB', 'PostgreSQL', 'Redis'
  ];
  
  commonSkills.forEach(skill => {
    if (text.toLowerCase().includes(skill.toLowerCase())) {
      skills.push(skill);
    }
  });
  
  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    skills: skills,
    experience: determineExperienceLevel(text)
  };
};

/**
 * Detect bias in text
 */
export const detectBias = (text) => {
  const biasKeywords = {
    age: ['young', 'energetic', 'recent graduate', 'digital native'],
    gender: ['he', 'she', 'his', 'her', 'guys', 'manpower'],
    other: ['cultural fit', 'native speaker']
  };
  
  const detectedIssues = [];
  
  Object.entries(biasKeywords).forEach(([category, keywords]) => {
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      if (regex.test(text)) {
        detectedIssues.push({
          category: category,
          keyword: keyword,
          message: `Found potentially biased term: "${keyword}"`
        });
      }
    });
  });
  
  return {
    hasIssues: detectedIssues.length > 0,
    issues: detectedIssues
  };
};

/**
 * Get file extension
 */
export const getFileExtension = (filename) => {
  return filename.slice(((filename.lastIndexOf('.') - 1) >>> 0) + 2);
};

/**
 * Truncate text
 */
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

/**
 * Deep clone object
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
