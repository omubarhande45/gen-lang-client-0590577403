import React from 'react';
import { PublicHealth as PublicHealthType } from '../types';
import { Users, Building2, GraduationCap, HeartPulse, AlertCircle } from 'lucide-react';

interface PublicHealthProps {
  data: PublicHealthType;
}

export const PublicHealth: React.FC<PublicHealthProps> = ({ data }) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-emerald-500 bg-emerald-50 border-emerald-100';
      case 'Moderate': return 'text-yellow-500 bg-yellow-50 border-yellow-100';
      case 'High': return 'text-orange-500 bg-orange-50 border-orange-100';
      case 'Critical': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-500" /> Public Health & Community Impact
        </h3>
        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getRiskColor(data.communityRisk)}`}>
          {data.communityRisk} Risk
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
          <div className="p-2 bg-white rounded-xl shadow-sm">
            <Building2 className="w-4 h-4 text-rose-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Hospital Load</p>
            <p className="text-sm font-semibold text-slate-800">{data.hospitalAlert}</p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
          <div className="p-2 bg-white rounded-xl shadow-sm">
            <GraduationCap className="w-4 h-4 text-blue-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">School & Outdoor Status</p>
            <p className="text-sm font-semibold text-slate-800">{data.schoolStatus}</p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
          <div className="p-2 bg-white rounded-xl shadow-sm">
            <HeartPulse className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Vulnerable Groups</p>
            <p className="text-sm font-semibold text-slate-800">{data.vulnerableGroups}</p>
          </div>
        </div>

        <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-start gap-3">
          <div className="p-2 bg-white rounded-xl shadow-sm">
            <AlertCircle className="w-4 h-4 text-indigo-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-indigo-400 mb-1">Community Advisory</p>
            <p className="text-sm font-semibold text-indigo-900">General population should limit prolonged outdoor exertion.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
