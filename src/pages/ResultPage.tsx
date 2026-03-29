import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Trophy, CheckCircle, XCircle, RefreshCcw, LayoutDashboard } from 'lucide-react';
import { mockQuestions } from '../data/mockData';
import { motion } from 'framer-motion';

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { answers = {} } = (location.state as any) || {};

  const results = useMemo(() => {
    let score = 0;
    const details = mockQuestions.map(q => {
      let isCorrect = false;
      if (q.type === 'mcq') {
        isCorrect = answers[q.id] === q.correctAnswer;
      } else {
        // Mock coding evaluation: if they wrote something, give them benefit of doubt for demo
        isCorrect = !!answers[q.id] && answers[q.id].length > 20;
      }
      if (isCorrect) score += 25;
      return { ...q, isCorrect, userAnswer: answers[q.id] };
    });
    return { score, details };
  }, [answers]);

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Score Header */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card text-center p-12 rounded-[2.5rem] border-primary-100 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-500 to-secondary-600" />
          <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl flex items-center justify-center mx-auto mb-8 text-primary-600 shadow-inner">
            <Trophy className="w-12 h-12" />
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-4">Assessment Complete!</h1>
          <p className="text-xl text-slate-500 mb-10">You've demonstrated impressive technical capabilities.</p>
          
          <div className="flex items-center justify-center gap-12">
            <div className="text-center">
              <span className="block text-6xl font-black text-primary-600 mb-2">{results.score}%</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Final Score</span>
            </div>
            <div className="h-16 w-px bg-slate-200" />
            <div className="text-center">
              <span className="block text-6xl font-black text-slate-900 mb-2">4/4</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Completed</span>
            </div>
          </div>

          <div className="flex gap-4 justify-center mt-12">
            <button 
              onClick={() => navigate('/test')}
              className="btn-primary flex items-center gap-2"
            >
              <RefreshCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
            <button 
              onClick={() => navigate('/')}
              className="btn-secondary flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Back to Demo</span>
            </button>
          </div>
        </motion.div>

        {/* Question Review */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-primary-500 pl-4">Result Breakdown</h2>
          <div className="grid gap-6">
            {results.details.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className={`glass-card p-8 rounded-3xl border-2 transition-all ${
                  item.isCorrect ? 'border-emerald-100 hover:border-emerald-200' : 'border-rose-100 hover:border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <span className="bg-slate-900 text-white w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">{item.category}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                  </div>
                  {item.isCorrect ? (
                    <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  ) : (
                    <div className="bg-rose-100 text-rose-600 p-2 rounded-xl">
                      <XCircle className="w-6 h-6" />
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-50 text-slate-600 border border-slate-100 shadow-inner">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Your response</p>
                    <p className="font-medium whitespace-pre-wrap">{item.userAnswer || 'No answer provided'}</p>
                  </div>
                  
                  {!item.isCorrect && item.type === 'mcq' && (
                    <div className="p-5 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100 italic">
                      <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Correct Answer</p>
                      <p>{item.correctAnswer}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
