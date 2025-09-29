import React from 'react';
import { Link } from 'react-router-dom';
import { FilePlus, FileUp } from 'lucide-react';

const ResumeBuilder = () => {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 text-white">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Resume Studio</h1>
        <p className="text-lg text-gray-400">
          Create a new resume with AI assistance or update an existing one with your new skills.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <Link 
          to="/create-resume"
          className="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 text-center flex flex-col items-center
                     hover:border-purple-500 hover:bg-gray-800/50 transition-all duration-300 w-full max-w-sm"
        >
          <FilePlus className="h-12 w-12 text-purple-400 mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">Create New Resume</h2>
          <p className="text-gray-400">Build a professional resume from scratch with help from our AI.</p>
        </Link>
        <Link 
          to="/upload-resume"
          className="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 text-center flex flex-col items-center
                     hover:border-green-500 hover:bg-gray-800/50 transition-all duration-300 w-full max-w-sm"
        >
          <FileUp className="h-12 w-12 text-green-400 mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">Update Existing Resume</h2>
          <p className="text-gray-400">Upload your current resume and let our AI add your newly learned skills.</p>
        </Link>
      </div>
    </div>
  );
};

export default ResumeBuilder;