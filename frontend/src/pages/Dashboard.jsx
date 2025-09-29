import React from 'react';
import { useNavigate } from 'react-router-dom';
import StudentDashboard from './student/StudentDashboard';
import ProfessionalDashboard from './professional/ProfessionalDashboard';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { userRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/'); // Redirect to homepage on logout
  };

  // If a user tries to access this page without a role, guide them back.
  if (!userRole) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-gray-950">
          <h2 className="text-2xl mb-4">Please select a role first.</h2>
          <Link to="/role-selection" className="px-6 py-2 bg-purple-600 rounded-md font-semibold hover:bg-purple-700">
            Go to Role Selection
          </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* The temporary role switcher is now permanently removed. */}
        {/* This button will allow users to "log out" and go back to the start */}
        <div className="mb-4 text-right">
           <button 
             onClick={handleLogout} 
             className="px-4 py-2 text-sm bg-gray-700 hover:bg-gray-600 rounded-md font-semibold text-white"
           >
             Log Out
           </button>
        </div>

        {/* This logic now permanently displays the correct dashboard */}
        {userRole === 'student' ? <StudentDashboard /> : <ProfessionalDashboard />}
      </div>
    </div>
  );
};

export default Dashboard;