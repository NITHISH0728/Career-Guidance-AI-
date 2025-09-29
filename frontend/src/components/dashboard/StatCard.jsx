import React from 'react';

// This card shows a key statistic at the top of the dashboard.
const StatCard = ({ icon, title, value, color }) => (
  <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center space-x-4">
    <div className={`p-3 rounded-lg ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

export default StatCard;