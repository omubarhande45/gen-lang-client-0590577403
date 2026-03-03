import React from 'react';
import { AlertTriangle, Wind, CheckCircle2 } from 'lucide-react';
import { AQIData } from '../types';

interface RiskAlertsProps {
  aqiData: AQIData | null;
}

export const RiskAlerts: React.FC<RiskAlertsProps> = ({ aqiData }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="glass-dark p-12 rounded-[48px] text-white shadow-2xl relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-rose-500/20 rounded-[24px] backdrop-blur-xl border border-white/10">
              <AlertTriangle className="w-10 h-10 text-rose-400" />
            </div>
            <h3 className="text-4xl font-black tracking-tighter">Risk Alerts & Prevention</h3>
          </div>
          <p className="text-2xl font-bold text-rose-100 mb-12 leading-tight max-w-2xl">
            {aqiData?.riskAlerts.realTimeAlert || 'Fetching latest alerts...'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-8 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 transition-all hover:bg-white/10">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-rose-400 mb-3">Mask Recommendation</p>
              <p className="text-xl font-bold tracking-tight">{aqiData?.riskAlerts.maskRecommendation}</p>
            </div>
            <div className="p-8 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 transition-all hover:bg-white/10">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-rose-400 mb-3">Outdoor Warning</p>
              <p className="text-xl font-bold tracking-tight">{aqiData?.riskAlerts.outdoorActivityWarning}</p>
            </div>
          </div>
        </div>
        <Wind className="absolute -bottom-20 -right-20 w-[500px] h-[500px] text-white/5 rotate-45 transition-transform duration-1000 group-hover:rotate-90 group-hover:scale-110" />
      </div>

      <div className="glass-card p-12 rounded-[48px]">
        <h4 className="text-2xl font-extrabold mb-10 flex items-center gap-4 tracking-tight">
          <div className="p-3 bg-emerald-500/10 rounded-2xl">
            <Wind className="w-7 h-7 text-emerald-500" />
          </div>
          Preventive Suggestions
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aqiData?.riskAlerts.preventiveSuggestions.map((sug, idx) => (
            <div key={idx} className="p-8 bg-slate-50/50 backdrop-blur-sm rounded-[32px] border border-slate-100 flex items-start gap-5 transition-all hover:bg-white hover:shadow-lg group">
              <div className="w-12 h-12 bg-white rounded-[20px] flex items-center justify-center shadow-sm shrink-0 group-hover:bg-emerald-500 transition-all duration-300">
                <CheckCircle2 className="w-7 h-7 text-emerald-500 group-hover:text-white transition-colors" />
              </div>
              <p className="text-base text-slate-600 leading-relaxed font-bold tracking-tight">{sug}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
