import {
  extractKeywords,
  calculateMatchScore,
  parseResume,
  detectBias,
  calculateSalary,
  determineExperienceLevel
} from '../utils/helpers';
import { LEARNING_PLATFORMS_INDIA, TOP_SKILLS_INDIA } from '../utils/constants';

/**
 * AI Service
 * Handles all AI-powered analysis features
 */

class AIService {
  /**
   * Analyze resume against job description
   */
  async analyzeResume(resumeText, jobDescription) {
    // Simulate API delay
    await this.delay(2000);

    const resumeKeywords = extractKeywords(resumeText);
    const jobKeywords = extractKeywords(jobDescription);
    const parsedResume = parseResume(resumeText);
    
    // Calculate various match scores
    const overallScore = calculateMatchScore(resumeText, jobDescription);
    const keywordMatch = this.calculateKeywordMatch(resumeKeywords, jobKeywords);
    const experienceMatch = this.calculateExperienceMatch(resumeText, jobDescription);
    const skillsMatch = this.calculateSkillsMatch(parsedResume.skills, jobDescription);
    const educationMatch = this.calculateEducationMatch(resumeText, jobDescription);

    // Find matched and missing keywords
    const matchedKeywords = resumeKeywords.filter(kw => 
      jobKeywords.some(jk => jk.includes(kw) || kw.includes(jk))
    ).slice(0, 10);
    
    const missingKeywords = jobKeywords
      .filter(kw => !resumeKeywords.some(rk => rk.includes(kw) || kw.includes(rk)))
      .slice(0, 8);

    return {
      matchScore: overallScore,
      keywordMatch,
      experienceMatch,
      skillsMatch,
      educationMatch,
      matchedKeywords,
      missingKeywords,
      parsedData: parsedResume,
      strengths: this.identifyStrengths(resumeText, jobDescription),
      improvements: this.suggestImprovements(missingKeywords, parsedResume)
    };
  }

  /**
   * Generate interview questions
   */
  async generateInterviewQuestions(resumeText, jobDescription, role = 'Software Developer') {
    await this.delay(1500);

    const parsedResume = parseResume(resumeText);
    const experienceLevel = parsedResume.experience;
    
    const questions = [];

    // Technical questions based on skills
    if (parsedResume.skills.includes('React')) {
      questions.push('Can you explain the concept of Virtual DOM in React and how it improves performance?');
      questions.push('How do you manage state in large React applications? Have you used Redux or Context API?');
    }

    if (parsedResume.skills.includes('Node.js')) {
      questions.push('Explain the event loop in Node.js and how it handles asynchronous operations.');
      questions.push('What are the key differences between REST and GraphQL APIs?');
    }

    if (parsedResume.skills.includes('Python')) {
      questions.push('What are Python decorators and when would you use them?');
      questions.push('Can you explain the difference between lists and tuples in Python?');
    }

    // Experience-based questions
    if (experienceLevel === 'senior' || experienceLevel === 'lead') {
      questions.push('Describe a time when you had to make a critical technical decision that impacted the entire team.');
      questions.push('How do you approach mentoring junior developers?');
    } else if (experienceLevel === 'mid') {
      questions.push('Tell me about a challenging project you worked on and how you overcame obstacles.');
      questions.push('How do you handle code reviews and feedback?');
    } else {
      questions.push('What motivated you to pursue a career in software development?');
      questions.push('Describe a project from your education or internship that you\'re proud of.');
    }

    // Behavioral questions
    questions.push('How do you prioritize tasks when working on multiple projects?');
    questions.push('Describe a situation where you had to work with a difficult team member.');
    
    // Role-specific questions
    questions.push(`What interests you most about this ${role} position?`);
    questions.push('Where do you see yourself in the next 3-5 years?');

    return questions.slice(0, 10);
  }

  /**
   * Predict salary range
   */
  async predictSalary(resumeText, location = 'Bangalore', role = 'Software Developer') {
    await this.delay(1000);

    const parsedResume = parseResume(resumeText);
    const experienceLevel = parsedResume.experience;
    const salaryRange = calculateSalary(experienceLevel, location, parsedResume.skills);

    return {
      min: salaryRange.min,
      max: salaryRange.max,
      currency: 'INR',
      location,
      experienceLevel,
      factors: [
        'Years of experience and skill level',
        'Current market demand for skills',
        `Geographic location: ${location}`,
        'Company size and industry standards',
        'High-demand skills premium'
      ]
    };
  }

