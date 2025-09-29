import React from 'react';
import { PartyPopper, X } from 'lucide-react';

const CompletionCard = ({ onDismiss }) => {
  return (
    <div className="bg-gradient-to-r from-gray-900 via-purple-900/50 to-gray-900 border-2 border-green-500 rounded-2xl p-6 relative mb-8 shadow-2xl animate-fade-in-down">
      <button 
        onClick={onDismiss} 
        className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
      >
        <X size={24} />
      </button>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="bg-green-500/20 p-4 rounded-full flex-shrink-0">
          <PartyPopper size={32} className="text-green-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Congratulations! You've Completed Your Roadmap!</h2>
          <p className="text-gray-300 mt-1">
            You're now ready to take the next step. You can create a new AI-powered resume or find opportunities directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompletionCard;