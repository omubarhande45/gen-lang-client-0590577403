import React from 'react';
import { BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PublicAnalytics, AQIData } from '../types';
import { PublicHealth } from '../components/PublicHealth';

interface PublicAnalyticsPageProps {
  publicAnalytics: PublicAnalytics | null;
  aqiData: AQIData | null;
  location: string;
}

export const PublicAnalyticsPage: React.FC<PublicAnalyticsPageProps> = ({ 
  publicAnalytics, aqiData, location 
}) => {
  return (
    <div className="space-y-10">
      <div className="glass-card p-12 rounded-[48px] border-white/20">
        <h3 className="text-3xl font-black tracking-tighter text-slate-900 mb-10 flex items-center gap-4 leading-none">
          <div className="p-3 bg-indigo-500/10 rounded-2xl">
            <BarChart3 className="w-10 h-10 text-indigo-500" />
          </div>
          Public Health Analytics
        </h3>
        
        {publicAnalytics ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-10">
              <div className="p-10 bg-indigo-500/5 backdrop-blur-md rounded-[32px] border border-indigo-500/10 relative overflow-hidden group transition-all hover:bg-indigo-500/10">
                <p className="text-[11px] font-extrabold uppercase text-indigo-400 mb-2 tracking-[0.2em] relative z-10">Total Affected Population</p>
                <p className="text-6xl font-black text-indigo-900 tracking-tighter relative z-10">{publicAnalytics.totalAffected.toLocaleString()}</p>
                <p className="text-sm text-indigo-500 mt-4 font-bold tracking-tight relative z-10">Estimated based on current pollution trends in {location}</p>
                <BarChart3 className="absolute -bottom-10 -right-10 w-48 h-48 text-indigo-500/5 rotate-12 transition-transform duration-700 group-hover:rotate-45" />
              </div>
              
              <div className="space-y-6">
                <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-[0.2em] ml-1">Impact Categories</h4>
                <div className="space-y-5">
                  {[
                    { label: 'Healthy', value: publicAnalytics.categories.healthy, color: 'bg-emerald-500', shadow: 'shadow-emerald-200' },
                    { label: 'Mild Respiratory', value: publicAnalytics.categories.mild, color: 'bg-yellow-500', shadow: 'shadow-yellow-200' },
                    { label: 'Asthma', value: publicAnalytics.categories.asthma, color: 'bg-orange-500', shadow: 'shadow-orange-200' },
                    { label: 'Severe', value: publicAnalytics.categories.severe, color: 'bg-rose-500', shadow: 'shadow-rose-200' },
                  ].map((cat) => (
                    <div key={cat.label} className="space-y-3 p-5 bg-slate-50/50 rounded-[24px] border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                      <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-widest">
                        <span className="text-slate-500">{cat.label}</span>
                        <span className="text-slate-900">{cat.value.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-slate-200/50 h-3 rounded-full overflow-hidden backdrop-blur-sm">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(cat.value / publicAnalytics.totalAffected) * 100}%` }}
                          transition={{ duration: 1.5, ease: "circOut" }}
                          className={`h-full ${cat.color} shadow-lg ${cat.shadow}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50/50 backdrop-blur-md rounded-[40px] p-10 flex flex-col items-center justify-center border border-slate-100 relative overflow-hidden group">
              <div className="w-full h-[350px] relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Healthy', value: publicAnalytics.categories.healthy },
                    { name: 'Mild', value: publicAnalytics.categories.mild },
                    { name: 'Asthma', value: publicAnalytics.categories.asthma },
                    { name: 'Severe', value: publicAnalytics.categories.severe },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                    <Tooltip 
                      cursor={{ fill: '#f1f5f9' }} 
                      contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', fontWeight: 700 }} 
                    />
                    <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                      <Cell fill="#10b981" />
                      <Cell fill="#eab308" />
                      <Cell fill="#f97316" />
                      <Cell fill="#f43f5e" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs font-bold text-slate-400 mt-8 text-center italic leading-relaxed max-w-xs relative z-10">
                "Anonymized data showing the distribution of respiratory health impacts across the local population."
              </p>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full" />
            </div>
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center text-slate-400">
            <div className="p-8 bg-slate-100 rounded-[32px] mb-6 animate-pulse">
              <BarChart3 className="w-16 h-16 opacity-20" />
            </div>
            <p className="font-extrabold text-xl tracking-tight">Loading population analytics...</p>
          </div>
        )}
      </div>
      
      {aqiData && (
        <div className="glass-card p-1 rounded-[48px] overflow-hidden">
          <PublicHealth data={aqiData.publicHealth} />
        </div>
      )}
    </div>
  );
};
