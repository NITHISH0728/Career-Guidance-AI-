import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UploadCloud, FileCheck, Briefcase, ArrowLeft } from 'lucide-react';

const UploadResume = () => {
  const navigate = useNavigate();
  const { userRole } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUploadAndFind = () => {
    if (!selectedFile) {
      alert("Please select a resume file first.");
      return;
    }
    // In a real app, you would upload the file to a server here.
    alert(`Uploading "${selectedFile.name}"... (Simulation)`);
    navigate('/opportunities');
  };

  return (
    <div className="min-h-screen bg-gray-950 p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-300 hover:text-white font-semibold mb-8">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="text-center mb-10">
          <UploadCloud size={48} className="mx-auto text-purple-400 mb-4" />
          <h1 className="text-4xl font-bold">Upload Your Existing Resume</h1>
          <p className="text-gray-400 mt-2">Let our AI analyze your resume to find the best opportunities for you.</p>
        </div>

        <div className="bg-gray-900 border-2 border-dashed border-gray-700 rounded-2xl p-8 text-center">
          <input 
            type="file" 
            id="resumeUpload" 
            className="hidden" 
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx" 
          />
          <label 
            htmlFor="resumeUpload" 
            className="cursor-pointer w-full flex flex-col items-center justify-center"
          >
            {selectedFile ? (
              <div className="text-green-400 flex flex-col items-center">
                <FileCheck size={40} className="mb-2"/>
                <p className="font-semibold text-lg">{selectedFile.name}</p>
                <p className="text-sm text-gray-500">Ready to upload!</p>
              </div>
            ) : (
              <div className="text-gray-500">
                <UploadCloud size={40} className="mb-2 mx-auto"/>
                <p className="font-semibold text-lg text-gray-400">Click to browse or drag & drop</p>
                <p className="text-sm">PDF, DOC, DOCX (Max. 5MB)</p>
              </div>
            )}
          </label>
        </div>
        
        <button
          onClick={handleUploadAndFind}
          disabled={!selectedFile}
          className="w-full mt-8 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          <Briefcase size={20} />
          Upload & Find {userRole === 'student' ? 'Internships' : 'Jobs'}
        </button>
      </div>
    </div>
  );
};

export default UploadResume;