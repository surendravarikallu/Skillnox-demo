import React from 'react';
import { Trophy, Medal, Star, User, Clock, ArrowRight } from 'lucide-react';
import { mockLeaderboard } from '../data/mockData';
import { motion } from 'framer-motion';

export const LeaderboardPage: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-secondary-50 text-secondary-700 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest border border-secondary-100 mb-6"
          >
            <Star className="w-4 h-4 fill-secondary-500" />
            <span>Mock Global Rankings</span>
          </motion.div>
          <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tight">Top Performers</h1>
          <p className="text-xl text-slate-500 font-light">Showcasing the excellence of our top tier candidates.</p>
        </div>

        <div className="glass-card rounded-[2.5rem] overflow-hidden shadow-2xl border-white/40">
          <div className="bg-slate-900 text-white p-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
               <Trophy className="w-8 h-8 text-amber-400" />
               <h2 className="text-2xl font-bold uppercase tracking-widest">Leaderboard</h2>
            </div>
            <span className="text-slate-400 text-sm font-medium">Demo Cohort 2025</span>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 uppercase tracking-widest text-[10px] font-black text-slate-400">
                <th className="px-8 py-5">Rank</th>
                <th className="px-8 py-5">Candidate</th>
                <th className="px-12 py-5 text-right">Score</th>
                <th className="px-12 py-5 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockLeaderboard.map((user, idx) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="hover:bg-slate-50/50 transition-colors group cursor-default"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3 font-black text-lg">
                      {idx === 0 && <Medal className="w-6 h-6 text-amber-500" />}
                      {idx === 1 && <Medal className="w-6 h-6 text-slate-400" />}
                      {idx === 2 && <Medal className="w-6 h-6 text-amber-700" />}
                      <span className={idx < 3 ? 'text-slate-900 scale-110' : 'text-slate-400'}>{idx + 1}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-500">
                        <User className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-900 text-lg group-hover:text-primary-600 transition-colors">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-12 py-6 text-right">
                    <div className="inline-flex flex-col items-end">
                      <span className="text-2xl font-black text-slate-900">{user.score}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Points</span>
                    </div>
                  </td>
                  <td className="px-12 py-6 text-right font-mono text-slate-500">
                    <div className="flex items-center justify-end gap-2">
                       <Clock className="w-4 h-4 text-slate-300" />
                       <span className="font-bold">{user.time}</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          
          <div className="bg-slate-50 p-8 border-t border-slate-100 text-center">
            <p className="text-slate-500 font-medium mb-4">Want to see your name here?</p>
            <button className="btn-primary py-2 px-8 text-sm group flex items-center gap-2 mx-auto">
              <span>Start Your Test</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