  /**
   * Analyze skills gap
   */
  async analyzeSkillsGap(resumeText, jobDescription) {
    await this.delay(1500);

    const parsedResume = parseResume(resumeText);
    const jobKeywords = extractKeywords(jobDescription);
    
    const requiredSkills = [
      'React', 'Node.js', 'JavaScript', 'TypeScript', 'Python',
      'AWS', 'Docker', 'Kubernetes', 'Git', 'SQL', 'MongoDB'
    ];

    const missingSkills = requiredSkills.filter(skill => 
      !parsedResume.skills.some(rs => rs.toLowerCase().includes(skill.toLowerCase()))
    );

    const skillsGap = missingSkills.map(skill => ({
      skill,
      priority: this.determineSkillPriority(skill, jobDescription),
      courses: this.recommendCourses(skill),
      estimatedTime: this.estimateLearningTime(skill)
    })).slice(0, 6);

    return skillsGap;
  }

  /**
   * Visualize career path
   */
  async visualizeCareerPath(resumeText, currentRole = 'Software Developer') {
    await this.delay(1000);

    const parsedResume = parseResume(resumeText);
    const experienceLevel = parsedResume.experience;

    const careerPaths = {
      fresher: [
        { role: 'Junior Developer', timeframe: '0-1 years', probability: 95 },
        { role: 'Software Developer', timeframe: '1-3 years', probability: 85 },
        { role: 'Senior Developer', timeframe: '3-5 years', probability: 70 },
        { role: 'Tech Lead', timeframe: '5-7 years', probability: 50 }
      ],
      junior: [
        { role: 'Software Developer', timeframe: '0-1 years', probability: 90 },
        { role: 'Senior Developer', timeframe: '2-3 years', probability: 80 },
        { role: 'Tech Lead', timeframe: '4-5 years', probability: 65 },
        { role: 'Engineering Manager', timeframe: '6-8 years', probability: 45 }
      ],
      mid: [
        { role: 'Senior Developer', timeframe: '0-1 years', probability: 85 },
        { role: 'Tech Lead', timeframe: '1-2 years', probability: 75 },
        { role: 'Engineering Manager', timeframe: '3-4 years', probability: 60 },
        { role: 'Director of Engineering', timeframe: '5-7 years', probability: 40 }
      ],
      senior: [
        { role: 'Tech Lead', timeframe: '0-1 years', probability: 80 },
        { role: 'Engineering Manager', timeframe: '1-2 years', probability: 70 },
        { role: 'Director of Engineering', timeframe: '3-5 years', probability: 55 },
        { role: 'VP of Engineering', timeframe: '5-8 years', probability: 35 }
      ],
      lead: [
        { role: 'Engineering Manager', timeframe: '0-1 years', probability: 75 },
        { role: 'Director of Engineering', timeframe: '1-3 years', probability: 65 },
        { role: 'VP of Engineering', timeframe: '3-5 years', probability: 50 },
        { role: 'CTO', timeframe: '5-10 years', probability: 30 }
      ]
    };

    return careerPaths[experienceLevel] || careerPaths.mid;
  }

  /**
   * Analyze market trends
   */
  async analyzeMarket(role = 'Software Developer', location = 'Bangalore') {
    await this.delay(1000);

    return {
      demandTrend: 'High',
      competitionLevel: 'Medium-High',
      topSkillsInMarket: TOP_SKILLS_INDIA['Software Development'],
      averageExperience: '3-5 years',
      hiringCompanies: ['TCS', 'Infosys', 'Wipro', 'Amazon', 'Microsoft', 'Google', 'Flipkart'],
      averageSalary: '12-18 LPA',
      growthProjection: '+15% YoY',
      insights: [
        `Strong demand for ${role} in ${location}`,
        'Cloud computing skills are highly valued',
        'Full-stack developers are in high demand',
        'Startups are actively hiring'
      ]
    };
  }

  /**
   * Detect bias in job description
   */
  async detectJobBias(jobDescription) {
    await this.delay(800);

    const biasAnalysis = detectBias(jobDescription);
    
    const suggestions = [];
    
    if (biasAnalysis.hasIssues) {
      biasAnalysis.issues.forEach(issue => {
        if (issue.category === 'age') {
          suggestions.push('Use age-neutral language like "enthusiastic" instead of "young and energetic"');
        } else if (issue.category === 'gender') {
          suggestions.push('Use gender-neutral pronouns (they/them) or alternate between he/she');
        } else {
          suggestions.push('Focus on skills and qualifications rather than cultural fit');
        }
      });
    }

    return {
      hasIssues: biasAnalysis.hasIssues,
      issues: biasAnalysis.issues.map(i => i.message),
      suggestions: suggestions.length > 0 ? suggestions : ['Job description uses inclusive language'],
      score: biasAnalysis.hasIssues ? Math.max(50, 100 - (biasAnalysis.issues.length * 15)) : 100
    };
  }

  // Helper methods
  
