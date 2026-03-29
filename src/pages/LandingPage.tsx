import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code, Trophy, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Real-time Assessments",
      description: "Experience dynamic coding challenges with immediate feedback.",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Skill Analysis",
      description: "Get detailed insights into your strengths and areas for improvement.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Mock Leaderboard",
      description: "Compare your performance with other candidates in our demo cohort.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Seamless Flow",
      description: "Transition smoothly from assessment to results and analysis.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-white/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase border border-primary-100 mb-4 animate-fade-in">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span>Public Demo Experience</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-tight tracking-tight">
              Evaluate Your Skills with
              <span className="block bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Skillnox
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
              Experience the future of talent assessment. A clean, premium platform 
              designed to showcase your full programming potential.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <button 
                onClick={() => navigate('/test')}
                className="btn-primary flex items-center gap-2 group"
              >
                <span>Start Demo Assessment</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              
              <button 
                onClick={() => navigate('/leaderboard')}
                className="btn-secondary"
              >
                View Leaderboard
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-20 bg-slate-50 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="glass-card p-10 rounded-3xl hover:border-primary-300 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center mb-6 text-primary-600 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Background blobs */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/3 bg-primary-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/4 h-1/4 bg-secondary-100/50 rounded-full blur-3xl" />
    </div>
  );
};
