import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Video, BookOpen, Star } from 'lucide-react';

// --- Simulated Course Data ---
const sampleCourses = {
  free: [
    { title: "HTML & CSS for Beginners", provider: "freeCodeCamp", link: "#", icon: <Video/> },
    { title: "Full JavaScript Tutorial", provider: "SuperSimpleDev", link: "#", icon: <Video/> },
  ],
  paid: [
    { title: "The Complete Web Development Bootcamp", provider: "Udemy", link: "#", icon: <BookOpen/> },
    { title: "React - The Complete Guide", provider: "Coursera", link: "#", icon: <BookOpen/> },
  ]
};

const CourseSelectionPage = () => {
  const { topic } = useParams(); // Gets the topic from the URL, e.g., "html-css"
  const { selectCourseForStep } = useAuth();
  const navigate = useNavigate();

  // This would normally come from the roadmap, but we'll decode it for the title
  const topicTitle = topic.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const handleCourseSelect = (course) => {
    selectCourseForStep(topicTitle, course); // Set the course in our global state
    navigate('/dashboard'); // Go back to the dashboard
  };

  return (
    <div className="min-h-screen bg-gray-950 p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold">Courses for: <span className="text-purple-400">{topicTitle}</span></h1>
        
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-purple-500 pb-2">Free Courses (YouTube, etc.)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleCourses.free.map(course => (
              <div key={course.title} className="bg-gray-900 border border-gray-800 p-4 rounded-lg">
                <div className="flex items-center gap-4 mb-3">{course.icon}<h3 className="font-semibold">{course.title}</h3></div>
                <p className="text-sm text-gray-400 mb-4">Provider: {course.provider}</p>
                <button onClick={() => handleCourseSelect(course)} className="w-full py-2 bg-purple-600 rounded-md font-semibold hover:bg-purple-700">Select this Course</button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-yellow-500 pb-2">Paid Courses (Udemy, Coursera, etc.)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleCourses.paid.map(course => (
              <div key={course.title} className="bg-gray-900 border border-gray-800 p-4 rounded-lg">
                <div className="flex items-center gap-4 mb-3">{course.icon}<h3 className="font-semibold">{course.title}</h3></div>
                <p className="text-sm text-gray-400 mb-4">Provider: {course.provider}</p>
                 <button onClick={() => handleCourseSelect(course)} className="w-full py-2 bg-purple-600 rounded-md font-semibold hover:bg-purple-700">Select this Course</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseSelectionPage;