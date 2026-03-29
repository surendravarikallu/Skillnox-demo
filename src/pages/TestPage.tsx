import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Send, Clock, BookOpen, Code as CodeIcon } from 'lucide-react';
import { mockQuestions } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

export const TestPage: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (currentIdx < mockQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = () => {
    // Navigate to results with mock state
    navigate('/result', { state: { answers } });
  };

  const currentQuestion = mockQuestions[currentIdx];

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Sidebar - Navigation & Timer */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 rounded-2xl sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900">Assessment</h2>
              <div className="flex items-center gap-2 text-primary-600 bg-primary-50 px-3 py-1 rounded-full text-sm font-bold">
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-8">
              {mockQuestions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                    idx === currentIdx
                      ? 'bg-primary-600 text-white shadow-lg scale-110'
                      : answers[mockQuestions[idx].id]
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'bg-white border border-slate-200 text-slate-400 hover:border-primary-300'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <button 
              onClick={handleSubmit}
              className="w-full btn-primary py-3 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Test</span>
            </button>
          </div>
        </div>

        {/* Main Content - Question Card */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-3xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-slate-900/5 px-8 py-6 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="bg-primary-600 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold">
                    {currentIdx + 1}
                  </span>
                  <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold uppercase tracking-wider text-slate-500">
                    {currentQuestion.type === 'mcq' ? <BookOpen className="w-3 h-3" /> : <CodeIcon className="w-3 h-3" />}
                    <span>{currentQuestion.category}</span>
                  </div>
                </div>
                <span className="text-slate-400 text-sm font-medium">Question {currentIdx + 1} of {mockQuestions.length}</span>
              </div>

              {/* Body */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  {currentQuestion.title}
                </h3>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {currentQuestion.description}
                </p>

                {currentQuestion.type === 'mcq' ? (
                  <div className="space-y-4">
                    {currentQuestion.options?.map((option, i) => (
                      <label 
                        key={i}
                        className={`flex items-center p-5 rounded-2xl border-2 transition-all cursor-pointer group ${
                          answers[currentQuestion.id] === option
                            ? 'bg-primary-50 border-primary-500 ring-4 ring-primary-500/10'
                            : 'bg-white border-slate-100 hover:border-primary-200 hover:bg-slate-50'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name={`q-${currentQuestion.id}`}
                          value={option}
                          checked={answers[currentQuestion.id] === option}
                          onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                          className="hidden"
                        />
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 transition-all ${
                          answers[currentQuestion.id] === option 
                            ? 'border-primary-600 bg-primary-600 text-white' 
                            : 'border-slate-300 group-hover:border-primary-400'
                        }`}>
                          {answers[currentQuestion.id] === option && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <span className="text-lg font-medium text-slate-700">{option}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">
                      <span>Code Editor</span>
                      <span className="text-primary-600">JavaScript</span>
                    </div>
                    <textarea 
                      value={answers[currentQuestion.id] || currentQuestion.initialCode}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      className="w-full h-80 p-6 bg-slate-900 text-emerald-400 font-mono text-lg rounded-2xl border-none focus:ring-4 focus:ring-primary-500/20 shadow-inner resize-none"
                      placeholder="Write your code here..."
                    />
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="bg-slate-50/50 px-8 py-6 border-t border-slate-200 flex justify-between">
                <button 
                  onClick={handlePrev}
                  disabled={currentIdx === 0}
                  className="btn-secondary py-2 px-6 flex items-center gap-2 disabled:opacity-30 disabled:hover:scale-100"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button 
                  onClick={handleNext}
                  disabled={currentIdx === mockQuestions.length - 1}
                  className="btn-secondary py-2 px-6 flex items-center gap-2 disabled:opacity-30 disabled:hover:scale-100"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
