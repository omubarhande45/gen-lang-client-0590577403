import React from 'react';
import { User } from 'lucide-react';

interface ProfileSettingsProps {
  userProfile: {
    name: string;
    age: string;
    condition: string;
    activity: string;
  };
  setUserProfile: (profile: any) => void;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ userProfile, setUserProfile }) => {
  // Get initials from name
  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="max-w-2xl mx-auto glass-card p-12 rounded-[48px] border-white/20">
      <h3 className="text-3xl font-black tracking-tighter text-slate-900 mb-12 flex items-center gap-4 leading-none">
        <div className="p-3 bg-emerald-500/10 rounded-2xl">
          <User className="w-8 h-8 text-emerald-500" />
        </div>
        Settings & Profile
      </h3>
      <div className="space-y-10">
        <div className="flex items-center gap-8 p-8 bg-slate-50/50 backdrop-blur-sm rounded-[32px] border border-slate-100 transition-all hover:bg-white hover:shadow-lg group">
          <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-emerald-200 group-hover:scale-105 transition-transform duration-500">
            {getInitials(userProfile.name)}
          </div>
          <div>
            <h4 className="text-2xl font-black text-slate-900 tracking-tighter leading-none mb-2">{userProfile.name}</h4>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full text-emerald-600 text-[10px] font-black uppercase tracking-widest">
              Premium Health Member
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <div className="space-y-3">
            <label className="text-[11px] font-extrabold uppercase text-slate-400 tracking-[0.2em] ml-1">Profile Name</label>
            <input
              type="text"
              value={userProfile.name}
              onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
              className="w-full p-5 bg-slate-50/50 border-2 border-slate-100 rounded-[24px] text-sm font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
              placeholder="Enter your name"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[11px] font-extrabold uppercase text-slate-400 tracking-[0.2em] ml-1">Age Group</label>
            <select
              value={userProfile.age}
              onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
              className="w-full p-5 bg-slate-50/50 border-2 border-slate-100 rounded-[24px] text-sm font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all appearance-none"
            >
              <option>Under 18</option>
              <option>18-24</option>
              <option>25-34</option>
              <option>35-50</option>
              <option>50+</option>
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-[11px] font-extrabold uppercase text-slate-400 tracking-[0.2em] ml-1">Pre-existing Condition</label>
            <select 
              value={userProfile.condition}
              onChange={(e) => setUserProfile({...userProfile, condition: e.target.value})}
              className="w-full p-5 bg-slate-50/50 border-2 border-slate-100 rounded-[24px] text-sm font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all appearance-none"
            >
              <option>None</option>
              <option>Asthma</option>
              <option>COPD</option>
              <option>Heart Disease</option>
            </select>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-100/50">
          <button className="w-full py-6 bg-slate-900 text-white rounded-[32px] font-black text-sm shadow-2xl hover:bg-black active:scale-[0.98] transition-all">
            Save Profile Changes
          </button>
        </div>
      </div>
    </div>
  );
};

