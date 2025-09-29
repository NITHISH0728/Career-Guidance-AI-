import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RoleSelection from './pages/RoleSelection';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import InterestSelection from './pages/InterestSelection';
import AiInterestFinder from './pages/AiInterestFinder';
import Roadmap from './pages/Roadmap';
import CourseSelectionPage from './pages/CourseSelectionPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import ResumeBuilder from './pages/ResumeBuilder';
import ResumeDisplay from './pages/ResumeDisplay';
import UploadResume from './pages/UploadResume';
import CreateResumePage from './pages/CreateResumePage';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/role-selection" />;
};

const App = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const showNavbar = !isLoggedIn && ['/', '/role-selection', '/auth'].includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}
      <main className={showNavbar ? 'pt-20' : ''}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/interest-selection" element={<ProtectedRoute><InterestSelection /></ProtectedRoute>} />
          <Route path="/ai-finder" element={<ProtectedRoute><AiInterestFinder /></ProtectedRoute>} />
          <Route path="/roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/courses/:topic" element={<ProtectedRoute><CourseSelectionPage /></ProtectedRoute>} />
          <Route path="/opportunities" element={<ProtectedRoute><OpportunitiesPage /></ProtectedRoute>} />
          <Route path="/resume-builder" element={<ProtectedRoute><ResumeBuilder /></ProtectedRoute>} />
          <Route path="/resume-display" element={<ProtectedRoute><ResumeDisplay /></ProtectedRoute>} />
          <Route path="/upload-resume" element={<ProtectedRoute><UploadResume /></ProtectedRoute>} />
          <Route path="/create-resume" element={<ProtectedRoute><CreateResumePage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;