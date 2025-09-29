import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap } from 'lucide-react';

// The RoleCard is now a Link component that passes the role as a URL parameter
const RoleCard = ({ role, title, description, icon, link }) => (
  <Link 
    to={link}
    className="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 text-center flex flex-col items-center
               hover:border-purple-500 hover:bg-gray-800/50 transition-all duration-300 transform hover:-translate-y-2 group"
  >
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-full mb-6 group-hover:bg-purple-500/10 group-hover:border-purple-500 transition-colors duration-300">
      {icon}
    </div>
    <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
    <p className="text-gray-400 max-w-xs">{description}</p>
    <div className="mt-8 bg-gray-800 group-hover:bg-purple-600 text-white font-semibold py-2 px-6 rounded-full transition-colors duration-300">
      Select Path
    </div>
  </Link>
);

const RoleSelection = () => {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
          Choose Your Path
        </h1>
        <p className="text-lg text-gray-400">
          Tell us who you are to personalize your career guidance experience.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <RoleCard 
          role="student"
          title="I am a Student"
          description="Looking to learn new skills, find internships, and kickstart your career."
          icon={<GraduationCap className="h-12 w-12 text-purple-400" />}
          link="/auth?role=student" // Link to Auth page with role=student
        />
        <RoleCard 
          role="professional"
          title="I am a Professional"
          description="Aiming to upskill, switch careers, or find new job opportunities."
          icon={<Briefcase className="h-12 w-12 text-purple-400" />}
          link="/auth?role=professional" // Link to Auth page with role=professional
        />
      </div>
    </div>
  );
};

export default RoleSelection;