import React from 'react';
import { motion } from 'motion/react';
import { LungMetrics } from '../types';
import { Activity, AlertCircle, CheckCircle2, Zap } from 'lucide-react';

interface LungVisualProps {
  metrics: LungMetrics;
  aqi: number;
}

export const LungVisual: React.FC<LungVisualProps> = ({ metrics, aqi }) => {
  const getLungColor = () => {
    switch (metrics.visualState) {
      case 'healthy': return 'text-emerald-500';
      case 'irritated': return 'text-yellow-500';
      case 'congested': return 'text-orange-500';
      case 'damaged': return 'text-red-600';
      default: return 'text-slate-400';
    }
  };

  const getLungBg = () => {
    switch (metrics.visualState) {
      case 'healthy': return 'bg-emerald-50';
      case 'irritated': return 'bg-yellow-50';
      case 'congested': return 'bg-orange-50';
      case 'damaged': return 'bg-red-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className={`p-6 rounded-3xl border border-slate-200 shadow-sm ${getLungBg()} transition-colors duration-500`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Activity className={`w-5 h-5 ${getLungColor()}`} /> Personal Lung Dashboard
        </h3>
        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getLungColor()} bg-white border border-current`}>
          {metrics.visualState}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: aqi > 150 ? [0.8, 0.6, 0.8] : [1, 0.9, 1],
            }}
            transition={{
              duration: aqi > 200 ? 1.5 : 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`w-32 h-32 flex items-center justify-center ${getLungColor()}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M7 12c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6-6-2.7-6-6Z" />
              <path d="M7 12c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4" />
              <path d="M17 12c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4" />
              <path d="M12 6V3" />
            </svg>
          </motion.div>
          {aqi > 100 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute -top-2 -right-2"
            >
              <AlertCircle className="w-6 h-6 text-red-500 fill-white" />
            </motion.div>
          )}
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1 text-slate-500">
              <Zap className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Capacity Impact</span>
            </div>
            <p className="text-lg font-black text-slate-800">{metrics.capacityImpact}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1 text-slate-500">
              <AlertCircle className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Inflammation Risk</span>
            </div>
            <p className="text-lg font-black text-slate-800">{metrics.inflammationRisk}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1 text-slate-500">
              <Activity className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Recovery Time</span>
            </div>
            <p className="text-lg font-black text-slate-800">{metrics.recoveryTime}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1 text-slate-500">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Status</span>
            </div>
            <p className="text-lg font-black text-slate-800 capitalize">{metrics.visualState}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-white/50 rounded-2xl border border-slate-100 text-xs text-slate-600 leading-relaxed italic">
        "This simulation estimates how your lungs are currently processing the ambient air based on {aqi} AQI. Prolonged exposure may increase recovery time."
      </div>
    </div>
  );
};
