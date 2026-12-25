# FINAL YEAR DIPLOMA CSE PROJECT REPORT
## STUDENT SKILL AND JOB MATCHING SYSTEM

**Academic Program:** Diploma in Computer Science & Engineering (CSE)  
**Academic Year:** 2025 – 2026  
**Project Category:** Full-Stack Web Application / Intelligent Placement Automation  

---

### 1. ABSTRACT

In contemporary higher education and polytechnic institutions, traditional campus recruitment relies heavily on manual resume screening and generic job boards. Students frequently struggle to understand why they do not qualify for specific engineering roles, while recruitment teams are overwhelmed with unranked applicant pools. 

The **Student Skill and Job Matching System (SkillMatch)** addresses these limitations by providing an automated, explainable matching platform. The system integrates:
1. An NLP-driven client-side resume skill extractor that identifies technical competencies, qualifications, and contact information.
2. A transparent multi-factor matching algorithm weighting technical skills (50%), practical project experience (20%), academic eligibility (15%), and location/workplace preferences (15%).
3. Interactive timed skill assessments that grant verifiable digital badges for verified skills.
4. A three-tier role-based access control (RBAC) architecture separating Student, Employer, and Placement Administrator workflows.
5. Dual-mode persistence combining live Supabase cloud PostgreSQL with offline browser storage for presentation reliability.

---

### 2. SYSTEM ARCHITECTURE

```
+-----------------------------------------------------------------------------------+
|                                PRESENTATION TIER                                  |
|   React 19 (JSX) + Vite 8 + Tailwind CSS v3.4 + Lucide React + Recharts           |
+-----------------------------------------------------------------------------------+
           |                                                      |
           v                                                      v
+-----------------------------+                    +--------------------------------+
|       STUDENT MODULE        |                    |        EMPLOYER MODULE         |
| • Profile & Resume Scanner  |                    | • Company Profile & Branding   |
| • Multi-Factor Match Engine |                    | • Job / Internship Posting     |
| • Stepper Application Track |                    | • Applicant Ranking by Match % |
| • Timed Skill Assessments   |                    | • Hiring Decision & Feedback   |
+-----------------------------+                    +--------------------------------+
           |                                                      |
           +-----------------------------+------------------------+
                                         |
                                         v
                      +------------------------------------+
                      |            ADMIN MODULE            |
                      | • Institutional Placement Charts   |
                      | • User Directory & Role Governance |
                      | • Job Moderation & Compliance      |
                      | • Master Skill Taxonomy Catalogue  |
                      | • Audit Activity Trail             |
                      +------------------------------------+
                                         |
+-----------------------------------------------------------------------------------+
|                                 APPLICATION TIER                                  |
| • Multi-Factor Matching Algorithm (matchingAlgorithm.js)                          |
| • Tokenizing Skill & Resume Parser (resumeParser.js)                              |
| • Assessment Evaluator & Badge Issuer (assessmentQuestions.js)                    |
| • Dual-Mode Storage Service (storage.js)                                          |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                                  DATA TIER                                        |
| • Supabase PostgreSQL Cloud Database (supabase_schema.sql)                        |
| • Supabase Auth & Row Level Security (RLS) Policies                               |
| • Synchronized LocalStorage Persistence (Offline Demo Mode)                       |
+-----------------------------------------------------------------------------------+
```

---

### 3. MATHEMATICAL MODEL: MULTI-FACTOR MATCHING ALGORITHM

The compatibility score $S_{total} \in [0, 100]$ between a student profile $P_{student}$ and a job posting $J_{job}$ is calculated as a weighted linear combination:

$$S_{total} = (W_{skills} \times S_{skills}) + (W_{projects} \times S_{projects}) + (W_{academic} \times S_{academic}) + (W_{preferences} \times S_{preferences})$$

Where:
- $W_{skills} = 0.50$ (Maximum 50 points)
- $W_{projects} = 0.20$ (Maximum 20 points)
- $W_{academic} = 0.15$ (Maximum 15 points)
- $W_{preferences} = 0.15$ (Maximum 15 points)

