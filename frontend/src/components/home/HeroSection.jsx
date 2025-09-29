import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative text-white text-center py-32 px-4 bg-gray-950">
      <div className="absolute inset-0 bg-grid-purple-500/10 animate-pulse"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-transparent to-gray-950"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
          Navigate Your Career Path with AI
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          Discover personalized skill roadmaps, find the best courses, and get job recommendations—all powered by AI to guide you to success.
        </p>
        <Link 
          to="/role-selection" // This button now also points to the role selection page
          className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full text-white font-bold hover:opacity-90 transition-all transform hover:scale-105"
        >
          Find Your Path
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;