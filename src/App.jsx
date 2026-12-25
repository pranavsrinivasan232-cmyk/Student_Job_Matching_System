import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Auth & Onboarding Components
import AuroraSignUp from './components/auth/AuroraSignUp';
import CompanyShowcaseLanding from './components/auth/CompanyShowcaseLanding';
import OnboardingWizard from './components/auth/OnboardingWizard';

// Common Components
import Navbar from './components/common/Navbar';
import ToastContainer from './components/common/ToastContainer';
import VivaGuideModal from './components/common/VivaGuideModal';
import Skill3DViewerModal from './components/common/Skill3DViewerModal';
import Premium3DColourCanvas from './components/common/Premium3DColourCanvas';
import AiChatWidget from './components/common/AiChatWidget';
import SkillMatchPricingSection from './components/common/SkillMatchPricingSection';
import SkillMatchAIStudio from './components/common/SkillMatchAIStudio';

// Student Components
import StudentDashboard from './components/student/StudentDashboard';
import JobBrowse from './components/student/JobBrowse';
import StudentApplications from './components/student/StudentApplications';
import SkillAssessments from './components/student/SkillAssessments';
import StudentProfile from './components/student/StudentProfile';

// Employer Components
import EmployerDashboard from './components/employer/EmployerDashboard';
import EmployerJobListings from './components/employer/EmployerJobListings';
import JobApplicantsView from './components/employer/JobApplicantsView';
import CompanyProfile from './components/employer/CompanyProfile';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';
import UserManagement from './components/admin/UserManagement';
import JobModeration from './components/admin/JobModeration';
import SkillCatalogueManagement from './components/admin/SkillCatalogueManagement';
import AuditLogs from './components/admin/AuditLogs';



import HomePage from './components/home/HomePage';