#### 3.1 Technical Skill Score ($S_{skills}$)
For each required skill $r_i \in J_{requiredSkills}$:
$$\text{Weight}(s_j) = \begin{cases} 1.15 & \text{if Proficiency = Advanced} \\ 1.00 & \text{if Proficiency = Intermediate} \\ 0.85 & \text{if Proficiency = Beginner} \end{cases}$$
If the student holds an in-platform verified assessment badge for $r_i$, an additional $+0.10$ bonus is awarded.

$$S_{skills} = \min\left(50, \text{round}\left(\frac{\sum_{i=1}^{N} \text{Weight}(r_i)}{N} \times 50\right) + \text{Bonus}_{extra}\right)$$

#### 3.2 Skill Gap Identification
$$\text{SkillGap} = J_{requiredSkills} \setminus P_{studentSkills}$$
For every skill $g_k \in \text{SkillGap}$, the system generates targeted learning resources and estimates the score improvement potential.

---

### 4. DATABASE ENTITY-RELATIONSHIP (ER) SUMMARY

The database consists of 12 normalized relational tables defined in `supabase_schema.sql`:

1. **`profiles`**: Linked to `auth.users(id)` via UUID foreign key. Stores role (`student`, `employer`, `admin`), email, full name, avatar, and account status (`active`, `suspended`).
2. **`students`**: Extends profile with college name, department, qualification, graduation year, CGPA, links, and resume metadata.
3. **`employers`**: Extends profile with organization name, industry, headquarters, company size, and verification status.
4. **`skills`**: Master taxonomy with canonical skill names, categories, and keyword aliases.
5. **`student_skills`**: Many-to-many junction table recording skill name, proficiency level, and verification flag.
6. **`student_projects`**: Portfolio records with project title, tech stack array, descriptions, and GitHub/live links.
7. **`student_certifications`**: Certifications with issuer, issue date, and verification URLs.
8. **`jobs`**: Job postings with required skills, stipend/salary, openings, deadlines, and status (`Active`, `Closed`, `Under Review`).
9. **`applications`**: Applications with student snapshot, match score %, application status (`Applied`, `Under Review`, `Shortlisted`, `Interview Scheduled`, `Accepted`, `Rejected`), and employer notes.
10. **`saved_jobs`**: Composite key `(student_id, job_id)` for bookmarked jobs.
11. **`assessments` & `assessment_attempts`**: Standardized quizzes, questions JSONB, recorded scores, and awarded badges.
12. **`audit_logs`**: Administrative compliance log tracking moderation actions, timestamp, and executor.

---

### 5. SECURITY & CYBERSECURITY MEASURES

1. **Server-Side Authorization**: Roles are validated through PostgreSQL Row Level Security (RLS) policies using the security-definer function `is_admin()`. Users cannot escalate their own privileges from client-side state.
2. **Input Sanitization & Boundary-Safe Tokenization**: Resume skill extraction employs regex word boundaries and escaped pattern constructors to avoid RegExp injection and false positive substring collisions (e.g. distinguishing `C` vs `CSS` or `Java` vs `JavaScript`).
3. **Privacy**: Candidate contact info is only disclosed when an application is submitted or authorized by the student.

---

### 6. SAMPLE EXAMINER VIVA QUESTIONS & ANSWERS

**Q1: Why did you choose React with Vite instead of standard multi-page HTML/PHP?**  
*Answer:* React's component-based virtual DOM architecture allows real-time state updates without full page reloads. Vite provides instant Hot Module Replacement (HMR) and optimized Rollup bundling, creating a high-performance experience comparable to modern SaaS platforms.

**Q2: How does the system handle students who have no resume file ready?**  
*Answer:* The system provides multiple input channels: students can upload PDF/TXT/DOCX files, paste raw resume text into the NLP parser, or manually select skills from the categorized skill catalogue.

**Q3: What happens if an applicant does not have internet access during a campus drive?**  
*Answer:* The system features a Dual-Mode architecture. If the live Supabase cloud connection is unavailable, it automatically falls back to synchronized LocalStorage persistence with realistic seed data, ensuring zero downtime during college demonstrations or offline evaluations.
