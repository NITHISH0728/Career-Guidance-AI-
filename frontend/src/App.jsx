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
import CourseSelectionPage from './pages/CourseSelectionPage'; // ADDED: Import for the new course selection page
import OpportunitiesPage from './pages/OpportunitiesPage';   // ADDED: Import for the new opportunities page
import { useAuth } from './context/AuthContext';

// This component protects routes that require a user to be logged in
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/role-selection" />;
};

const App = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  // We only want to show the public navbar on public pages
  const showNavbar = !isLoggedIn && ['/', '/role-selection', '/auth'].includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}
      
      <main className={showNavbar ? 'pt-20' : ''}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/auth" element={<Auth />} />

          {/* Protected Routes - only accessible after login */}
          <Route path="/interest-selection" element={<ProtectedRoute><InterestSelection /></ProtectedRoute>} />
          <Route path="/ai-finder" element={<ProtectedRoute><AiInterestFinder /></ProtectedRoute>} />
          <Route path="/roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          
          {/* ADDED: Route for the course selection page with a dynamic topic */}
          <Route path="/courses/:topic" element={<ProtectedRoute><CourseSelectionPage /></ProtectedRoute>} />
          
          {/* ADDED: Route for the job/internship opportunities page */}
          <Route path="/opportunities" element={<ProtectedRoute><OpportunitiesPage /></ProtectedRoute>} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;