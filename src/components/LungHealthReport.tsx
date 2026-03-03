import React from 'react';
import { LungHealthReport as LungHealthReportType } from '../types';
import { motion } from 'motion/react';
import { ShieldCheck, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

interface LungHealthReportProps {
  report: LungHealthReportType;
}

export const LungHealthReport: React.FC<LungHealthReportProps> = ({ report }) => {
  const getScoreColor = (score: number) => {
    if (score < 30) return 'text-emerald-500';
    if (score < 60) return 'text-yellow-500';
    if (score < 80) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-[48px] shadow-2xl overflow-hidden border-white/20"
    >
      <div className="glass-dark p-10 text-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 mb-10">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-500 rounded-[20px] flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tighter">Medical Analysis Report</h3>
              <p className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Generated on {report.analysisDate}</p>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-2">Lung Risk Score</p>
            <p className={`text-6xl font-black tracking-tighter ${getScoreColor(report.riskScore)}`}>{report.riskScore}%</p>
          </div>
        </div>
        
        <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden backdrop-blur-md">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${report.riskScore}%` }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className={`h-full shadow-[0_0_15px_rgba(52,211,153,0.5)] ${report.riskScore < 50 ? 'bg-emerald-400' : 'bg-rose-400'}`}
          />
        </div>
      </div>

      <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h4 className="text-lg font-extrabold text-slate-800 flex items-center gap-3 tracking-tight">
            <div className="p-2 bg-orange-500/10 rounded-xl">
              <AlertCircle className="w-5 h-5 text-orange-500" />
            </div>
            Possible Complications
          </h4>
          <div className="space-y-4">
            {report.complications.map((comp, idx) => (
              <div key={idx} className="flex items-start gap-4 p-5 bg-slate-50/50 rounded-[24px] border border-slate-100 transition-all hover:bg-white hover:shadow-md group">
                <div className="w-2 h-2 rounded-full bg-slate-300 mt-2 shrink-0 group-hover:bg-orange-400 transition-colors" />
                <p className="text-sm text-slate-600 leading-relaxed font-bold tracking-tight">{comp}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-extrabold text-slate-800 flex items-center gap-3 tracking-tight">
            <div className="p-2 bg-blue-500/10 rounded-xl">
              <Info className="w-5 h-5 text-blue-500" />
            </div>
            Personalized Advice
          </h4>
          <div className="p-8 bg-blue-50/50 backdrop-blur-sm rounded-[32px] border border-blue-100 relative overflow-hidden group">
            <p className="text-base text-blue-900 leading-relaxed italic font-bold tracking-tight relative z-10">
              "{report.personalizedAdvice}"
            </p>
            <Info className="absolute -bottom-10 -right-10 w-40 h-40 text-blue-500/5 rotate-12 transition-transform duration-700 group-hover:rotate-45" />
          </div>
        </div>
      </div>

      <div className="p-8 bg-slate-50/50 backdrop-blur-md border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs font-extrabold text-slate-400 uppercase tracking-widest">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          AI-Generated Insight
        </div>
        <button 
          onClick={() => window.print()}
          className="px-8 py-3 bg-white border-2 border-slate-100 text-slate-700 rounded-full text-xs font-black hover:bg-slate-50 hover:border-slate-200 transition-all shadow-sm active:scale-95"
        >
          Download PDF Report
        </button>
      </div>
    </motion.div>
  );
};
