import React, { createContext, useContext, useState, useEffect } from 'react';
import { StorageService } from '../lib/storage';
import { SKILL_ASSESSMENTS } from '../data/assessmentQuestions';
import { calculateJobMatch } from '../lib/matchingAlgorithm';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { currentUser, updateCurrentUser } = useAuth();

  // Storage states
  const [jobs, setJobs] = useState(() => StorageService.getJobs());
  const [applications, setApplications] = useState(() => StorageService.getApplications());
  const [studentProfile, setStudentProfile] = useState(() => StorageService.getStudentProfile());
  const [employerProfile, setEmployerProfile] = useState(() => StorageService.getEmployerProfile());
  const [skillsCatalogue, setSkillsCatalogue] = useState(() => StorageService.getSkills());
  const [bookmarks, setBookmarks] = useState(() => StorageService.getBookmarks());
  const [auditLogs, setAuditLogs] = useState(() => StorageService.getAuditLogs());
  const [toasts, setToasts] = useState([]);

  // Sync profile identity with current student user
  useEffect(() => {
    if (currentUser && currentUser.role === 'student' && currentUser.name) {
      queueMicrotask(() => {
        setStudentProfile(prev => {
          if (prev.fullName !== currentUser.name || (currentUser.email && prev.email !== currentUser.email)) {
            const updated = {
              ...prev,
              fullName: currentUser.name,
              email: currentUser.email || prev.email,
              avatar: currentUser.avatar || prev.avatar
            };
            StorageService.updateStudentProfile(updated);
            return updated;
          }
          return prev;
        });
      });
    }
  }, [currentUser]);

  // Toast notification helper
  const addToast = (message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Profile calculations
  const calculateProfileStrength = () => {
    let score = 20; // baseline for account
    if (studentProfile.collegeName && studentProfile.department) score += 15;
    if (studentProfile.skills && studentProfile.skills.length >= 5) score += 20;
    else if (studentProfile.skills && studentProfile.skills.length >= 2) score += 10;
    if (studentProfile.projects && studentProfile.projects.length >= 2) score += 20;
    else if (studentProfile.projects && studentProfile.projects.length >= 1) score += 10;
    if (studentProfile.resumeUploadedAt || studentProfile.resumeFileName) score += 15;
    if (studentProfile.certifications && studentProfile.certifications.length >= 1) score += 10;
    return Math.min(score, 100);
  };

  // Student Profile Updates
  const updateProfile = (updates) => {
    const updated = StorageService.updateStudentProfile(updates);
    setStudentProfile(updated);
    if (updates.fullName && updateCurrentUser) {
      updateCurrentUser({ name: updates.fullName });
    }
    addToast('Profile updated successfully!', 'success');
    return updated;
  };

  const addSkill = (newSkill) => {
    const existing = studentProfile.skills || [];
    const skillName = typeof newSkill === 'string' ? newSkill : newSkill.name;
    const exists = existing.some(s => {
      const name = typeof s === 'string' ? s : s.name;
      return name.toLowerCase() === skillName.toLowerCase();
    });

    if (exists) {
      addToast(`Skill "${skillName}" is already in your profile`, 'info');
      return;
    }

    const updatedSkills = [...existing, typeof newSkill === 'string' ? { name: newSkill, level: 'Intermediate', category: 'General' } : newSkill];
    const updated = StorageService.updateStudentProfile({ skills: updatedSkills });
    setStudentProfile(updated);
    addToast(`Added "${skillName}" to your skills!`, 'success');
  };

  const removeSkill = (skillNameToRemove) => {
    const existing = studentProfile.skills || [];
    const updatedSkills = existing.filter(s => {
      const name = typeof s === 'string' ? s : s.name;
      return name.toLowerCase() !== skillNameToRemove.toLowerCase();
    });
    const updated = StorageService.updateStudentProfile({ skills: updatedSkills });
    setStudentProfile(updated);
    addToast(`Removed "${skillNameToRemove}" from skills`, 'info');
  };

  // Employer Profile Updates
  const updateEmployer = (updates) => {
    const updated = StorageService.updateEmployerProfile(updates);
    setEmployerProfile(updated);
    addToast('Company profile updated successfully!', 'success');
    return updated;
  };

  // Job Actions
  const saveJobListing = (jobData) => {
    const updatedJobs = StorageService.saveJob(jobData);
    setJobs(updatedJobs);
    StorageService.addAuditLog('JOB_POSTED', `Job listing "${jobData.title}" was saved/updated.`, currentUser?.name || 'System');
    setAuditLogs(StorageService.getAuditLogs());
    addToast(`Job "${jobData.title}" published successfully!`, 'success');
  };

  const deleteJobListing = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    const updatedJobs = StorageService.deleteJob(jobId);
    setJobs(updatedJobs);
    StorageService.addAuditLog('JOB_DELETED', `Job listing "${job?.title || jobId}" was removed.`, currentUser?.name || 'System');
    setAuditLogs(StorageService.getAuditLogs());
    addToast('Job listing removed successfully', 'info');
  };

  const changeJobStatus = (jobId, newStatus) => {
    const updatedJobs = StorageService.updateJobStatus(jobId, newStatus);
    setJobs(updatedJobs);
    StorageService.addAuditLog('JOB_STATUS_CHANGED', `Job status set to "${newStatus}" for ID ${jobId}`, currentUser?.name || 'System');
    setAuditLogs(StorageService.getAuditLogs());
    addToast(`Job status updated to ${newStatus}`, 'success');
  };

  // Application Actions
  const applyForJob = (job, coverNote = '', resumeFileName = studentProfile.resumeFileName) => {
    // Check if already applied
    const alreadyApplied = applications.some(a => a.jobId === job.id && a.studentId === studentProfile.id);
    if (alreadyApplied) {
      addToast('You have already applied for this position!', 'info');
      return false;
    }

    const match = calculateJobMatch(studentProfile, job);
    const applicationPayload = {
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.companyName,
      studentId: studentProfile.id,
      studentName: studentProfile.fullName,
      studentEmail: studentProfile.email,
      matchPercentage: match.matchPercentage,
      resumeFileName: resumeFileName || 'Student_Resume.pdf',
      coverNote,
      studentProfileSnapshot: {
        cgpa: studentProfile.cgpa,
        department: studentProfile.department,
        qualification: studentProfile.qualification,
        skills: studentProfile.skills,
        projects: studentProfile.projects,
        certifications: studentProfile.certifications
      }
    };

    const newApp = StorageService.submitApplication(applicationPayload);
    setApplications(StorageService.getApplications());
    setJobs(StorageService.getJobs());
    addToast(`Application sent to ${job.companyName} for ${job.title}!`, 'success');
    return newApp;
  };

  const updateApplication = (applicationId, status, feedback = '') => {
    const updated = StorageService.updateApplicationStatus(applicationId, status, feedback);
    setApplications(updated);
    addToast(`Candidate application status updated to "${status}"`, 'success');
  };

  // Bookmark Actions
  const toggleBookmark = (jobId) => {
    const updated = StorageService.toggleBookmark(jobId);
    setBookmarks(updated);
    const isSaved = updated.includes(jobId);
    addToast(isSaved ? 'Job added to bookmarks' : 'Job removed from bookmarks', 'info');
  };

  // Assessment Attempts & Badges
  const completeAssessment = (assessmentId, scorePercentage, passed, badgeTitle) => {
    if (passed && badgeTitle) {
      const currentBadges = studentProfile.earnedBadges || [];
      const currentCompleted = studentProfile.completedCourses || {};
      const updatedBadges = currentBadges.includes(badgeTitle)
        ? currentBadges
        : [...currentBadges, badgeTitle];
      const updatedCompleted = {
        ...currentCompleted,
        [badgeTitle]: {
          assessmentId,
          badgeTitle,
          scorePercentage,
          completedAt: new Date().toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          }),
        },
      };
      const updated = StorageService.updateStudentProfile({
        earnedBadges: updatedBadges,
        completedCourses: updatedCompleted,
      });
      setStudentProfile(updated);
    }
  };

  // Skill Catalogue Management (Admin)
  const addSkillToCatalogue = (newSkill) => {
    const updated = StorageService.addSkillToCatalogue(newSkill);
    setSkillsCatalogue(updated);
    StorageService.addAuditLog('SKILL_ADDED', `Admin added skill "${newSkill.name}" to catalogue`, currentUser?.name || 'System');
    setAuditLogs(StorageService.getAuditLogs());
    addToast(`Added "${newSkill.name}" to global skill catalogue`, 'success');
  };

  const removeSkillFromCatalogue = (skillId) => {
    const updated = StorageService.deleteSkillFromCatalogue(skillId);
    setSkillsCatalogue(updated);
    StorageService.addAuditLog('SKILL_REMOVED', `Admin removed skill ID ${skillId} from catalogue`, currentUser?.name || 'System');
    setAuditLogs(StorageService.getAuditLogs());
    addToast('Skill removed from catalogue', 'info');
  };

  // Reset demo data
  const resetAllData = () => {
    StorageService.resetAllData();
    setJobs(StorageService.getJobs());
    setApplications(StorageService.getApplications());
    setStudentProfile(StorageService.getStudentProfile());
    setEmployerProfile(StorageService.getEmployerProfile());
    setSkillsCatalogue(StorageService.getSkills());
    setBookmarks(StorageService.getBookmarks());
    setAuditLogs(StorageService.getAuditLogs());
    addToast('All demo data has been reset to original sample values', 'info');
  };

  return (
    <AppContext.Provider value={{
      jobs,
      applications,
      studentProfile,
      employerProfile,
      skillsCatalogue,
      assessments: SKILL_ASSESSMENTS,
      bookmarks,
      auditLogs,
      toasts,
      profileStrength: calculateProfileStrength(),
      addToast,
      removeToast,
      updateProfile,
      addSkill,
      removeSkill,
      updateEmployer,
      saveJobListing,
      deleteJobListing,
      changeJobStatus,
      applyForJob,
      updateApplication,
      toggleBookmark,
      completeAssessment,
      addSkillToCatalogue,
      removeSkillFromCatalogue,
      resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
