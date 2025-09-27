import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [domain, setDomain] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  
  // ADDED: Track selected courses and completed steps
  const [selectedCourses, setSelectedCourses] = useState({}); // e.g., { "HTML & CSS": { title: "Coursera Course", ... } }
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const login = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setDomain(null);
    setRoadmap(null);
    setSelectedCourses({});
    setCompletedSteps(new Set());
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setDomain(null);
    setRoadmap(null);
    setSelectedCourses({});
    setCompletedSteps(new Set());
  };
  
  const selectDomain = (selectedDomain) => {
    setDomain(selectedDomain);
  };

  const proceedWithRoadmap = (generatedRoadmap) => {
    setRoadmap(generatedRoadmap);
  };

  // ADDED: Function to select a specific course for a roadmap step
  const selectCourseForStep = (step, course) => {
    setSelectedCourses(prev => ({
      ...prev,
      [step]: course
    }));
  };
  
  // ADDED: Function to mark a step as complete or incomplete
  const toggleStepCompletion = (step) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(step)) {
        newSet.delete(step);
      } else {
        newSet.add(step);
      }
      return newSet;
    });
  };

  const value = {
    isLoggedIn, userRole, domain, roadmap, selectedCourses, completedSteps,
    login, logout, selectDomain, proceedWithRoadmap, selectCourseForStep, toggleStepCompletion,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};