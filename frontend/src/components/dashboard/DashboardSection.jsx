import React from 'react';

// This is a wrapper to give all our dashboard sections a consistent look.
const DashboardSection = ({ title, children, cta }) => {
  return (
    <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        {cta && <a href="#" className="text-sm font-medium text-purple-400 hover:underline">{cta}</a>}
      </div>
      <div>{children}</div>
    </div>
  );
};

export default DashboardSection;