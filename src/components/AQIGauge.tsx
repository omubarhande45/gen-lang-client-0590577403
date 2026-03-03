import React from 'react';
import { motion } from 'motion/react';

interface AQIGaugeProps {
  aqi: number;
}

export const AQIGauge: React.FC<AQIGaugeProps> = ({ aqi }) => {
  const getAQIColor = (val: number) => {
    if (val <= 50) return '#10b981'; // emerald-500
    if (val <= 100) return '#eab308'; // yellow-500
    if (val <= 150) return '#f97316'; // orange-500
    if (val <= 200) return '#ef4444'; // red-500
    if (val <= 300) return '#a855f7'; // purple-500
    return '#881337'; // rose-900
  };

  const getAQIStatus = (val: number) => {
    if (val <= 50) return 'Good';
    if (val <= 100) return 'Fair';
    if (val <= 150) return 'Moderate';
    if (val <= 200) return 'Poor';
    if (val <= 300) return 'Very Poor';
    return 'Severe';
  };

  const percentage = Math.min((aqi / 500) * 100, 100);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg className="w-48 h-48 -rotate-90">
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="#f1f5f9"
          strokeWidth="12"
          fill="transparent"
        />
        <motion.circle
          cx="96"
          cy="96"
          r={radius}
          stroke={getAQIColor(aqi)}
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl font-black tracking-tighter text-slate-800"
        >
          {aqi}
        </motion.span>
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">AQI</span>
      </div>
      <div className="mt-4 text-center">
        <p className="text-lg font-bold text-slate-700">{getAQIStatus(aqi)}</p>
        <p className="text-xs text-slate-400">Air Quality Status</p>
      </div>
    </div>
  );
};
