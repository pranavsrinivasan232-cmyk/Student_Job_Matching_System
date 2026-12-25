# STUDENT SKILL AND JOB MATCHING SYSTEM
### Final Year Diploma in Computer Science & Engineering (CSE) Capstone Project

A production-grade, full-stack recruitment and placement automation platform engineered with **React 19**, **Vite**, **Tailwind CSS v3.4**, **Recharts**, and **Supabase (PostgreSQL & Auth)**. 

SkillMatch bridges the gap between technical polytechnics/colleges and industry recruiters through automated resume skill extraction, explainable multi-factor job matching, interactive skill verification assessments, and role-based access control.

---

## 🌟 Key Highlights

1. **Dual-Mode Architecture**:
   - **Instant Offline / Demo Mode**: Out-of-the-box local storage persistence with pre-seeded, realistic data across students, employers, job listings, applications, and audit logs. Zero setup required for college evaluation and live viva demonstration.
   - **Live Cloud Supabase Mode**: Configured seamlessly by adding `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local` and running `supabase_schema.sql`.

2. **Intelligent Multi-Factor Matching Algorithm**:
   - Calculates a transparent 0–100% compatibility score based on:
     - **Technical Skill Overlap (50%)**: Normalized skill comparison with proficiency weights (Beginner, Intermediate, Advanced) and a +10% bonus for in-platform verified assessment badges.
     - **Project Portfolio (20%)**: Hands-on experience and technology stack relevance.
     - **Academic Eligibility (15%)**: CGPA requirements, qualification, and graduation cohort.
     - **Workplace & Location Fit (15%)**: Remote, hybrid, or preferred metropolitan locations.
   - Transparent **Skill Gap Analysis** identifying matched vs missing skills, plus targeted learning roadmaps.

3. **NLP Resume Skill Extractor**:
   - Client-side tokenization and alias-aware dictionary matching (150+ CSE skills).
   - Automatically detects candidate contact info, degree, CGPA, and technical skills.
   - Interactive confirmation checklist for students to verify detected skills before saving to their profile.

4. **Three-Tier Role-Based Access Control (RBAC)**:
   - **Student Portal**: Profile management, resume upload, recommended jobs with match rings, application tracker with visual timeline progress stepper, and interactive timed assessments.
   - **Employer Portal**: Company profile management, job posting modal with skill tags, candidate applicant ranking by match score %, resume inspection, and stage updates with recruiter notes.
   - **Admin / TPO Portal**: Placement analytics (Recharts area, bar, and pie charts), user directory with status toggles, job moderation, global skill taxonomy catalogue, and audit compliance trail.

5. **1-Click Demo Role Switcher**:
   - Easily toggle between **Aarav Sharma (Student)**, **Priya Patel (Employer)**, and **Prof. Rajesh Verma (TPO Admin)** from the top navigation bar for examiners.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React.js 19 with Vite 8 (Hot Module Replacement) |