function AppContent() {
  const { isAuthenticated, needsOnboarding, role, isStudent, isEmployer, isAdmin } = useAuth();
  
  // Default tab based on role: after login, students immediately open student-dashboard to view 3D hero & matches
  const [activeTab, setActiveTab] = useState(() => {
    if (role === 'student') return 'student-dashboard';
    if (role === 'employer') return 'employer-dashboard';
    return 'admin-dashboard';
  });

  const [isVivaGuideOpen, setIsVivaGuideOpen] = useState(false);
  const [is3DModalOpen, setIs3DModalOpen] = useState(false);
  const [showGlobal3D, setShowGlobal3D] = useState(false);
  const [global3DShape, setGlobal3DShape] = useState('mountain');
  const [unauthView, setUnauthView] = useState('companies'); // 'companies' | 'register'
  const [selectedApplicantJobId, setSelectedApplicantJobId] = useState('All');
  const prevAuthRef = React.useRef(isAuthenticated);
  const prevRoleRef = React.useRef(role);

  // Sync activeTab upon login or role changes: students immediately open student-dashboard!
  React.useEffect(() => {
    const justLoggedIn = !prevAuthRef.current && isAuthenticated;
    const roleChanged = prevRoleRef.current !== role;

    if (justLoggedIn || roleChanged) {
      queueMicrotask(() => {
        if (isStudent) {
          setActiveTab('student-dashboard');
        } else if (isEmployer) {
          setActiveTab('employer-dashboard');
        } else if (isAdmin) {
          setActiveTab('admin-dashboard');
        }
      });
    }
    prevAuthRef.current = isAuthenticated;
    prevRoleRef.current = role;
  }, [isAuthenticated, role, isStudent, isEmployer, isAdmin]);

  // 1. If not logged in, show the Company Showcase & Video Reel first, then Login/Create Account!
  if (!isAuthenticated) {
    return (
      <>
        {unauthView === 'companies' ? (
          <CompanyShowcaseLanding
            onGoToSignUp={() => setUnauthView('register')}
            onOpenVivaGuide={() => setIsVivaGuideOpen(true)}
          />
        ) : (
          <AuroraSignUp
            onBackToCompanies={() => setUnauthView('companies')}
            onOpenVivaGuide={() => setIsVivaGuideOpen(true)}
            onLoginSuccess={(user) => {
              const targetRole = user?.role || 'student';
              if (targetRole === 'employer') setActiveTab('employer-dashboard');
              else if (targetRole === 'admin') setActiveTab('admin-dashboard');
              else setActiveTab('student-dashboard');
            }}
          />
        )}
        <ToastContainer />
        <VivaGuideModal
          isOpen={isVivaGuideOpen}
          onClose={() => setIsVivaGuideOpen(false)}
        />
        <Skill3DViewerModal
          isOpen={is3DModalOpen}
          onClose={() => setIs3DModalOpen(false)}
        />
      </>
    );
  }

  // 2. If newly registered and needs onboarding, collect their details!
  if (needsOnboarding) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-[#fbfaf7] text-[#141414] selection:bg-purple-600 selection:text-white">
        {showGlobal3D && (
          <Premium3DColourCanvas
            ambient={true}
            initialShape={global3DShape}
            initialPalette="tiranga"
          />
        )}
        <div className="relative z-10">
          <OnboardingWizard />
          <ToastContainer />
        </div>
      </div>
    );
  }

  // 3. Authenticated dashboard view - Active across ALL SITES & TABS
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#fbfaf7] text-[#141414] flex flex-col justify-between selection:bg-purple-600 selection:text-white">
      {/* Global 3D Indian Flag (Tiranga) Colour Animation Ambient Backdrop across ALL SITES */}
      {showGlobal3D && (
        <Premium3DColourCanvas
          ambient={true}
          initialShape={global3DShape}
          initialPalette="tiranga"
        />
      )}

      <div className="relative z-10 flex flex-col min-h-screen justify-between backdrop-blur-xs">
        <div>
          {/* Navbar with Global Tiranga 3D controls */}
          <Navbar
            activeTab={activeTab}
            setActiveTab={(tab) => {
              if (tab === 'employer-applicants') {
                setSelectedApplicantJobId('All');
              }
              setActiveTab(tab);
            }}
            onOpenVivaGuide={() => setIsVivaGuideOpen(true)}
            onOpen3DModal={() => setIs3DModalOpen(true)}
            showGlobal3D={showGlobal3D}
            onToggleGlobal3D={() => setShowGlobal3D(!showGlobal3D)}
            global3DShape={global3DShape}
            onChange3DShape={setGlobal3DShape}
          />

          {/* Main Content Area */}
          {activeTab === 'home' ? (
            <HomePage
              onOpenVivaGuide={() => setIsVivaGuideOpen(true)}
              onOpen3DModal={() => setIs3DModalOpen(true)}
            />
          ) : (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* STUDENT VIEWS */}
              {isStudent && (
            <>
              {activeTab === 'student-dashboard' && (
                <StudentDashboard onNavigateTab={setActiveTab} />
              )}
              {activeTab === 'job-browse' && (
                <JobBrowse />
              )}
              {activeTab === 'student-applications' && (
                <StudentApplications onBrowseJobs={() => setActiveTab('job-browse')} />
              )}
              {activeTab === 'skill-assessments' && (
                <SkillAssessments />
              )}
              {activeTab === 'student-profile' && (
                <StudentProfile onNavigateTab={setActiveTab} />
              )}
            </>
          )}

          {/* EMPLOYER VIEWS */}
          {isEmployer && (
            <>
              {activeTab === 'employer-dashboard' && (
                <EmployerDashboard
                  onNavigateTab={setActiveTab}
                  onSelectJobForApplicants={(jobId) => {
                    setSelectedApplicantJobId(jobId || 'All');
                    setActiveTab('employer-applicants');
                  }}
                />
              )}
              {activeTab === 'employer-jobs' && (
                <EmployerJobListings
                  onSelectJobForApplicants={(jobId) => {
                    setSelectedApplicantJobId(jobId || 'All');
                    setActiveTab('employer-applicants');
                  }}
                />
              )}
              {activeTab === 'employer-applicants' && (
                <JobApplicantsView preselectedJobId={selectedApplicantJobId} />
              )}
              {activeTab === 'employer-profile' && (
                <CompanyProfile />
              )}
            </>
          )}

          {/* ADMIN VIEWS */}
          {isAdmin && (
            <>
              {activeTab === 'admin-dashboard' && (
                <AdminDashboard onNavigateTab={setActiveTab} />
              )}
              {activeTab === 'admin-users' && (
                <UserManagement />
              )}
              {activeTab === 'admin-moderation' && (
                <JobModeration />
              )}
              {activeTab === 'admin-skills' && (
                <SkillCatalogueManagement />
              )}
              {activeTab === 'admin-logs' && (
                <AuditLogs />
              )}
            </>
          )}

          {/* AI PROMPT STUDIO VIEW */}
          {activeTab === 'ai-studio' && (
            <SkillMatchAIStudio onNavigateTab={setActiveTab} />
          )}

          {/* PRICING & PLANS VIEW */}
          {activeTab === 'pricing' && (
            <SkillMatchPricingSection />
          )}
        </main>
      )}
      </div>

      {/* Floating Alerts Container */}
      <ToastContainer />

      {/* Viva / Evaluation Guide Modal */}
      <VivaGuideModal
        isOpen={isVivaGuideOpen}
        onClose={() => setIsVivaGuideOpen(false)}
      />

      {/* 3D Skill Space Modal */}
      <Skill3DViewerModal
        isOpen={is3DModalOpen}
        onClose={() => setIs3DModalOpen(false)}
      />

      {/* Floating SkillMatch AI Chat Assistant */}
      <AiChatWidget onNavigateTab={setActiveTab} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
