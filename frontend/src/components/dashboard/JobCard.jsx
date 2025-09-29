import React from 'react';
import { MapPin, ChevronRight, Star, Clock } from 'lucide-react';

const JobCard = ({ title, company, location, type, tags = [], link = "#" }) => {
  return (
    <a href={link} className="block bg-gray-800/80 p-4 rounded-lg hover:bg-gray-800/50 border border-gray-700 transition-all duration-300 hover:border-purple-500">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-purple-400 mb-1">{type}</p>
          <h3 className="font-bold text-white">{title}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
            <span>{company}</span>
            <span className="text-gray-600">•</span>
            <MapPin size={14} className="inline"/>
            <span>{location}</span>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-500 flex-shrink-0" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-xs font-medium bg-gray-700 text-gray-300 px-2.5 py-1 rounded-full">{tag}</span>
        ))}
      </div>
    </a>
  );
};

export default JobCard;