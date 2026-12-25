import { calculateJobMatch } from './matchingAlgorithm';
import { parseResumeFile } from './resumeParser';

function applyToneModifier(text, toneModifier) {
  if (!toneModifier || !text) return text;
  if (toneModifier === 'shorter') {
    const lines = text.split('\n').filter((l) => l.trim());
    return `**Concise Summary:**\n\n${lines.slice(0, 5).join('\n')}`;
  }
  if (toneModifier === 'simpler') {
    return `**Plain-Language Guide:**\n\n${text
      .replace(/compatibility/gi, 'fit')
      .replace(/standardized/gi, 'standard')
      .replace(/taxonomy/gi, 'skills list')}`;
  }
  if (toneModifier === 'professional') {
    return `**Executive Career Brief:**\n\n${text}\n\n*Prepared by Milo AI Placement Intelligence.*`;
  }
  if (toneModifier === 'detailed') {
    return `${text}\n\n**Deep-Dive Execution Checklist:**\n• Track weekly progress directly inside your **Student Profile** and **Skill Assessments**.\n• Prioritize roles above **75% match** for higher shortlist conversion.\n• Re-run compatibility checks after adding each completed project or verified badge.`;
  }
  return text;
}

/**
 * Gemini-style career & placement intelligence engine for Milo AI.
 * Computes grounded insights across 10 core career workflows using live state.
 */
export async function generateCareerAiResponse({
  query,
  files = [],
  attachedFiles = [],
  mode = 'Ask',
  modelName = 'Milo 2.5 Pro',
  effort = 'High',
  autoMode = true,
  assistantMode = 'general',
  gem = 'general',
  toneModifier = null,
  isAuthenticated = false,
  role = 'student',
  currentUser = null,
  studentProfile = {},
  employerProfile = {},
  jobs = [],
  applications = [],
  assessments = [],
  skillsCatalogue = [],
  profileStrength = 0,
  history = [],
}) {
  const raw = (query || '').trim();
  const q = raw.toLowerCase();
  const activeGem = gem !== 'general' ? gem : assistantMode;

  const finalize = (payload) => ({
    ...payload,
    text: applyToneModifier(payload.text, toneModifier),
  });

  // 1. Parse uploaded resume/text files if attached
  let fileInsights = null;
  if (files && files.length > 0) {
    const firstFile = files[0];
    try {
      const parsed = await parseResumeFile(firstFile);
      const detectedNames = (parsed.detectedSkills || []).map((s) => s.name);
      fileInsights = {
        fileName: firstFile.name,
        detectedSkills: detectedNames,
        degree: parsed.contactInfo?.degree || null,
        cgpa: parsed.contactInfo?.cgpa || null,
      };
    } catch {
      fileInsights = { fileName: firstFile.name, detectedSkills: [] };
    }
  } else if (attachedFiles && attachedFiles.length > 0 && !raw) {
    return finalize({
      thinkingSteps: [
        `Indexed attached filename: ${attachedFiles.join(', ')}`,
        'Checked available career audit workflows',
      ],
      text: `Attached **${attachedFiles.join(', ')}**. Ask me to audit skills, score job compatibility, or draft a tailored cover letter from this file!`,
      followUps: ['What are my top job matches?', 'What skills am I missing?'],
    });
  }

  if (fileInsights && (!raw || q.includes('resume') || q.includes('file') || q.includes('scan') || q.includes('check'))) {
    const skillsText =
      fileInsights.detectedSkills.length > 0
        ? fileInsights.detectedSkills.map((s) => `\`${s}\``).join(', ')
        : 'No standard catalogue tags parsed directly from binary; paste plain text or upload `.txt`/`.md` for full extraction.';
    return finalize({
      thinkingSteps: [
        `Decoded document stream for ${fileInsights.fileName}`,
        `Matched against ${skillsCatalogue?.length || 40}+ skill taxonomy entries`,
        `Extracted ${fileInsights.detectedSkills.length} verified skill signals`,
      ],
      text: `**Gemini Resume Scan: ${fileInsights.fileName}**\n\n• **Detected Skills (${fileInsights.detectedSkills.length}):** ${skillsText}${
        fileInsights.degree ? `\n• **Detected Degree:** ${fileInsights.degree}` : ''
      }${fileInsights.cgpa ? `\n• **Detected CGPA:** ${fileInsights.cgpa}` : ''}\n\nNext, let me rank your matched companies or build a tailored cover letter.`,
      actionLabel: isAuthenticated && role === 'student' ? 'Open Profile & Resume' : undefined,
      actionTab: isAuthenticated && role === 'student' ? 'student-profile' : undefined,
      followUps: ['What are my top job matches?', 'Draft a cover letter for my top match'],
    });
  }

  // 2. Unauthenticated guest guidance
  if (!isAuthenticated) {
    if (q.includes('demo') || q.includes('login') || q.includes('account') || q.includes('sign')) {
      return finalize({
        thinkingSteps: ['Verified guest session', 'Prepared quick onboarding guide'],
        text: 'Click **Create Account** to get started as a Student or Employer, or continue seamlessly with **Google** or **Microsoft**!',
        followUps: ['What features are included?', 'How does SkillMatch work?'],
      });
    }
    if (q.includes('feature') || q.includes('include') || q.includes('do here')) {
      return finalize({
        thinkingSteps: ['Summarized platform modules & Gemini AI capabilities'],
        text: 'Milo AI + SkillMatch includes:\n• **Weighted AI Job Matching** with transparent compatibility % scores\n• **Skill Gap Roadmaps & Project Architect** tailored to your profile\n• **Verified Skill Assessments** with Awards & Certificates\n• **Smart Resume Scanner**, Employer ATS, & **Milo Gemini Workspace**.',
        followUps: ['How do I create an account?'],
      });
    }
    return finalize({
      thinkingSteps: ['Detected guest context', 'Generated SkillMatch platform overview'],
      text: 'Welcome to **Milo AI** in **SkillMatch**! I analyze student skills, projects, academics, and preferences against live hiring companies to give instant compatibility scores, interview prep, and career roadmaps.',
      followUps: ['How do I create an account?', 'What features are included?'],
    });
  }

  const modeBadge = autoMode ? 'Milo Auto' : `${modelName} · ${effort}`;
  const modePrefix =
    mode === 'Plan'
      ? `**Structured Career Plan** *(${modeBadge})*\n\n`
      : mode === 'Build'
        ? `**Ready-to-Use Draft** *(${modeBadge})*\n\n`
        : '';

  // 3. Student workflows (10 Gemini capabilities)
  if (role === 'student') {
    const activeJobs = (jobs || []).filter((j) => j.status === 'Active');
    const ranked = activeJobs
      .map((job) => ({ job, match: calculateJobMatch(studentProfile, job) }))
      .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);

    const top = ranked[0];
    const studentName = studentProfile?.fullName || currentUser?.name || 'Student Candidate';

    // Workflow 1: Cover letter / cold email canvas
    if (q === '/coverletter' || q.includes('cover letter') || q.includes('pitch') || q.includes('cold email') || q.includes('apply note') || activeGem === 'resume-editor') {
      const targetJob = top?.job;
      const matched = (top?.match?.matchedSkills || [])
        .slice(0, 4)
        .map((s) => (typeof s === 'string' ? s : s?.name))
        .filter(Boolean);
      const college = studentProfile?.collegeName || 'my engineering college';
      const projectTitle = studentProfile?.projects?.[0]?.title || 'full-stack web application';

      if (q.includes('cover') || q.includes('pitch') || q.includes('email') || q === '/coverletter') {
        return finalize({
          thinkingSteps: [
            `Selected top target role: ${targetJob?.title || 'Software Developer'}`,
            `Aligned ${matched.length} verified skills & "${projectTitle}" project proof`,
            'Formatted recruiter-ready cover note canvas',
          ],
          text: `${modePrefix}Tailored Cover Letter${targetJob ? ` for **${targetJob.title}** at **${targetJob.companyName}** (${top.match.matchPercentage}% match)` : ''}:\n\n\`\`\`text\nSubject: Application for ${targetJob?.title || 'Software Engineer'} — ${studentName}\n\nDear Hiring Team${targetJob ? ` at ${targetJob.companyName}` : ''},\n\nI am ${studentName}, a ${studentProfile?.qualification || 'CSE'} student at ${college} (CGPA: ${studentProfile?.cgpa || '8.5'}), excited to apply for the ${targetJob?.title || 'Software Developer'} position.\n\nWhile building "${projectTitle}", I gained practical experience with ${matched.length ? matched.join(', ') : 'React.js, JavaScript, and SQL'}. I thrive in fast-paced engineering teams and would love to contribute from day one.\n\nBest regards,\n${studentName}\n\`\`\``,
          actionLabel: 'Apply in Job Browser',
          actionTab: 'job-browse',
          followUps: ['Give me interview prep tips', 'Suggest a portfolio project idea'],
        });
      }
    }

    // Workflow 2: Interactive practice quiz helper
    if (q === '/quiz' || q.includes('practice quiz') || q.includes('mcq') || q.includes('test me') || q.includes('sample questions')) {
      const focus = (studentProfile?.skills?.[0]?.name || studentProfile?.skills?.[0] || 'React.js');
      return finalize({
        thinkingSteps: [
          `Picked focus skill from profile: ${typeof focus === 'string' ? focus : focus.name}`,
          'Generated 3 technical interview & assessment MCQs with answers',
        ],
        text: `${modePrefix}**Quick Placement Practice Check (${typeof focus === 'string' ? focus : focus.name} / Web Core):**\n\n1. **Why does React require a unique \`key\` prop on list items?**\n   A) For CSS styling   B) To help reconciliation identify changed/moved items   C) To trigger re-renders manually\n2. **Which HTTP status code indicates a newly created resource?**\n   A) \`200 OK\`   B) \`201 Created\`   C) \`204 No Content\`\n3. **What is the average time complexity of a hash-map lookup?**\n   A) \`O(1)\`   B) \`O(log n)\`   C) \`O(n)\`\n\n\`\`\`text\nAnswer Key: 1 -> B | 2 -> B | 3 -> A\n\`\`\``,
        actionLabel: 'Take Official Skill Assessment',
        actionTab: 'skill-assessments',
        followUps: ['Which assessments should I take?', 'Give me interview prep tips'],
      });
    }

    // Workflow 3: Project Idea & Architecture Builder
    if (q === '/project' || q.includes('project idea') || q.includes('build a project') || q.includes('portfolio project') || activeGem === 'project-architect') {
      const gapSkill = top?.match?.missingSkills?.[0] || 'TypeScript';
      const haveSkill = (studentProfile?.skills?.[0]?.name || studentProfile?.skills?.[0] || 'React.js');
      return finalize({
        thinkingSteps: [
          `Analyzed top missing requirement: ${gapSkill}`,
          `Combined with your existing strength: ${typeof haveSkill === 'string' ? haveSkill : haveSkill.name}`,
          'Designed resume-worthy capstone blueprint',
        ],
        text: `${modePrefix}**Portfolio Project Blueprint to Unlock Higher Match Scores:**\n\n• **Project Idea:** *Real-Time Skill & Interview Tracker* using **${typeof haveSkill === 'string' ? haveSkill : haveSkill.name} + ${gapSkill}**\n• **Why Recruiters Love It:** Directly closes your **${gapSkill}** gap for **${top?.job?.title || 'top roles'}**\n\n\`\`\`text\nCore Architecture:\n1. Frontend: Responsive dashboard + REST state sync\n2. Core Feature: Auth + filtered search + analytics charts\n3. Proof Metrics: Add Lighthouse 95+ & unit tests in README\n\`\`\``,
        actionLabel: 'Add Project to Profile',
        actionTab: 'student-profile',
        followUps: ['What skills am I missing?', 'Draft a cover letter for my top match'],
      });
    }

    // Workflow 4: Top job matches with inline matchCards
    if (q === '/matches' || q.includes('match') || q.includes('job') || q.includes('top') || q.includes('role') || q.includes('company')) {
      const top3 = ranked.slice(0, 3);
      if (top3.length === 0) {
        return finalize({
          thinkingSteps: ['Queried active job inventory', '0 active jobs found'],
          text: 'There are currently no active job postings. Check back soon!',
        });
      }
      const lines = top3
        .map(
          (item, i) =>
            `${i + 1}. **${item.job.title}** at **${item.job.companyName}** (${item.job.location || 'India'} · ${item.job.stipendSalary || 'Competitive'}) — **${item.match.matchPercentage}% match** (${item.match.fitLevel})`
        )
        .join('\n');

      const matchCards = top3.map((item) => ({
        id: item.job.id,
        title: item.job.title,
        companyName: item.job.companyName,
        location: item.job.location || 'India',
        stipendSalary: item.job.stipendSalary || 'Competitive',
        matchPercentage: item.match.matchPercentage,
        fitLevel: item.match.fitLevel,
      }));

      return finalize({
        thinkingSteps: [
          `Parsed ${studentProfile?.skills?.length || 0} skills & ${studentProfile?.cgpa || '8.5'} CGPA`,
          `Evaluated ${activeJobs.length} active company roles with weighted scoring`,
          `Top match: ${top3[0].job.title} at ${top3[0].job.companyName} (${top3[0].match.matchPercentage}%)`,
        ],
        text: `${modePrefix}Based on your **${studentProfile?.skills?.length || 0} skills** and **${studentProfile?.cgpa || '8.5'} CGPA**, here are your highest-compatibility job matches:\n\n${lines}`,
        matchCards,
        actionLabel: 'Explore All Jobs',
        actionTab: 'job-browse',
        followUps: ['What skills am I missing?', 'Draft a cover letter for my top match'],
      });
    }

    // Workflow 5: Skill gaps & 2-week learning roadmap
    if (q === '/gaps' || q.includes('gap') || q.includes('missing') || q.includes('learn') || q.includes('roadmap') || q.includes('study')) {
      if (!top) {
        return finalize({
          thinkingSteps: ['Checked active listings'],
          text: 'Add skills in your Student Profile to unlock personalized skill gap analysis.',
        });
      }
      const missing = top.match.missingSkills || [];
      if (missing.length === 0) {
        return finalize({
          thinkingSteps: [
            `Compared profile against ${top.job.title} requirements`,
            'Detected 100% technical skill coverage (0 gaps)',
          ],
          text: `${modePrefix}Awesome news! You have **0 skill gaps** for **${top.job.title}** at **${top.job.companyName}** (**${top.match.matchPercentage}%** match).\n\nFocus next on mock interviews and earning verified assessment badges to rank at the top of recruiter shortlists.`,
          actionLabel: 'View Job Details',
          actionTab: 'job-browse',
          followUps: ['Give me interview prep tips', 'Test me with a quick practice quiz'],
        });
      }
      const primaryGap = missing[0];
      return finalize({
        thinkingSteps: [
          `Benchmarked against #1 role: ${top.job.title} (${top.match.matchPercentage}%)`,
          `Isolated ${missing.length} missing requirement(s): ${missing.join(', ')}`,
          `Generated 14-day fast-track learning sprint for ${primaryGap}`,
        ],
        text: `${modePrefix}For your #1 match (**${top.job.title}** at ${top.job.companyName}, **${top.match.matchPercentage}%**), bridging these skills will lift your compatibility score:\n\n• **Priority Gaps:** ${missing.map((m) => `\`${m}\``).join(', ')}\n\n**2-Week Upskilling Sprint:**\n1. **Days 1–5:** Master core syntax & patterns of **${primaryGap}**.\n2. **Days 6–10:** Ship a clean mini-project using **${primaryGap}** on GitHub.\n3. **Days 11–14:** Add **${primaryGap}** to your profile and take an assessment badge.`,
        actionLabel: 'Update My Skills',
        actionTab: 'student-profile',
        followUps: ['Suggest a portfolio project idea', 'Which assessments should I take?'],
      });
    }

    // Workflow 6: Mock interview coach
    if (q === '/interview' || q.includes('interview') || q.includes('prep') || q.includes('viva') || q.includes('question') || activeGem === 'interview-coach') {
      const focusSkills = (top?.match?.matchedSkills || studentProfile?.skills || ['React.js', 'JavaScript', 'SQL'])
        .slice(0, 3)
        .map((s) => (typeof s === 'string' ? s : s?.name || ''))
        .filter(Boolean);
      return finalize({
        thinkingSteps: [
          `Matched interview topics to ${top?.job?.title || 'engineering roles'}`,
          `Selected high-signal stack: ${focusSkills.join(', ')}`,
        ],
        text: `${modePrefix}**Interview Coach Kit${top ? ` — ${top.job.title} (${top.job.companyName})` : ''}:**\n\n1. **Technical Deep-Dive:**\n   • Walk through how you architected **${focusSkills[0] || 'JavaScript'}** in a project and why.\n   • How do you prevent race conditions, stale state, or slow queries?\n2. **Debugging Scenario:**\n   • A core flow using **${focusSkills[1] || 'REST APIs'}** slows down under load — what metrics do you inspect first?\n3. **STAR Behavioral Prompt:**\n   • Share a bug or tight sprint deadline where your ownership changed the outcome.`,
        actionLabel: 'Explore Matched Jobs',
        actionTab: 'job-browse',
        followUps: ['Test me with a quick practice quiz', 'Draft a cover letter for my top match'],
      });
    }

    // Workflow 7: Resume & profile strength audit
    if (q === '/resume' || q.includes('resume') || q.includes('cv') || q.includes('profile') || q.includes('boost') || q.includes('strength')) {
      const skillCount = studentProfile?.skills?.length || 0;
      const projectCount = studentProfile?.projects?.length || 0;
      const badgeCount = studentProfile?.earnedBadges?.length || 0;
      return finalize({
        thinkingSteps: [
          `Audited profile readiness: ${profileStrength}%`,
          `Counted ${skillCount} skills, ${projectCount} projects, ${badgeCount} badges`,
        ],
        text: `${modePrefix}**Profile & Resume Audit:**\n\n• **Profile Strength:** **${profileStrength}%**\n• **Skills Indexed:** ${skillCount} | **Projects:** ${projectCount} | **Verified Badges:** ${badgeCount}\n\n**High-Impact Upgrades:**\n${skillCount < 5 ? '• Add at least 5 core technical skills.\n' : ''}${projectCount < 2 ? '• Add a second project with live/GitHub links.\n' : ''}${badgeCount < 1 ? '• Complete a Skill Assessment (70%+) to earn a verified badge.\n' : ''}• Quantify project results (e.g., *"Improved page speed by 38%"*).`,
        actionLabel: 'Edit Student Profile',
        actionTab: 'student-profile',
        followUps: ['Which assessments should I take?', 'What are my top job matches?'],
      });
    }

    // Workflow 8: Compensation & location explorer
    if (q.includes('salary') || q.includes('ctc') || q.includes('stipend') || q.includes('package') || q.includes('pay')) {
      const topWithPay = ranked.filter((r) => r.job.stipendSalary || r.job.salary || r.job.stipend).slice(0, 3);
      if (topWithPay.length === 0) {
        return finalize({
          thinkingSteps: ['Scanned active listings for stipend/CTC metadata'],
          text: 'Compensation details vary by role and location. Browse active listings to filter by stipend or full-time CTC.',
          actionLabel: 'Browse Jobs',
          actionTab: 'job-browse',
        });
      }
      const payLines = topWithPay
        .map((r) => `• **${r.job.title}** (${r.job.companyName}): **${r.job.stipendSalary || r.job.salary || r.job.stipend}** — ${r.match.matchPercentage}% match`)
        .join('\n');
      return finalize({
        thinkingSteps: [
          `Extracted compensation across top ${topWithPay.length} ranked matches`,
        ],
        text: `${modePrefix}**Compensation Snapshot for Your Top Matches:**\n\n${payLines}`,
        actionLabel: 'Compare in Job Browser',
        actionTab: 'job-browse',
        followUps: ['Give me interview prep tips'],
      });
    }

    if (q.includes('remote') || q.includes('bangalore') || q.includes('bengaluru') || q.includes('hyderabad') || q.includes('pune') || q.includes('mumbai') || q.includes('delhi') || q.includes('location')) {
      const matchingLoc = activeJobs.filter(
        (j) =>
          (j.location || '').toLowerCase().includes(q.replace(/[^a-z ]/g, '').trim()) ||
          (q.includes('remote') && (j.workplaceType || j.workMode || j.location || '').toLowerCase().includes('remote'))
      );
      if (matchingLoc.length > 0) {
        const list = matchingLoc
          .slice(0, 4)
          .map((j) => `• **${j.title}** at ${j.companyName} (${j.location || 'Remote'} · ${j.workplaceType || 'Flexible'})`)
          .join('\n');
        return finalize({
          thinkingSteps: [`Filtered ${activeJobs.length} active roles by location/workplace preference`],
          text: `${modePrefix}Found **${matchingLoc.length}** matching opening(s):\n\n${list}`,
          actionLabel: 'Filter in Job Browser',
          actionTab: 'job-browse',
        });
      }
    }

    // Workflow 9: Assessments & Badges
    if (q === '/assessments' || q.includes('assessment') || q.includes('quiz') || q.includes('course') || q.includes('badge') || q.includes('award')) {
      const earned = studentProfile?.earnedBadges || [];
      const pending = (assessments || []).filter((a) => !earned.includes(a.badgeAwarded));
      if (pending.length === 0) {
        return finalize({
          thinkingSteps: [`Verified all ${earned.length} earned certification badges`],
          text: `${modePrefix}You've earned all **${earned.length}** verified badges! You can view or print your Awards anytime in Skill Assessments.`,
          actionLabel: 'View My Awards',
          actionTab: 'skill-assessments',
          followUps: ['What are my top job matches?'],
        });
      }
      return finalize({
        thinkingSteps: [
          `Found ${earned.length} earned badge(s) and ${pending.length} remaining assessment(s)`,
        ],
        text: `${modePrefix}You have **${earned.length}** verified badge(s). Recommended assessments:\n\n• ${pending.slice(0, 3).map((a) => `**${a.title}** (${a.badgeAwarded})`).join('\n• ')}\n\nScore **70%+** to unlock your official Award & boost job compatibility.`,
        actionLabel: 'Go to Skill Assessments',
        actionTab: 'skill-assessments',
        followUps: ['What skills am I missing?', 'Test me with a quick practice quiz'],
      });
    }

    // Applications check
    if (q === '/applications' || q.includes('application') || q.includes('status') || q.includes('applied')) {
      const myApps = (applications || []).filter((a) => a.studentId === studentProfile?.id);
      if (myApps.length === 0) {
        return finalize({
          thinkingSteps: ['Checked application tracker: 0 submitted applications'],
          text: 'You haven’t submitted any job applications yet. Browse your high-match jobs to apply in 1 click!',
          actionLabel: 'Browse Matched Jobs',
          actionTab: 'job-browse',
          followUps: ['What are my top job matches?'],
        });
      }
      const summary = myApps
        .slice(0, 4)
        .map((a) => `• **${a.jobTitle}** (${a.companyName}): **${a.status}** (${a.matchPercentage}% fit)`)
        .join('\n');
      return finalize({
        thinkingSteps: [`Loaded ${myApps.length} tracked student applications`],
        text: `${modePrefix}You have **${myApps.length}** active application(s):\n\n${summary}`,
        actionLabel: 'View Applications',
        actionTab: 'student-applications',
        followUps: ['Give me interview prep tips'],
      });
    }

    // General CS/study helper
    if (q.includes('react') || q.includes('javascript') || q.includes('python') || q.includes('sql') || q.includes('dsa') || q.includes('code') || q.includes('explain')) {
      return finalize({
        thinkingSteps: [
          `Detected technical topic query: "${raw.slice(0, 45)}"`,
          'Synthesized placement-focused explanation & proof steps',
        ],
        text: `${modePrefix}Placement-Ready Study Guide for **${raw}**:\n\n1. **Core Fundamentals:** Master real-world tradeoffs (state/hooks in React, closures/async in JS, joins/indexing in SQL, Big-O in DSA).\n2. **Project Proof:** Tie this concept directly to your capstone project during interviews.\n3. **Verify It:** Pass a SkillMatch assessment quiz to earn an official recruiter-visible badge.`,
        followUps: ['Test me with a quick practice quiz', 'Give me interview prep tips', 'What are my top job matches?'],
      });
    }

    const lastAiContext = history?.length > 1 ? ' Continue asking follow-ups anytime!' : '';
    return finalize({
      thinkingSteps: [
        `Loaded live profile (${profileStrength}% complete, ${ranked.length} active roles)`,
        `Active Gem: ${activeGem}`,
      ],
      text: `${modePrefix}Hello **${studentName.split(' ')[0]}**! Your profile strength is **${profileStrength}%**, with **${ranked.filter((r) => r.match.matchPercentage >= 70).length}** strong matches ready.${lastAiContext}\n\nTry any of Milo’s 10 Gemini tools:\n• **Top Job Matches** & compatibility cards\n• **Skill Gap Roadmap** & **Portfolio Project Blueprint**\n• **Cover Letter Canvas**, **Mock Interview Coach**, or **Practice Quiz**`,
      followUps: ['What are my top job matches?', 'Draft a cover letter for my top match', 'Test me with a quick practice quiz'],
    });
  }

  // 4. Employer Copilot (Workflow 10A)
  if (role === 'employer') {
    const activeJobs = (jobs || []).filter((j) => j.status === 'Active');
    if (q.includes('draft') || q.includes('description') || q.includes('post') || q.includes('write jd')) {
      const comp = employerProfile?.companyName || 'Our Engineering Team';
      return finalize({
        thinkingSteps: [`Generated structured campus JD template for ${comp}`],
        text: `${modePrefix}Campus-Ready Job Description for **${comp}**:\n\n\`\`\`text\nRole: Software Developer Intern\nCompany: ${comp}\nRequired Skills: React.js, JavaScript, Tailwind CSS, Git & GitHub\nEligibility: 7.0+ CGPA (2025/2026 CSE/IT Batch)\nHighlights: Real production commits + mentorship + PPO path\n\`\`\``,
        actionLabel: 'Manage Job Listings',
        actionTab: 'employer-jobs',
        followUps: ['How many applicants do we have?', 'Tips to attract top students'],
      });
    }
    if (q.includes('tip') || q.includes('attract') || q.includes('hire')) {
      return finalize({
        thinkingSteps: ['Analyzed recruiter conversion best practices'],
        text: `${modePrefix}**Recruiter Optimization Playbook:**\n1. Separate **must-have** vs **preferred** skills so compatibility % stays sharp.\n2. Highlight stipend/CTC band and PPO conversion potential.\n3. Fast-track candidates with **Verified Assessment Badges** in Applicants.`,
        actionLabel: 'Review Applicants',
        actionTab: 'employer-applicants',
        followUps: ['Show my active job listings', 'How many applicants do we have?'],
      });
    }
    if (q.includes('applicant') || q.includes('candidate')) {
      const shortlisted = (applications || []).filter((a) => a.status === 'Shortlisted' || a.status === 'Interview Scheduled').length;
      return finalize({
        thinkingSteps: [`Aggregated ${applications?.length || 0} candidate applications`],
        text: `${modePrefix}There are **${applications?.length || 0}** candidate applications across postings, with **${shortlisted}** shortlisted or interviewing.`,
        actionLabel: 'Review Applicants',
        actionTab: 'employer-applicants',
        followUps: ['Show my active job listings', 'Tips to attract top students'],
      });
    }
    if (q.includes('listing') || q.includes('job') || q.includes('active')) {
      return finalize({
        thinkingSteps: [`Checked ${activeJobs.length} active company job postings`],
        text: `${modePrefix}You currently have **${activeJobs.length}** active job listings live for student matching.`,
        actionLabel: 'Manage Job Listings',
        actionTab: 'employer-jobs',
        followUps: ['How many applicants do we have?'],
      });
    }
    return finalize({
      thinkingSteps: [`Loaded employer ATS workspace (${activeJobs.length} active jobs)`],
      text: `${modePrefix}Hello **${(currentUser?.name || 'Recruiter').split(' ')[0]}**! You have **${activeJobs.length}** active jobs and **${applications?.length || 0}** applications. Ask about **active listings**, **applicants**, **hiring tips**, or ask me to **draft a JD**!`,
      actionLabel: 'Open Employer Dashboard',
      actionTab: 'employer-dashboard',
      followUps: ['Show my active job listings', 'Draft a job description'],
    });
  }

  // 5. Admin Copilot (Workflow 10B)
  const underReview = (jobs || []).filter((j) => j.status === 'Under Review').length;
  if (q.includes('moderation') || q.includes('review') || q.includes('pending')) {
    return finalize({
      thinkingSteps: [`Scanned ${jobs?.length || 0} job postings for moderation flags`],
      text: `${modePrefix}There are currently **${underReview}** job posting(s) marked **Under Review** and **${(jobs || []).filter((j) => j.status === 'Active').length}** active verified listings.`,
      actionLabel: 'Open Job Moderation',
      actionTab: 'admin-moderation',
      followUps: ['Give me a platform summary', 'How many skills in catalogue?'],
    });
  }
  if (q.includes('skill') || q.includes('catalogue')) {
    return finalize({
      thinkingSteps: [`Counted ${skillsCatalogue?.length || 0} master taxonomy records`],
      text: `${modePrefix}The global Skill Catalogue currently indexes **${skillsCatalogue?.length || 0}** standardized technical and domain skills.`,
      actionLabel: 'Manage Skill Catalogue',
      actionTab: 'admin-skills',
      followUps: ['Any jobs needing moderation?'],
    });
  }
  return finalize({
    thinkingSteps: ['Aggregated live Placement Cell platform telemetry'],
    text: `${modePrefix}**Placement Cell Summary:** **${jobs?.length || 0}** total jobs, **${applications?.length || 0}** applications, and **${skillsCatalogue?.length || 0}** indexed skills.`,
    actionLabel: 'Open Admin Dashboard',
    actionTab: 'admin-dashboard',
    followUps: ['Any jobs needing moderation?', 'How many skills in catalogue?'],
  });
}
