import React from 'react';
import { useAuth } from '../context/AuthContext';
import JobCard from '../components/dashboard/JobCard';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const sampleOpportunities = {
  student: [
    { title: "Frontend Developer Intern", company: "Vercel", location: "Remote", type: "INTERNSHIP", tags: ['React', 'Next.js'] },
    { title: "Software Engineer Intern", company: "Microsoft", location: "New York, NY", type: "INTERNSHIP", tags: ['C#', '.NET'] }
  ],
  professional: [
    { title: "Senior AI Engineer", company: "OpenAI", location: "San Francisco, CA", type: "FULL-TIME", tags: ['Generative AI'] },
    { title: "Lead Software Engineer", company: "Stripe", location: "Remote", type: "FULL-TIME", tags: ['FinTech', 'Leadership'] }
  ]
};

const OpportunitiesPage = () => {
  const { userRole } = useAuth();
  const navigate = useNavigate();
  const opportunities = sampleOpportunities[userRole] || [];

  return (
    <div className="min-h-screen bg-gray-950 p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold mb-8">
          {userRole === 'student' ? 'Internship Opportunities' : 'Job Opportunities'}
        </h1>
        <div className="space-y-4">
          {opportunities.map(job => <JobCard key={job.title} {...job} />)}
        </div>
      </div>
    </div>
  );
};

export default OpportunitiesPage;