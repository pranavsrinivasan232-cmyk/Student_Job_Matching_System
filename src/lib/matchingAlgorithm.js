/**
 * Intelligent Student-Job Matching Algorithm
 * Evaluates multi-factor compatibility between student profiles and job postings.
 * Designed for Student Skill and Job Matching System placement workflows with transparent scoring and skill-gap identification.
 */

// Normalizes skill names for comparison (e.g. "ReactJS" -> "react", "Node.js" -> "node")
export function normalizeSkill(skill) {
  if (!skill) return '';
  return skill
    .toLowerCase()
    .replace(/[.\-_]/g, '')
    .replace(/\s+/g, '')
    .trim();
}

/**
 * Calculates comprehensive match details between a student profile and a job posting.
 *
 * @param {Object} student - The student profile object
 * @param {Object} job - The job posting object
 * @returns {Object} Full breakdown of score, skill overlap, gaps, and recommendations
 */
export function calculateJobMatch(student, job) {
  if (!student || !job) {
    return {
      matchPercentage: 0,
      fitLevel: 'Developing Match',
      matchedSkills: [],
      missingSkills: [],
      extraStudentSkills: [],
      breakdown: {
        skillsScore: 0,
        projectsScore: 0,
        educationScore: 0,
        preferencesScore: 0,
      },
      recommendations: []
    };
  }

  // --- 1. TECHNICAL SKILL MATCH (50% WEIGHT) ---
  const jobRequiredSkills = job.requiredSkills || [];
  const studentSkills = student.skills || []; // array of objects { name, level, category } or strings

  const studentSkillMap = new Map();
  studentSkills.forEach(s => {
    const name = typeof s === 'string' ? s : s.name;
    const level = typeof s === 'object' && s.level ? s.level : 'Intermediate';
    studentSkillMap.set(normalizeSkill(name), { originalName: name, level });
  });

  // Also include skills verified through assessments or certifications
  const verifiedBadges = student.earnedBadges || [];
  const hasAssessmentBonus = (skillName) => {
    const norm = normalizeSkill(skillName);
    return verifiedBadges.some(b => normalizeSkill(b).includes(norm) || norm.includes(normalizeSkill(b)));
  };

  const matchedSkills = [];
  const missingSkills = [];

  let rawSkillScore = 0;
  const totalRequired = jobRequiredSkills.length;

  if (totalRequired > 0) {
    jobRequiredSkills.forEach(reqSkill => {
      const normReq = normalizeSkill(reqSkill);
      let matched = false;

      for (let [studentNorm, info] of studentSkillMap.entries()) {
        if (studentNorm === normReq || studentNorm.includes(normReq) || normReq.includes(studentNorm)) {
          matched = true;
          let weight = 1.0;
          if (info.level === 'Advanced') weight = 1.15;
          if (info.level === 'Beginner') weight = 0.85;
          if (hasAssessmentBonus(reqSkill)) weight += 0.1;

          rawSkillScore += weight;
          matchedSkills.push({
            name: reqSkill,
            studentLevel: info.level,
            isVerified: hasAssessmentBonus(reqSkill)
          });
          break;
        }
      }

      if (!matched) {
        missingSkills.push(reqSkill);
      }
    });

    // Normalize skill match to 50 points max
    const skillRatio = Math.min(rawSkillScore / totalRequired, 1.15);
    rawSkillScore = Math.min(Math.round(skillRatio * 50), 50);
  } else {
    rawSkillScore = 40; // Default if job has no explicit required skills
  }

  // Extra student skills not specifically required (adds up to 3 bonus points if relevant)
  const extraStudentSkills = studentSkills.filter(s => {
    const sName = typeof s === 'string' ? s : s.name;
    return !jobRequiredSkills.some(req => normalizeSkill(req) === normalizeSkill(sName));
  }).map(s => typeof s === 'string' ? s : s.name);

  const bonusPoints = Math.min(extraStudentSkills.length * 0.5, 3);
  const skillsScore = Math.min(Math.round(rawSkillScore + bonusPoints), 50);

  // --- 2. PROJECT & PRACTICAL EXPERIENCE MATCH (20% WEIGHT) ---
  let projectsScore = 10; // baseline
  const projects = student.projects || [];

  if (projects.length > 0) {
    // Check if project tech stack overlaps with job requirements
    let projectTechHits = 0;
    projects.forEach(p => {
      const pTechs = p.technologies || [];
      const hasOverlap = pTechs.some(tech => 
        jobRequiredSkills.some(req => normalizeSkill(req) === normalizeSkill(tech))
      );
      if (hasOverlap) projectTechHits += 1;
    });

    if (projects.length >= 3) projectsScore += 5;
    else if (projects.length >= 1) projectsScore += 3;

    if (projectTechHits >= 2) projectsScore += 5;
    else if (projectTechHits >= 1) projectsScore += 3;
  }
  projectsScore = Math.min(projectsScore, 20);

  // --- 3. ACADEMIC & ELIGIBILITY MATCH (15% WEIGHT) ---
  let educationScore = 12; // Standard eligible default
  const studentGradYear = parseInt(student.graduationYear) || 2026;
  const currentYear = new Date().getFullYear();

  // If job is for interns / freshers, recent or upcoming grads get full score
  if (job.jobType === 'Internship') {
    if (studentGradYear >= currentYear) {
      educationScore += 3;
    }
  } else {
    // Full-time
    if (studentGradYear <= currentYear + 1) {
      educationScore += 3;
    }
  }

  // CGPA check if minimum requirement specified
  if (job.minCgpa && student.cgpa) {
    if (parseFloat(student.cgpa) >= parseFloat(job.minCgpa)) {
      educationScore = Math.min(educationScore + 2, 15);
    } else {
      educationScore = Math.max(educationScore - 3, 5);
    }
  }
  educationScore = Math.min(educationScore, 15);

  // --- 4. PREFERENCES & LOCATION FIT (15% WEIGHT) ---
  let preferencesScore = 0;

  // Work mode & location
  const studentPrefLocations = student.preferredLocations || ['Any', 'Remote'];
  const jobLocation = job.location || 'Remote';
  const jobWorkplace = job.workplaceType || 'Remote'; // 'Remote' | 'On-site' | 'Hybrid'

  if (jobWorkplace === 'Remote' || studentPrefLocations.includes('Remote') || studentPrefLocations.includes('Any')) {
    preferencesScore += 8;
  } else if (studentPrefLocations.some(loc => jobLocation.toLowerCase().includes(loc.toLowerCase()))) {
    preferencesScore += 8;
  } else {
    preferencesScore += 4;
  }

  // Job type match (Full-time vs Internship)
  const studentDesiredType = student.preferredJobType || 'Both';
  if (studentDesiredType === 'Both' || studentDesiredType === job.jobType) {
    preferencesScore += 7;
  } else {
    preferencesScore += 3;
  }
  preferencesScore = Math.min(preferencesScore, 15);

  // --- TOTAL CALCULATION ---
  const totalScore = Math.min(Math.max(skillsScore + projectsScore + educationScore + preferencesScore, 15), 99);

  let fitLevel = 'Developing Match';
  if (totalScore >= 85) fitLevel = 'Exceptional Match';
  else if (totalScore >= 70) fitLevel = 'Strong Match';
  else if (totalScore >= 50) fitLevel = 'Moderate Match';

  // Recommendations for skill gaps
  const recommendations = missingSkills.map(skill => ({
    skill,
    action: `Consider completing a hands-on project or tutorial in ${skill} to increase your match rate by ~${Math.round(40 / Math.max(jobRequiredSkills.length, 1))}%!`,
    resource: `Learn ${skill} on modern learning platforms (freeCodeCamp, MDN, GitHub guides)`
  }));

  return {
    matchPercentage: totalScore,
    fitLevel,
    matchedSkills,
    missingSkills,
    extraStudentSkills,
    breakdown: {
      skillsScore,
      projectsScore,
      educationScore,
      preferencesScore,
      totalScore
    },
    recommendations
  };
}

/**
 * Sorts a list of jobs based on student compatibility.
 */
export function rankJobsForStudent(student, jobs = []) {
  if (!jobs || jobs.length === 0) return [];
  return jobs
    .map(job => {
      const match = calculateJobMatch(student, job);
      return {
        ...job,
        match
      };
    })
    .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);
}

/**
 * Sorts applicants for an employer job listing by match score.
 */
export function rankApplicantsForJob(job, applicants = []) {
  if (!applicants || applicants.length === 0) return [];
  return applicants
    .map(applicant => {
      const match = calculateJobMatch(applicant.studentProfile, job);
      return {
        ...applicant,
        match
      };
    })
    .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);
}
