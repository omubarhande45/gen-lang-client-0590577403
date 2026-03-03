import React from 'react';
import { Clock, ShieldCheck, Activity } from 'lucide-react';
import { ExposureRecord } from '../types';
import { ExposureTimeline } from '../components/ExposureTimeline';

interface ExposureTimelinePageProps {
  exposureHistory: ExposureRecord[];
  location: string;
}

export const ExposureTimelinePage: React.FC<ExposureTimelinePageProps> = ({ exposureHistory, location }) => {
  return (
    <div className="space-y-10">
      <div className="glass-card p-10 rounded-[48px] border-white/20">
        <h3 className="text-3xl font-black tracking-tighter text-slate-900 mb-10 flex items-center gap-4 leading-none">
          <div className="p-3 bg-emerald-500/10 rounded-2xl">
            <Clock className="w-10 h-10 text-emerald-500" />
          </div>
          Pollution Exposure Timeline
        </h3>
        <div className="p-1 bg-slate-50/50 rounded-[32px] border border-slate-100 overflow-hidden">
          <ExposureTimeline records={exposureHistory} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-10 rounded-[40px]">
          <h4 className="text-xl font-extrabold mb-8 tracking-tight">Exposure Insights</h4>
          <div className="space-y-6">
            <div className="p-6 bg-emerald-50/50 backdrop-blur-sm rounded-[24px] border border-emerald-100 transition-all hover:bg-white hover:shadow-md group">
              <p className="text-base text-emerald-800 leading-relaxed font-bold tracking-tight">
                Your average exposure over the last {exposureHistory.length} records is <span className="text-2xl font-black text-emerald-600 ml-1">{
                  exposureHistory.length > 0 
                    ? Math.round(exposureHistory.reduce((acc, curr) => acc + curr.aqi, 0) / exposureHistory.length) 
                    : 'N/A'
                } AQI</span>. This is within the healthy range for your age group.
              </p>
            </div>
            <div className="p-6 bg-blue-50/50 backdrop-blur-sm rounded-[24px] border border-blue-100 transition-all hover:bg-white hover:shadow-md group">
              <p className="text-base text-blue-800 leading-relaxed font-bold tracking-tight">
                Most of your exposure occurred in <span className="text-blue-600">{location}</span>. Consider using an air purifier during peak pollution hours.
              </p>
            </div>
          </div>
        </div>
        <div className="glass-card p-10 rounded-[40px]">
          <h4 className="text-xl font-extrabold mb-8 tracking-tight">AI Safety Recommendation</h4>
          <div className="glass-dark p-8 rounded-[32px] text-white relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-base text-slate-300 leading-relaxed italic font-bold tracking-tight">
                "Based on your lung health profile and recent exposure history, I recommend avoiding the industrial zones in {location} between 6 AM and 10 AM when PM2.5 levels are historically highest."
              </p>
              <div className="mt-8 flex items-center gap-3 text-xs font-black text-emerald-400 uppercase tracking-widest">
                <div className="p-1.5 bg-emerald-400/20 rounded-lg">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                Personalized AI Insight
              </div>
            </div>
            <Activity className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />
          </div>
        </div>
      </div>
    </div>
  );
};