  calculateKeywordMatch(resumeKeywords, jobKeywords) {
    const matches = resumeKeywords.filter(rk => 
      jobKeywords.some(jk => jk.includes(rk) || rk.includes(jk))
    );
    return Math.min(Math.round((matches.length / jobKeywords.length) * 100), 100);
  }

  calculateExperienceMatch(resumeText, jobDescription) {
    const resumeExp = determineExperienceLevel(resumeText);
    const jobExp = determineExperienceLevel(jobDescription);
    
    const expLevels = { fresher: 0, junior: 1, mid: 2, senior: 3, lead: 4 };
    const diff = Math.abs(expLevels[resumeExp] - expLevels[jobExp]);
    
    return Math.max(100 - (diff * 20), 60);
  }

  calculateSkillsMatch(resumeSkills, jobDescription) {
    const jobKeywords = extractKeywords(jobDescription);
    const matchedSkills = resumeSkills.filter(skill => 
      jobKeywords.some(kw => kw.toLowerCase().includes(skill.toLowerCase()))
    );
    
    return resumeSkills.length > 0 
      ? Math.min(Math.round((matchedSkills.length / resumeSkills.length) * 100), 100)
      : 50;
  }

  calculateEducationMatch(resumeText, jobDescription) {
    const educationKeywords = ['bachelor', 'master', 'phd', 'b.tech', 'm.tech', 'b.e', 'm.e', 'mca', 'bca'];
    
    const hasResumeEdu = educationKeywords.some(kw => resumeText.toLowerCase().includes(kw));
    const requiresEdu = educationKeywords.some(kw => jobDescription.toLowerCase().includes(kw));
    
    if (requiresEdu && hasResumeEdu) return 90;
    if (requiresEdu && !hasResumeEdu) return 50;
    return 80;
  }

  identifyStrengths(resumeText, jobDescription) {
    const strengths = [];
    
    if (resumeText.toLowerCase().includes('project')) {
      strengths.push('Demonstrated project experience');
    }
    if (resumeText.toLowerCase().includes('lead') || resumeText.toLowerCase().includes('manage')) {
      strengths.push('Leadership and management experience');
    }
    if (resumeText.toLowerCase().includes('agile') || resumeText.toLowerCase().includes('scrum')) {
      strengths.push('Familiar with agile methodologies');
    }
    if (resumeText.length > 1000) {
      strengths.push('Comprehensive resume with detailed experience');
    }
    
    return strengths.slice(0, 5);
  }

  suggestImprovements(missingKeywords, parsedResume) {
    const improvements = [];
    
    if (missingKeywords.length > 0) {
      improvements.push(`Add relevant skills: ${missingKeywords.slice(0, 3).join(', ')}`);
    }
    if (!parsedResume.email) {
      improvements.push('Include contact email address');
    }
    if (!parsedResume.phone) {
      improvements.push('Include phone number');
    }
    improvements.push('Add quantifiable achievements (e.g., "Improved performance by 30%")');
    improvements.push('Include relevant certifications or training');
    
    return improvements.slice(0, 5);
  }

  determineSkillPriority(skill, jobDescription) {
    const highPrioritySkills = ['React', 'Node.js', 'AWS', 'Python', 'Docker', 'Kubernetes'];
    
    if (highPrioritySkills.includes(skill) && jobDescription.toLowerCase().includes(skill.toLowerCase())) {
      return 'High';
    }
    return 'Medium';
  }

  recommendCourses(skill) {
    const courseMap = {
      'React': ['React - The Complete Guide (Udemy)', 'React for Beginners (Scaler)'],
      'Node.js': ['Node.js Complete Course (NPTEL)', 'Node.js Masterclass (Udemy)'],
      'AWS': ['AWS Certified Solutions Architect (Coursera)', 'AWS Fundamentals (Great Learning)'],
      'Docker': ['Docker Mastery (Udemy)', 'Docker for Beginners (Simplilearn)'],
      'Python': ['Python for Everybody (NPTEL)', 'Complete Python Bootcamp (Udemy)'],
      'TypeScript': ['Understanding TypeScript (Udemy)', 'TypeScript Deep Dive (Scaler)'],
      'Kubernetes': ['Kubernetes for Beginners (Simplilearn)', 'K8s Complete Course (upGrad)']
    };
    
    return courseMap[skill] || ['Introduction to ' + skill + ' (Coursera)', skill + ' Fundamentals (Udemy)'];
  }

  estimateLearningTime(skill) {
    const timeMap = {
      'React': '2-3 months',
      'Node.js': '1-2 months',
      'AWS': '3-4 months',
      'Docker': '1 month',
      'Python': '2-3 months',
      'TypeScript': '1 month',
      'Kubernetes': '2 months'
    };
    
    return timeMap[skill] || '1-2 months';
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new AIService();
