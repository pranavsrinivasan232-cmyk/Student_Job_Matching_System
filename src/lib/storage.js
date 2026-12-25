import {
  INITIAL_STUDENT_PROFILE,
  INITIAL_EMPLOYER_PROFILE,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_AUDIT_LOGS
} from '../data/initialSeedData';
import { INITIAL_SKILLS } from '../data/skillCatalogue';

const STORAGE_KEYS = {
  STUDENT_PROFILE: 'skillmatch_student_profile_v1',
  EMPLOYER_PROFILE: 'skillmatch_employer_profile_v2',
  JOBS: 'skillmatch_jobs_v3',
  APPLICATIONS: 'skillmatch_applications_v2',
  SKILLS: 'skillmatch_skills_v1',
  AUDIT_LOGS: 'skillmatch_audit_logs_v2',
  BOOKMARKS: 'skillmatch_bookmarks_v1',
  ACTIVE_ROLE: 'skillmatch_active_role_v1',
  CURRENT_USER: 'skillmatch_current_user_v1'
};

function getStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Error reading localStorage key "${key}":`, err);
    return fallback;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error writing to localStorage key "${key}":`, err);
  }
}

export const StorageService = {
  // Reset all data to factory demo defaults
  resetAllData() {
    setStored(STORAGE_KEYS.STUDENT_PROFILE, INITIAL_STUDENT_PROFILE);
    setStored(STORAGE_KEYS.EMPLOYER_PROFILE, INITIAL_EMPLOYER_PROFILE);
    setStored(STORAGE_KEYS.JOBS, INITIAL_JOBS);
    setStored(STORAGE_KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
    setStored(STORAGE_KEYS.SKILLS, INITIAL_SKILLS);
    setStored(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
    setStored(STORAGE_KEYS.BOOKMARKS, ['job-101', 'job-103']);
    return true;
  },

  // Student Profile
  getStudentProfile() {
    return getStored(STORAGE_KEYS.STUDENT_PROFILE, INITIAL_STUDENT_PROFILE);
  },
  updateStudentProfile(updates) {
    const current = this.getStudentProfile();
    const updated = { ...current, ...updates, updatedAt: new Date().toISOString() };
    setStored(STORAGE_KEYS.STUDENT_PROFILE, updated);
    return updated;
  },

  // Employer Profile
  getEmployerProfile() {
    return getStored(STORAGE_KEYS.EMPLOYER_PROFILE, INITIAL_EMPLOYER_PROFILE);
  },
  updateEmployerProfile(updates) {
    const current = this.getEmployerProfile();
    const updated = { ...current, ...updates, updatedAt: new Date().toISOString() };
    setStored(STORAGE_KEYS.EMPLOYER_PROFILE, updated);
    return updated;
  },

  // Jobs (auto-merge any newly added seed jobs so nationwide listings appear immediately)
  getJobs() {
    const stored = getStored(STORAGE_KEYS.JOBS, INITIAL_JOBS);
    if (!Array.isArray(stored) || stored.length === 0) return INITIAL_JOBS;
    const existingIds = new Set(stored.map(j => j.id));
    const newSeedJobs = INITIAL_JOBS.filter(j => !existingIds.has(j.id));
    if (newSeedJobs.length > 0) {
      const merged = [...stored, ...newSeedJobs];
      setStored(STORAGE_KEYS.JOBS, merged);
      return merged;
    }
    return stored;
  },
  saveJob(jobData) {
    const jobs = this.getJobs();
    let updated;
    if (jobData.id) {
      updated = jobs.map(j => j.id === jobData.id ? { ...j, ...jobData, updatedAt: new Date().toISOString() } : j);
    } else {
      const newJob = {
        ...jobData,
        id: `job-${Date.now()}`,
        postedDate: new Date().toISOString().split('T')[0],
        applicantCount: 0,
        status: 'Active'
      };
      updated = [newJob, ...jobs];
    }
    setStored(STORAGE_KEYS.JOBS, updated);
    return updated;
  },
  deleteJob(jobId) {
    const jobs = this.getJobs().filter(j => j.id !== jobId);
    setStored(STORAGE_KEYS.JOBS, jobs);
    return jobs;
  },
  updateJobStatus(jobId, status) {
    const jobs = this.getJobs().map(j => j.id === jobId ? { ...j, status } : j);
    setStored(STORAGE_KEYS.JOBS, jobs);
    return jobs;
  },

  // Applications
  getApplications() {
    return getStored(STORAGE_KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
  },
  submitApplication(applicationData) {
    const applications = this.getApplications();
    const newApp = {
      ...applicationData,
      id: `app-${Date.now()}`,
      appliedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'Applied',
      employerFeedback: ''
    };
    const updated = [newApp, ...applications];
    setStored(STORAGE_KEYS.APPLICATIONS, updated);

    // Increment applicant count on job
    const jobs = this.getJobs().map(j => {
      if (j.id === applicationData.jobId) {
        return { ...j, applicantCount: (j.applicantCount || 0) + 1 };
      }
      return j;
    });
    setStored(STORAGE_KEYS.JOBS, jobs);

    return newApp;
  },
  updateApplicationStatus(applicationId, newStatus, feedbackText = '') {
    const applications = this.getApplications().map(app => {
      if (app.id === applicationId) {
        return {
          ...app,
          status: newStatus,
          employerFeedback: feedbackText !== undefined ? feedbackText : app.employerFeedback,
          updatedAt: new Date().toISOString()
        };
      }
      return app;
    });
    setStored(STORAGE_KEYS.APPLICATIONS, applications);
    return applications;
  },

  // Bookmarks
  getBookmarks() {
    return getStored(STORAGE_KEYS.BOOKMARKS, ['job-101', 'job-103']);
  },
  toggleBookmark(jobId) {
    const current = this.getBookmarks();
    let updated;
    if (current.includes(jobId)) {
      updated = current.filter(id => id !== jobId);
    } else {
      updated = [...current, jobId];
    }
    setStored(STORAGE_KEYS.BOOKMARKS, updated);
    return updated;
  },

  // Skills Catalogue
  getSkills() {
    return getStored(STORAGE_KEYS.SKILLS, INITIAL_SKILLS);
  },
  addSkillToCatalogue(skill) {
    const skills = this.getSkills();
    const newSkill = {
      ...skill,
      id: `sk-${Date.now()}`,
      aliases: skill.aliases || []
    };
    const updated = [...skills, newSkill];
    setStored(STORAGE_KEYS.SKILLS, updated);
    return updated;
  },
  deleteSkillFromCatalogue(skillId) {
    const skills = this.getSkills().filter(s => s.id !== skillId);
    setStored(STORAGE_KEYS.SKILLS, skills);
    return skills;
  },

  // Audit Logs
  getAuditLogs() {
    return getStored(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
  },
  addAuditLog(action, details, performedBy = 'System Admin') {
    const logs = this.getAuditLogs();
    const newLog = {
      id: `log-${Date.now()}`,
      action,
      details,
      performedBy,
      timestamp: new Date().toISOString()
    };
    const updated = [newLog, ...logs];
    setStored(STORAGE_KEYS.AUDIT_LOGS, updated);
    return updated;
  }
};
