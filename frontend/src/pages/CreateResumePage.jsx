import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Wand2, ArrowRight } from 'lucide-react';

const CreateResumePage = () => {
  const navigate = useNavigate();

  const handleCreateAndShow = () => {
    // In a real app, this would collect form data and generate the resume
    navigate('/resume-display');
  };

  return (
    <div className="min-h-screen bg-gray-950 p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <FileText size={48} className="mx-auto text-purple-400 mb-4" />
          <h1 className="text-4xl font-bold">Create a New Resume</h1>
          <p className="text-gray-400 mt-2">Fill in your details, and our AI will help you craft the perfect resume.</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md" />
            <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md" />
          </div>
          <textarea placeholder="Professional Summary..." rows="4" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md"></textarea>
          <textarea placeholder="Experience..." rows="6" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md"></textarea>
          
          <div className="bg-purple-500/10 border border-purple-500/30 p-4 rounded-lg text-center">
            <Wand2 className="inline-block text-purple-400 mr-2" />
            <span className="text-purple-300 font-semibold">AI will enhance your descriptions based on your learned skills!</span>
          </div>

          <button
            onClick={handleCreateAndShow}
            className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Create & Show Resume
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateResumePage;