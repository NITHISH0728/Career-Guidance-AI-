import React, { createContext, useState, useContext, useCallback } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [domain, setDomain] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [selectedCourses, setSelectedCourses] = useState({});
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [uploadedCertificates, setUploadedCertificates] = useState(new Set());
  
  // ADDED: State to track if the completion card has been dismissed this session
  const [completionCardDismissed, setCompletionCardDismissed] = useState(false);

  const login = useCallback((role) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setDomain(null);
    setRoadmap(null);
    setSelectedCourses({});
    setCompletedSteps(new Set());
    setUploadedCertificates(new Set());
    setCompletionCardDismissed(false); // Reset on new login
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUserRole(null);
    setDomain(null);
    setRoadmap(null);
    setSelectedCourses({});
    setCompletedSteps(new Set());
    setUploadedCertificates(new Set());
    setCompletionCardDismissed(false); // Reset on logout
  }, []);

  const selectDomain = useCallback((d) => setDomain(d), []);
  const proceedWithRoadmap = useCallback((r) => setRoadmap(r), []);
  const selectCourseForStep = useCallback((step, course) => {
    setSelectedCourses(prev => ({ ...prev, [step]: course }));
  }, []);
  const toggleStepCompletion = useCallback((step) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      newSet.has(step) ? newSet.delete(step) : newSet.add(step);
      return newSet;
    });
  }, []);
  const uploadCertificate = useCallback((step) => {
    setUploadedCertificates(prev => new Set(prev).add(step));
  }, []);
  
  // ADDED: Function to dismiss the card for the current session
  const dismissCompletionCard = useCallback(() => {
    setCompletionCardDismissed(true);
  }, []);

  const value = {
    isLoggedIn, userRole, domain, roadmap, selectedCourses, completedSteps, uploadedCertificates, completionCardDismissed,
    login, logout, selectDomain, proceedWithRoadmap, selectCourseForStep, toggleStepCompletion, uploadCertificate, dismissCompletionCard,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};