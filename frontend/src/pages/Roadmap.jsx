import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Check, RefreshCw, Image } from 'lucide-react';

const roadmaps = {
  "Web Development": ["HTML & CSS", "JavaScript Fundamentals", "React.js", "Node.js & Express", "Databases (SQL & NoSQL)", "Final Project"],
  "AI and Machine Learning": ["Python Programming", "Statistics & Probability", "Data Manipulation", "Machine Learning Algorithms", "Deep Learning", "Final Project"],
  "Data Science": ["Python & R Basics", "Data Wrangling", "Exploratory Data Analysis", "Machine Learning", "Data Visualization", "Final Project"],
  "Default": ["Module 1: Fundamentals", "Module 2: Core Concepts", "Module 3: Advanced Topics", "Module 4: Specialization", "Module 5: Project Building"]
};

const Roadmap = () => {
  const { domain, proceedWithRoadmap } = useAuth();
  const navigate = useNavigate();

  if (!domain) { navigate('/interest-selection'); return null; }
  const generatedRoadmap = roadmaps[domain] || roadmaps["Default"];

  const handleProceed = () => { proceedWithRoadmap(generatedRoadmap); navigate('/dashboard'); };
  const handleRecreate = () => navigate('/interest-selection');

  return (
    <div className="min-h-screen bg-gray-950 p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">Your Personalized Roadmap</h1>
          <p className="text-xl text-purple-400 font-semibold">{domain}</p>
        </div>

        {/* ADDED: Placeholder for Roadmap Image */}
        <div className="bg-gray-900 border-2 border-dashed border-gray-700 rounded-2xl w-full h-64 mb-12 flex flex-col items-center justify-center">
          <Image size={48} className="text-gray-600 mb-4" />
          <p className="text-gray-600">Roadmap visualization will appear here</p>
        </div>
        
        <div className="space-y-6">
          {generatedRoadmap.map((step, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="bg-purple-600 h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">{index + 1}</div>
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-lg w-full"><h3 className="font-semibold text-lg">{step}</h3></div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={handleRecreate} className="flex items-center justify-center gap-2 px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-full font-semibold"><RefreshCw size={18} />Recreate Roadmap</button>
          <button onClick={handleProceed} className="flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold"><Check size={18} />Proceed with this Roadmap</button>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;