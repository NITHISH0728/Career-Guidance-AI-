import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PartyPopper, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const CompletionModal = ({ onClose }) => {
  const navigate = useNavigate();
  const { userRole } = useAuth();

  const handleFindJobs = () => {
    navigate('/opportunities');
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-purple-500 rounded-2xl p-8 text-center max-w-lg m-4">
        <PartyPopper size={48} className="mx-auto text-yellow-400 mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Congratulations!</h2>
        <p className="text-gray-300 mb-6">You have completed your roadmap. You are now ready to take the next big step in your career.</p>
        <button onClick={handleFindJobs} className="w-full flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold">
          {userRole === 'student' ? 'Find Internships' : 'Find Jobs'}
          <ArrowRight size={18} />
        </button>
        <button onClick={onClose} className="mt-4 text-sm text-gray-500 hover:underline">Close</button>
      </div>
    </div>
  );
};

export default CompletionModal;