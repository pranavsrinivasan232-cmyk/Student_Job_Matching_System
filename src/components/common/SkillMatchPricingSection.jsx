import React from 'react';
import { Pricing } from '@/components/ui/pricing';
import { useApp } from '../../context/AppContext';

const SKILLMATCH_PLANS = [
  {
    name: 'STUDENT STARTER',
    price: '0',
    yearlyPrice: '0',
    period: 'per month',
    features: [
      'AI Skill & Job Compatibility Matching',
      'Smart Resume Skill Extraction',
      'Unlimited Job Applications',
      'Verified Skill Assessments & Awards',
      'Personal Skill Gap Roadmap',
    ],
    description: '100% free forever for diploma & engineering students',
    buttonText: 'Active Student Plan',
    href: '#student',
    isPopular: false,
  },
  {
    name: 'RECRUITER PRO',
    price: '2499',
    yearlyPrice: '1999',
    period: 'per month',
    features: [
      'Unlimited Campus Job Postings',
      'AI-Ranked Candidate Shortlisting',
      'Verified Assessment Badge Filtering',
      'Applicant Pipeline & Feedback ATS',
      'Priority Placement Cell Visibility',
      'Detailed Skill Match Breakdown',
    ],
    description: 'Ideal for growing startups & hiring teams across campuses',
    buttonText: 'Upgrade to Pro',
    href: '#pro',
    isPopular: true,
  },
  {
    name: 'CAMPUS ENTERPRISE',
    price: '7999',
    yearlyPrice: '6399',
    period: 'per month',
    features: [
      'Everything in Recruiter Pro',
      'Dedicated Training & Placement Portal',
      'Multi-Department Student Analytics',
      'Role-Based Admin Audit & Moderation',
      'Custom Skill Catalogue Management',
      'Dedicated Placement Support SLA',
    ],
    description: 'Built for universities, polytechnics & enterprise recruiters',
    buttonText: 'Contact Placement Cell',
    href: '#enterprise',
    isPopular: false,
  },
];

export default function SkillMatchPricingSection() {
  const { addToast } = useApp();

  const handleSelectPlan = (plan, isAnnual) => {
    const billingCycle = isAnnual ? 'Annual (20% Off)' : 'Monthly';
    addToast(`Selected "${plan.name}" (${billingCycle}) — demo plan preview activated!`, 'success');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card animate-fade-in">
      <Pricing
        plans={SKILLMATCH_PLANS}
        title="SkillMatch Campus & Recruiter Plans"
        description={'Free forever for students. Transparent plans for recruiters and institutions.\nToggle Annual billing to preview 20% institutional savings.'}
        currencySymbol="₹"
        onSelectPlan={handleSelectPlan}
      />
    </div>
  );
}
