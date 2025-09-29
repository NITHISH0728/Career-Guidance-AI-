import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Download, Briefcase, ArrowLeft } from 'lucide-react';

const ResumeDisplay = () => {
  const navigate = useNavigate();
  const { userRole } = useAuth();

  const handleDownload = () => {
    alert('Resume download started! (Simulation)');
  };

  return (
    <div className="min-h-screen bg-gray-800 p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      {/* --- Action Header --- */}
      <div className="w-full max-w-4xl mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-300 hover:text-white font-semibold">
          <ArrowLeft size={18} /> Back
        </button>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-full font-semibold text-white transition-colors"
          >
            <Download size={18} /> Download
          </button>
          <button 
            onClick={() => navigate('/opportunities')}
            className="flex items-center justify-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold text-white transition-opacity hover:opacity-90"
          >
            <Briefcase size={18} /> {userRole === 'student' ? 'Find Internships' : 'Find Jobs'}
          </button>
        </div>
      </div>

      {/* --- Resume Document --- */}
      <div className="w-full max-w-4xl bg-white text-gray-800 rounded-lg shadow-2xl p-12">
        <div className="text-center border-b-2 border-gray-200 pb-4 mb-6">
          <h1 className="text-4xl font-bold text-gray-900">John Doe</h1>
          <p className="text-gray-600">San Francisco, CA | (123) 456-7890 | john.doe@email.com | linkedin.com/in/johndoe</p>
        </div>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-purple-700 border-b border-gray-200 pb-1 mb-2">PROFESSIONAL SUMMARY</h2>
          <p className="text-gray-700">Highly motivated Web Developer with a passion for creating intuitive and dynamic user experiences. Proficient in JavaScript, React, and Node.js, with a strong foundation in modern web technologies and a drive to continuously learn and grow.</p>
        </div>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-purple-700 border-b border-gray-200 pb-1 mb-2">TECHNICAL SKILLS</h2>
          <p className="text-gray-700"><span className="font-semibold">Languages:</span> JavaScript, HTML5, CSS3, Python</p>
          <p className="text-gray-700"><span className="font-semibold">Frameworks:</span> React.js, Node.js, Express.js, TailwindCSS</p>
          <p className="text-gray-700"><span className="font-semibold">Tools:</span> Git, Docker, MongoDB, Figma</p>
        </div>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-purple-700 border-b border-gray-200 pb-1 mb-2">EXPERIENCE</h2>
          <div className="mb-4">
            <h3 className="text-lg font-semibold">Software Engineer Intern | TechCorp Inc.</h3>
            <p className="text-sm text-gray-500 italic">Summer 2025</p>
            <ul className="list-disc list-inside text-gray-700 mt-1">
              <li>Developed and maintained front-end features for a client-facing web application using React.</li>
              <li>Collaborated with a team of 4 to design and implement a new user dashboard.</li>
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-purple-700 border-b border-gray-200 pb-1 mb-2">EDUCATION</h2>
          <div>
            <h3 className="text-lg font-semibold">Bachelor of Science in Computer Science</h3>
            <p className="text-gray-600">University of Technology | Graduated May 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeDisplay;