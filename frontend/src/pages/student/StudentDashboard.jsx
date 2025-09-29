import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, CheckCircle, Briefcase, PlusCircle, Check, Upload, ChevronDown, FileText, ExternalLink, PartyPopper } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DashboardSection from '../../components/dashboard/DashboardSection';
import StatCard from '../../components/dashboard/StatCard';

const slugify = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const StudentDashboard = () => {
  const { 
    domain, roadmap, selectedCourses, completedSteps, 
    uploadedCertificates, toggleStepCompletion, uploadCertificate,
    hasShownCompletion, markCompletionAsShown 
  } = useAuth();
  
  const [openSteps, setOpenSteps] = useState({});
  const navigate = useNavigate();
  const [showTempCongrats, setShowTempCongrats] = useState(false);

  const progress = useMemo(() => {
    if (!roadmap || roadmap.length === 0) return 0;
    return Math.round((completedSteps.size / roadmap.length) * 100);
  }, [completedSteps, roadmap]);

  useEffect(() => {
    if (progress === 100 && !hasShownCompletion) {
      setShowTempCongrats(true);
      markCompletionAsShown();
      const timer = setTimeout(() => setShowTempCongrats(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [progress, hasShownCompletion, markCompletionAsShown]);

  const toggleDropdown = (step) => setOpenSteps(prev => ({ ...prev, [step]: !prev[step] }));
  const handleFileUpload = (step) => { alert(`Certificate for "${step}" uploaded! (Simulation)`); uploadCertificate(step); };

  if (!roadmap) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">You haven't selected a roadmap yet.</p>
        <button onClick={() => navigate('/interest-selection')} className="px-6 py-2 bg-purple-600 rounded-md font-semibold hover:bg-purple-700">Select an Interest to Begin</button>
      </div>
    );
  }

  return (
    <>
      {showTempCongrats && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gray-900 border-2 border-green-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg flex items-center gap-4 z-50 animate-fade-in-down">
          <div className="bg-green-500/20 p-3 rounded-full"><PartyPopper size={28} className="text-green-400" /></div>
          <div><h3 className="text-lg">Congratulations!</h3><p className="text-sm font-normal text-gray-300">You've completed your roadmap!</p></div>
        </div>
      )}
      
      <header className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div><h1 className="text-4xl font-bold text-white">Student Dashboard</h1><p className="text-gray-400 mt-1">Your journey to a great career starts here.</p></div>
          <div className="flex items-center gap-2"><button onClick={() => navigate('/resume-builder')} disabled={progress < 100} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"><FileText size={16} /> Create Resume, Find Internship</button><button onClick={() => navigate('/upload-resume')} disabled={progress < 100} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-purple-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700"><Briefcase size={16} /> Having Resume, Find Internship</button></div>
        </div>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"><StatCard icon={<Book size={24} />} title="Roadmap Steps" value={`${completedSteps.size} / ${roadmap.length}`} color="bg-blue-500/20 text-blue-400" /><StatCard icon={<CheckCircle size={24} />} title="Progress" value={`${progress}%`} color="bg-green-500/20 text-green-400" /><StatCard icon={<Briefcase size={24} />} title="Internships" value="Find Now" color="bg-purple-500/20 text-purple-400" /></div>

      <DashboardSection title={`Your Learning Roadmap: ${domain}`}>
        <div className="w-full bg-gray-700 rounded-full h-4 mb-8 border-2 border-gray-600"><div className="bg-gradient-to-r from-green-400 to-blue-500 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}></div></div>
        <div className="space-y-4">{roadmap.map(step => {
            const isCompleted = completedSteps.has(step);
            const certificateUploaded = uploadedCertificates.has(step);
            const selectedCourse = selectedCourses[step];
            const isDropdownOpen = openSteps[step];
            return (
              <div key={step} className={`p-4 rounded-lg border-2 transition-colors ${isCompleted ? 'bg-green-500/10 border-green-500/30' : 'bg-gray-800 border-gray-700'}`}>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <div className="flex items-center gap-3"><button onClick={() => toggleDropdown(step)} disabled={!selectedCourse} className="flex-shrink-0"><ChevronDown size={24} className={`text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''} ${!selectedCourse ? 'opacity-30' : ''}`} /></button><h3 className={`font-bold text-lg ${isCompleted ? 'line-through text-gray-500' : 'text-white'}`}>{step}</h3></div>
                  {/* --- CORRECTED AND UPDATED BUTTONS SECTION --- */}
                  <div className="flex items-center gap-2 mt-3 sm:mt-0 self-end sm:self-center flex-shrink-0">
                    {selectedCourse && (
                      <a href={selectedCourse.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-700 rounded-md">
                        <ExternalLink size={14} /> View Course
                      </a>
                    )}
                    <button onClick={() => handleFileUpload(step)} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-gray-700 hover:bg-gray-600 rounded-md"><Upload size={14} /> Upload Certificate</button>
                    <button onClick={() => toggleStepCompletion(step)} disabled={!certificateUploaded} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed enabled:hover:bg-gray-600 bg-gray-700"><div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${isCompleted ? 'bg-green-500 border-green-400' : 'border-gray-500'}`}>{isCompleted && <Check size={12} className="text-white"/>}</div>{isCompleted ? 'Completed!' : 'Mark as Complete'}</button>
                  </div>
                </div>
                {isDropdownOpen && selectedCourse && (<div className="mt-4 pt-4 pl-6 border-l-2 border-t-2 border-gray-700 rounded-tl-lg ml-6"><p className="text-sm text-gray-400">Selected Course Details:</p><p className="font-semibold text-white">{selectedCourse.title} - <span className="text-gray-500">{selectedCourse.provider}</span></p></div>)}
                {!selectedCourse && (<button onClick={() => navigate(`/courses/${slugify(step)}`)} className="mt-3 pl-10 flex items-center gap-2 text-blue-400 hover:underline text-sm font-medium"><PlusCircle size={16} /> Choose a course for this step</button>)}
              </div>
            );
        })}</div>
      </DashboardSection>
    </>
  );
};
export default StudentDashboard;