import React, { useState } from 'react';
import { GraduationCap, Briefcase, BookOpen, Search, Target } from 'lucide-react';

const WorkflowStep = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 bg-gray-800 p-3 rounded-full text-purple-400">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-white">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  </div>
);

const studentSteps = [
  { icon: <Target size={20}/>, title: 'Choose Interests', description: 'Tell us what you love, and our AI will suggest relevant, student-friendly skills.' },
  { icon: <BookOpen size={20}/>, title: 'Get a Roadmap', description: 'Receive a step-by-step learning path from basic concepts to advanced topics.' },
  { icon: <Search size={20}/>, title: 'Find Internships', description: 'Discover beginner-friendly internships that match your newly acquired skills.' },
];

const professionalSteps = [
  { icon: <Target size={20}/>, title: 'Define Your Goal', description: 'Input your current role and career objectives for targeted recommendations.' },
  { icon: <BookOpen size={20}/>, title: 'Upskill Strategically', description: 'Get an advanced, industry-focused roadmap for career growth or a career switch.' },
  { icon: <Search size={20}/>, title: 'Discover Opportunities', description: 'Find senior-level jobs that match your enhanced skill set.' },
];

const WorkflowSection = () => {
  const [activeTab, setActiveTab] = useState('student');

  return (
    <section className="bg-gray-950 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">A Personalized Journey for Everyone</h2>
          <p className="text-gray-400 mt-2">Whether you're starting out or leveling up, we have a path for you.</p>
        </div>

        <div className="flex justify-center mb-8 bg-gray-900 p-2 rounded-xl border border-gray-800">
          <button onClick={() => setActiveTab('student')} className={`px-6 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'student' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}>
            <GraduationCap className="inline mr-2" size={16}/> Students
          </button>
          <button onClick={() => setActiveTab('professional')} className={`px-6 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'professional' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}>
            <Briefcase className="inline mr-2" size={16}/> Professionals
          </button>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl">
          <div className="space-y-8">
            {(activeTab === 'student' ? studentSteps : professionalSteps).map((step, index) => (
              <WorkflowStep key={index} {...step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;