| **Styling & Design System** | Tailwind CSS v3.4 with custom Deep Navy, Electric Blue, and Slate palette |
| **Icons** | Lucide React |
| **Data Visualizations** | Recharts (Responsive Area, Bar, and Pie Charts) |
| **Backend & Database** | Supabase PostgreSQL with Row Level Security (RLS) & Triggers |
| **Storage & Persistence** | Dual-Mode: Supabase Storage + LocalStorage Synchronization |
| **Celebratory UI** | Canvas Confetti for passed assessments and submitted applications |

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### 2. Installation
```bash
# Clone the repository and navigate to the directory
cd Student_Job_Matching_System

# Install dependencies
npm install --legacy-peer-deps
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to:
```
http://127.0.0.1:5173/
```

### 4. Build for Production
```bash
npm run build
```
Generates an optimized bundle in the `dist/` directory.

---

## 🗄️ Database Setup (Supabase)

To connect the application to your live Supabase cloud project:

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in the Supabase Dashboard.
3. Open [`supabase_schema.sql`](file:///c:/Users/prana/OneDrive/Desktop/Student_Job_Matching_System/supabase_schema.sql) in this repository and run all statements.
4. Copy your **Project URL** and **Anon Public Key** from *Project Settings -> API*.
5. Create a file named `.env.local` in the project root:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
6. Restart the development server (`npm run dev`). The app will automatically connect to your live database!

---

## 📂 Project Directory Structure

```
Student_Job_Matching_System/
├── index.html                      # HTML entry with Inter font & favicon
├── package.json                    # Project metadata & dependencies
├── tailwind.config.js              # Tailwind v3.4 design system configuration
├── postcss.config.js               # PostCSS configuration
├── vite.config.js                  # Vite configuration
├── supabase_schema.sql             # Full PostgreSQL schema with RLS & triggers
├── .env.example                    # Sample environment variables
│
├── src/
│   ├── main.jsx                    # Application bootstrapping
│   ├── App.jsx                     # Root router & layout container
│   ├── index.css                   # Tailwind directives & design utilities
│   │
│   ├── context/
│   │   ├── AuthContext.jsx         # Authentication & 1-click role switcher
│   │   └── AppContext.jsx          # Central state & data synchronization
│   │
│   ├── data/
│   │   ├── initialSeedData.js      # Realistic demo data (students, jobs, applications)
│   │   ├── skillCatalogue.js       # Master skill taxonomy with aliases
│   │   └── assessmentQuestions.js  # Timed MCQs with explanations & badges
│   │
│   ├── lib/
│   │   ├── matchingAlgorithm.js    # Multi-factor compatibility scoring engine
│   │   ├── resumeParser.js         # NLP tokenization & skill keyword extractor
│   │   ├── storage.js              # LocalStorage persistent storage service
│   │   └── supabaseClient.js       # Supabase client initializer
│   │
│   └── components/
│       ├── common/
│       │   ├── Navbar.jsx          # Role-aware header with quick role switcher
│       │   ├── Modal.jsx           # Accessible dialog with backdrop blur
│       │   ├── SkillBadge.jsx      # Skill chip with proficiency indicators
│       │   ├── MatchScoreRing.jsx  # Circular radial match score gauge
│       │   ├── SkillGapModal.jsx   # Gap analysis & recommended action plan
│       │   ├── ToastContainer.jsx  # Floating feedback notifications
│       │   └── VivaGuideModal.jsx  # Complete project documentation & viva Q&A
│       │
│       ├── student/
│       │   ├── StudentDashboard.jsx    # KPI cards, recommendations, recent apps
│       │   ├── StudentProfile.jsx      # Multi-tab academic, skills & portfolio manager
│       │   ├── ResumeUploadModal.jsx   # Drag-and-drop / paste text skill scanner
│       │   ├── JobBrowse.jsx           # Multi-parameter search & filtering
│       │   ├── JobDetailModal.jsx      # Job details, gap analysis & apply form
│       │   ├── StudentApplications.jsx # Stepper timeline application tracker
│       │   ├── SkillAssessments.jsx    # Certified assessments showcase
│       │   └── QuizModal.jsx           # Timed assessment engine with grading
│       │
│       ├── employer/
│       │   ├── EmployerDashboard.jsx     # Pipeline stats & Recharts bar chart
│       │   ├── EmployerJobListings.jsx   # Create, edit, toggle job listings
│       │   ├── JobPostModal.jsx          # Job creator with skill tag picker
│       │   ├── JobApplicantsView.jsx     # Match-ranked candidate screening table
│       │   ├── CandidateProfileDrawer.jsx# Resume viewer & hiring stage updater
│       │   └── CompanyProfile.jsx        # Organization branding & verification
│       │
│       └── admin/
│           ├── AdminDashboard.jsx        # Placement analytics with charts
│           ├── UserManagement.jsx        # User directory & role governance
│           ├── JobModeration.jsx         # Job approval, pause, & deletion
│           ├── SkillCatalogueManagement.jsx # Taxonomy curation
│           └── AuditLogs.jsx             # Administrative compliance log
```

---

## 🎓 Viva & Project Evaluation Summary

For oral examination and project demonstrations:
- Click the **"Viva Guide"** button in the top navigation bar to open the built-in presentation modal.
- Includes **System Architecture**, **Mathematical Scoring Formula**, **Database ER Diagram Summary**, and **Frequently Asked Examiner Questions**.
