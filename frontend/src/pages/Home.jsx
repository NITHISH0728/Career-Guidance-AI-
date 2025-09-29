import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import WorkflowSection from '../components/home/WorkflowSection';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="bg-gray-950">
      <HeroSection />
      <FeaturesSection />
      <WorkflowSection />
      <Footer />
    </div>
  );
};

export default Home;