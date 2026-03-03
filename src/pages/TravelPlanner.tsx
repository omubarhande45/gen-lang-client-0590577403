import React from 'react';
import { Navigation, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { AQIRoute } from '../types';
import { AQIMap } from '../components/AQIMap';

interface TravelPlannerProps {
  from: string;
  setFrom: (val: string) => void;
  to: string;
  setTo: (val: string) => void;
  route: AQIRoute | null;
  routeLoading: boolean;
  fetchRoute: () => void;
}

export const TravelPlanner: React.FC<TravelPlannerProps> = ({ 
  from, setFrom, to, setTo, route, routeLoading, fetchRoute 
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4 space-y-8">
        <div className="glass-card p-10 rounded-[40px]">
          <h3 className="text-xl font-extrabold mb-10 flex items-center gap-3 tracking-tight">
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <Navigation className="w-6 h-6 text-emerald-500" />
            </div>
            Route Planner
          </h3>
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-extrabold uppercase text-slate-400 tracking-[0.2em] ml-1">Starting From</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Enter starting point..."
                  className="w-full pl-10 pr-4 py-4 bg-slate-50/50 border border-slate-100 rounded-[20px] text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all outline-none"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-extrabold uppercase text-slate-400 tracking-[0.2em] ml-1">Destination</label>
              <div className="relative group">
                <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text" 
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Enter destination..."
                  className="w-full pl-10 pr-4 py-4 bg-slate-50/50 border border-slate-100 rounded-[20px] text-sm font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                />
              </div>
            </div>
            <button 
              onClick={fetchRoute}
              disabled={routeLoading || !from || !to}
              className="w-full py-5 bg-emerald-500 text-white rounded-[24px] font-extrabold text-sm shadow-xl shadow-emerald-200 hover:bg-emerald-600 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {routeLoading ? 'Calculating Path...' : 'Generate Healthiest Route'}
            </button>
          </div>
        </div>

        {route && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-10 rounded-[40px] space-y-8"
          >
            <div className="flex items-center justify-between p-6 bg-emerald-500/10 rounded-[24px] border border-emerald-500/20">
              <div>
                <p className="text-[10px] font-extrabold uppercase text-emerald-600 mb-1 tracking-widest">Safety Rating</p>
                <p className="text-2xl font-black text-emerald-700 tracking-tighter">Excellent</p>
              </div>
              <div className="p-3 bg-white rounded-2xl shadow-sm">
                <ShieldCheck className="w-8 h-8 text-emerald-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-slate-50/50 rounded-[24px] border border-slate-100">
                <p className="text-[10px] font-extrabold uppercase text-slate-400 mb-1 tracking-widest">Distance</p>
                <p className="text-xl font-bold text-slate-800 tracking-tight">{route.totalDistance}</p>
              </div>
              <div className="p-5 bg-slate-50/50 rounded-[24px] border border-slate-100">
                <p className="text-[10px] font-extrabold uppercase text-slate-400 mb-1 tracking-widest">Avg. AQI</p>
                <p className="text-xl font-bold text-slate-800 tracking-tight">{route.avgAqi}</p>
              </div>
            </div>
            <button className="w-full py-5 bg-slate-900 text-white rounded-[24px] font-extrabold text-sm shadow-2xl hover:bg-black transition-all flex items-center justify-center gap-3">
              <Navigation className="w-5 h-5" /> Start Navigation
            </button>
          </motion.div>
        )}
      </div>

      <div className="lg:col-span-8">
        {route ? (
          <div className="space-y-8">
            <div className="glass-card p-1 rounded-[48px] overflow-hidden">
              <AQIMap route={route} />
            </div>
            <div className="glass-card p-10 rounded-[40px]">
              <h3 className="text-xl font-extrabold mb-8 tracking-tight">Route Steps</h3>
              <div className="space-y-4">
                {route.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-5 p-6 bg-slate-50/50 backdrop-blur-sm rounded-[24px] border border-slate-100 transition-all hover:bg-white hover:shadow-md group">
                    <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-sm font-black text-slate-400 border border-slate-100 shrink-0 shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-bold text-slate-800 tracking-tight">{step.instruction}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-widest">{step.distance}</span>
                        <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full tracking-tight ${
                          step.aqi <= 50 ? 'bg-emerald-100 text-emerald-600' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                          AQI: {step.aqi}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[700px] glass-card rounded-[48px] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <div className="p-8 bg-slate-100 rounded-[32px] mb-6 opacity-40">
              <Navigation className="w-16 h-16" />
            </div>
            <p className="font-extrabold text-xl tracking-tight">Enter locations to see route analysis</p>
            <p className="text-sm font-medium mt-2">We'll calculate the healthiest path for your journey</p>
          </div>
        )}
      </div>
    </div>
  );
};
