import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Book, CheckCircle, Briefcase, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DashboardSection from '../../components/dashboard/DashboardSection';
import StatCard from '../../components/dashboard/StatCard';
import CompletionModal from '../../components/dashboard/CompletionModal';

// A simple utility to make strings URL-friendly
const slugify = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const ProfessionalDashboard = () => {
  const { domain, roadmap, selectedCourses, completedSteps, toggleStepCompletion } = useAuth();

  const progress = useMemo(() => {
    if (!roadmap || roadmap.length === 0) return 0;
    return Math.round((completedSteps.size / roadmap.length) * 100);
  }, [completedSteps, roadmap]);

  if (!roadmap) {
    return <div className="text-center"><p className="text-gray-400">Your roadmap is loading or not selected.</p><Link to="/interest-selection" className="text-purple-400">Select an interest to begin.</Link></div>;
  }

  return (
    <>
      {progress === 100 && <CompletionModal onClose={() => {}} />}
      
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-white">Professional Dashboard</h1>
        <p className="text-gray-400 mt-1">Your journey to a great career starts here.</p>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard icon={<Book size={24} />} title="Roadmap Steps" value={`${completedSteps.size} / ${roadmap.length}`} color="bg-blue-500/20 text-blue-400" />
        <StatCard icon={<CheckCircle size={24} />} title="Progress" value={`${progress}%`} color="bg-green-500/20 text-green-400" />
        <StatCard icon={<Briefcase size={24} />} title="Internships" value="Find Now" color="bg-purple-500/20 text-purple-400" />
      </div>

      <DashboardSection title={`Your Learning Roadmap: ${domain}`}>
        <div className="w-full bg-gray-700 rounded-full h-2.5 mb-6"><div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div></div>
        <div className="space-y-4">
          {roadmap.map(step => {
            const isCompleted = completedSteps.has(step);
            const selectedCourse = selectedCourses[step];
            return (
              <div key={step} className={`p-4 rounded-lg border ${isCompleted ? 'bg-green-500/10 border-green-500/30' : 'bg-gray-800 border-gray-700'}`}>
                <div className="flex justify-between items-center">
                  <h3 className={`font-bold text-lg ${isCompleted ? 'line-through text-gray-500' : 'text-white'}`}>{step}</h3>
                  <button onClick={() => toggleStepCompletion(step)} className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 hover:bg-gray-600'}`}>
                    <CheckCircle size={14} /> {isCompleted ? 'Completed' : 'Mark as Complete'}
                  </button>
                </div>
                {selectedCourse ? (
                  <div className="mt-3 pl-6 border-l-2 border-purple-500">
                    <p className="text-sm text-gray-400">Selected Course:</p>
                    <a href={selectedCourse.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-purple-400 hover:underline">{selectedCourse.title} - <span className="text-gray-500">{selectedCourse.provider}</span></a>
                  </div>
                ) : (
                  <Link to={`/courses/${slugify(step)}`} className="mt-3 pl-6 flex items-center gap-2 text-blue-400 hover:underline text-sm">
                    <PlusCircle size={16} /> Choose a course for this step
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </DashboardSection>
    </>
  );
};
export default ProfessionalDashboard;