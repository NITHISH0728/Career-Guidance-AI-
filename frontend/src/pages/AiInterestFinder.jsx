import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const questions = [
  { id: 1, text: "Which activity sounds most appealing?", options: ["Building and creating things", "Solving complex puzzles", "Organizing and analyzing data", "Protecting systems"] },
  { id: 2, text: "How do you prefer to work?", options: ["Visually and creatively", "Logically and systematically", "Collaboratively", "Independently"] },
  { id: 3, text: "What impact do you want to make?", options: ["Create tools people use daily", "Discover insights from info", "Build the future of intelligence", "Ensure digital safety"] }
];
const suggestionsMap = {
  "Building and creating things": ["Web Development", "UI/UX Design"], "Solving complex puzzles": ["AI and Machine Learning", "Cybersecurity"], "Organizing and analyzing data": ["Data Science", "Cloud Computing"], "Protecting systems": ["Cybersecurity", "Cloud Computing"], "Visually and creatively": ["UI/UX Design", "Web Development"], "Logically and systematically": ["AI and Machine Learning", "Data Science"], "Collaboratively": ["Web Development", "UI/UX Design"], "Independently": ["Data Science", "Cybersecurity"], "Create tools people use daily": ["Web Development", "Cloud Computing"], "Discover insights from info": ["Data Science", "AI and Machine Learning"], "Build the future of intelligence": ["AI and Machine Learning", "Cloud Computing"], "Ensure digital safety": ["Cybersecurity", "Cloud Computing"]
};

const AiInterestFinder = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const { selectDomain } = useAuth();
  const navigate = useNavigate();

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      const counts = {};
      newAnswers.forEach(ans => { suggestionsMap[ans]?.forEach(d => { counts[d] = (counts[d] || 0) + 1; }); });
      setSuggestions(Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 5));
    }
  };

  const handleSelect = (domain) => { selectDomain(domain); navigate('/roadmap'); };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4"><div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl p-8">
      <div className="flex items-center gap-4 mb-6"><div className="bg-purple-500/10 p-3 rounded-full text-purple-400"><Bot size={32} /></div><h1 className="text-2xl font-bold text-white">AI Interest Finder</h1></div>
      {suggestions.length === 0 ? (
        <div>
          <p className="text-lg text-gray-300 mb-6">{questions[currentIndex].text}</p>
          <div className="space-y-3">{questions[currentIndex].options.map(opt => <button key={opt} onClick={() => handleAnswer(opt)} className="w-full text-left p-4 bg-gray-800 rounded-lg hover:bg-purple-600 transition-colors flex items-center gap-4"><div className="w-5 h-5 border-2 border-gray-600 rounded-full"></div><span>{opt}</span></button>)}</div>
          <p className="text-center text-sm text-gray-500 mt-6">Question {currentIndex + 1} of {questions.length}</p>
        </div>
      ) : (
        <div>
          <p className="text-lg text-gray-300 mb-6">Based on your answers, here are some domains you might love:</p>
          <div className="space-y-3">{suggestions.map(s => <button key={s} onClick={() => handleSelect(s)} className="w-full text-left p-4 bg-gray-800 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-between"><span className="font-semibold">{s}</span><ArrowRight size={18} /></button>)}</div>
        </div>
      )}
    </div></div>
  );
};
export default AiInterestFinder;