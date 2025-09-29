import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Search, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const domains = ["AI and Machine Learning", "Web Development", "Data Science", "Cybersecurity", "Cloud Computing", "UI/UX Design"];

const InterestSelection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { selectDomain } = useAuth();
  const navigate = useNavigate();

  const filteredDomains = domains.filter(d => d.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleDomainSelect = (domain) => {
    selectDomain(domain);
    navigate('/roadmap');
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 text-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">How would you like to find your interest?</h1>
        <p className="text-gray-400">Choose an option below to generate your personalized career roadmap.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Link to="/ai-finder" className="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 text-center flex flex-col items-center hover:border-purple-500 transition-all">
          <Compass size={48} className="text-purple-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Find My Interests</h2>
          <p className="text-gray-400 mb-6">Let our AI ask you a few questions to discover the perfect career path for you.</p>
          <div className="mt-auto bg-purple-600 font-semibold py-2 px-6 rounded-full flex items-center gap-2">Start Quiz <ArrowRight size={18} /></div>
        </Link>
        <div className="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8">
          <div className="text-center mb-6">
            <Search size={48} className="text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">I Know My Interest</h2>
            <p className="text-gray-400">Search for a domain and get your roadmap instantly.</p>
          </div>
          <div className="relative">
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="e.g., Web Development" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" />
            {searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-md z-10 max-h-48 overflow-y-auto">
                {filteredDomains.length > 0 ? (
                  filteredDomains.map(domain => <button key={domain} onClick={() => handleDomainSelect(domain)} className="w-full text-left px-4 py-2 hover:bg-purple-600">{domain}</button>)
                ) : <p className="px-4 py-2 text-gray-400">No domains found.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default InterestSelection;