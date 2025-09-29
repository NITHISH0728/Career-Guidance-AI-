import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8 px-4">
      <div className="max-w-6xl mx-auto text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} CareerGuide AI. All rights reserved.</p>
        <p className="text-sm mt-2">Your AI-powered companion for career development.</p>
      </div>
    </footer>
  );
};

export default Footer;