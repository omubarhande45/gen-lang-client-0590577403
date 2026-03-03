import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, Wind, Clock } from 'lucide-react';
import { AQIData, ExposureRecord } from '../types';
import { LungVisual } from '../components/LungVisual';
import { AQIGauge } from '../components/AQIGauge';

interface HomeDashboardProps {
  aqiData: AQIData;
  exposureHistory: ExposureRecord[];
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({ aqiData, exposureHistory }) => {
  return (
    <div className="space-y-10">
      {/* Hero Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-7 rounded-[32px] transition-all hover:translate-y-[-4px] duration-300">
          <p className="text-[11px] font-extrabold uppercase text-slate-400 mb-2 tracking-[0.1em]">Current AQI</p>
          <div className="flex items-baseline gap-2">
            <p className={`text-5xl font-black tracking-tighter ${aqiData.aqi < 100 ? 'text-emerald-500' : 'text-orange-500'}`}>{aqiData.aqi}</p>
            <span className="text-xs font-bold text-slate-400">Index</span>
          </div>
          <p className="text-sm font-bold text-slate-600 mt-3 flex items-center gap-1.5">
            <Wind className="w-4 h-4" /> {aqiData.status}
          </p>
        </div>

        <div className="glass-card p-7 rounded-[32px] transition-all hover:translate-y-[-4px] duration-300">
          <p className="text-[11px] font-extrabold uppercase text-slate-400 mb-2 tracking-[0.1em]">Today's Exposure</p>
          <div className="flex items-baseline gap-2">
            <p className="text-5xl font-black tracking-tighter text-slate-800">
              {exposureHistory.length > 0 
                ? Math.round(exposureHistory.reduce((acc, curr) => acc + curr.aqi, 0) / exposureHistory.length) 
                : aqiData.aqi}
            </p>
            <span className="text-xs font-bold text-slate-400">Avg</span>
          </div>
          <p className="text-sm font-bold text-slate-600 mt-3 flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> Last 24h trend
          </p>
        </div>

        <div className="glass-card p-7 rounded-[32px] transition-all hover:translate-y-[-4px] duration-300">
          <p className="text-[11px] font-extrabold uppercase text-slate-400 mb-2 tracking-[0.1em]">Personal Risk</p>
          <p className={`text-5xl font-black tracking-tighter ${aqiData.aqi < 100 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {aqiData.aqi < 50 ? 'Low' : aqiData.aqi < 150 ? 'Med' : 'High'}
          </p>
          <p className="text-sm font-bold text-slate-600 mt-3 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Profile synced
          </p>
        </div>

        <div className="glass-card p-7 rounded-[32px] transition-all hover:translate-y-[-4px] duration-300">
          <p className="text-[11px] font-extrabold uppercase text-slate-400 mb-2 tracking-[0.1em]">Oxygen Quality</p>
          <p className="text-5xl font-black tracking-tighter text-blue-500">{aqiData.oxygenQuality}</p>
          <p className="text-sm font-bold text-slate-600 mt-3 flex items-center gap-1.5">
            <Wind className="w-4 h-4" /> Ambient air
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="glass-card p-1 rounded-[40px] overflow-hidden">
            <LungVisual metrics={aqiData.lungMetrics} aqi={aqiData.aqi} />
          </div>
          
          <div className="glass-card p-10 rounded-[40px]">
            <h3 className="text-2xl font-extrabold mb-8 flex items-center gap-3 tracking-tight">
              <div className="p-2 bg-emerald-500/10 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
              </div>
              AI Health Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aqiData.recommendations.map((rec, idx) => (
                <div key={idx} className="p-6 bg-slate-50/50 backdrop-blur-sm rounded-[24px] border border-slate-100 flex items-start gap-4 transition-all hover:bg-white hover:shadow-md group">
                  <div className="p-2 bg-white rounded-xl shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 group-hover:text-white shrink-0" />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-10 rounded-[40px] flex flex-col items-center">
            <h3 className="text-xl font-extrabold mb-10 w-full tracking-tight">AQI Gauge</h3>
            <div className="relative">
              <AQIGauge aqi={aqiData.aqi} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-12">Real-time</p>
              </div>
            </div>
          </div>

          <div className="glass-dark p-10 rounded-[40px] text-white relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-rose-500/20 rounded-xl backdrop-blur-md">
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-rose-400">Critical Alert</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-4 tracking-tight leading-tight">{aqiData.riskAlerts.realTimeAlert}</h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">Based on current location and your lung health profile.</p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl backdrop-blur-md border border-white/10 transition-all hover:bg-white/10">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                  <span className="text-xs font-bold tracking-tight">{aqiData.riskAlerts.maskRecommendation}</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl backdrop-blur-md border border-white/10 transition-all hover:bg-white/10">
                  <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.5)]" />
                  <span className="text-xs font-bold tracking-tight">{aqiData.riskAlerts.outdoorActivityWarning}</span>
                </div>
              </div>
            </div>
            <Wind className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 rotate-12 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110" />
          </div>
        </div>
      </div>
    </div>
  );
};
