import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { UserPlus, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const role = searchParams.get('role') || 'user';
  const roleText = role.charAt(0).toUpperCase() + role.slice(1);

  const toggleForm = () => setIsLogin(!isLogin);

  const handleAuth = (e) => {
    e.preventDefault();
    login(role);
    navigate('/interest-selection'); // IMPORTANT: Redirect to interest selection
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            {isLogin ? 'Welcome Back,' : 'Create Your Account,'}
            <span className="text-purple-400"> {roleText}</span>
          </h1>
          <p className="text-gray-400">
            {isLogin ? 'Sign in to generate your roadmap' : 'Sign up to get started'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-300">Full Name</label>
              <input type="text" placeholder="John Doe" className="mt-1 block w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white" required />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-300">Email</label>
            <input type="email" placeholder="you@example.com" className="mt-1 block w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Password</label>
            <input type="password" placeholder="••••••••" className="mt-1 block w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white" required />
          </div>
          
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-md text-white font-bold"
          >
            {isLogin ? <><LogIn className="mr-2 h-5 w-5" /> Sign In</> : <><UserPlus className="mr-2 h-5 w-5" /> Create Account</>}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button onClick={toggleForm} className="text-sm text-purple-400 hover:underline">
            {isLogin ? "Don't have an account? Register" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;