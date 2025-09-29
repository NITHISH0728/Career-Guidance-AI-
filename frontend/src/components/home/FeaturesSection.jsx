import React from 'react';
import { Bot, LineChart, BookOpen, Briefcase } from 'lucide-react';

const featureList = [
  { icon: <Bot size={28} />, title: "AI-Powered Skill Discovery", description: "Our AI analyzes your interests to recommend the most relevant and in-demand skills." },
  { icon: <LineChart size={28} />, title: "Personalized Roadmaps", description: "Get step-by-step, structured learning paths tailored to your chosen skill and role." },
  { icon: <BookOpen size={28} />, title: "Curated Course Recommendations", description: "Access a curated library of the best free and paid courses from platforms like YouTube and Coursera." },
  { icon: <Briefcase size={28} />, title: "Targeted Job Opportunities", description: "Find internships and job listings that perfectly match your skills and progress." }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="bg-gray-900 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">All The Tools You Need to Succeed</h2>
          <p className="text-gray-400 mt-2">Everything is personalized to your unique career goals.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureList.map((feature, index) => (
            <div key={index} className="bg-gray-800/50 border border-gray-700 p-6 rounded-xl text-center hover:bg-gray-800 transition-colors">
              <div className="inline-block bg-purple-500/10 text-purple-400 p-4 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;