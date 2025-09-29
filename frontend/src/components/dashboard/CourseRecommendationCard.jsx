import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const CourseRecommendationCard = ({ title, provider, type, link = "#" }) => {
  const typeColors = {
    TRENDING: "border-yellow-500/50 text-yellow-400",
    TOP: "border-green-500/50 text-green-400",
    CERTIFICATION: "border-blue-500/50 text-blue-400",
  };

  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="block bg-gray-800/80 p-4 rounded-lg hover:bg-gray-800/50 border border-gray-700 transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-gray-900 border ${typeColors[type] || 'border-gray-600'}`}>
            {type}
          </span>
          <h4 className="font-semibold text-white mt-2 group-hover:text-purple-400 transition-colors">{title}</h4>
          <p className="text-sm text-gray-500">{provider}</p>
        </div>
        <ArrowUpRight size={18} className="text-gray-600 group-hover:text-purple-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
    </a>
  );
};

export default CourseRecommendationCard;