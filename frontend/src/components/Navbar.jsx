import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-gray-950/80 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          CareerGuide AI
        </Link>
        
        {/* The main "Get Started" button now correctly points to role selection */}
        <Link 
          to="/role-selection" 
          className="px-4 py-2 bg-purple-600 rounded-md text-white font-semibold hover:bg-purple-700 transition"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
};

export default Navbar;