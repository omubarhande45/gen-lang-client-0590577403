import React from 'react';
import { LungHealthProfile } from '../types';
import { Activity, User, Wind, Briefcase, AlertCircle } from 'lucide-react';

interface LungHealthFormProps {
  onSubmit: (profile: LungHealthProfile) => void;
  loading: boolean;
}

export const LungHealthForm: React.FC<LungHealthFormProps> = ({ onSubmit, loading }) => {
  const [profile, setProfile] = React.useState<LungHealthProfile>({
    age: '25-34',
    smokingStatus: 'Never',
    diseases: [],
    activityLevel: 'Moderate',
    occupation: 'Indoor',
    breathingIssues: '',
    additionalSymptoms: ''
  });

  const handleDiseaseToggle = (disease: string) => {
    setProfile(prev => ({
      ...prev,
      diseases: prev.diseases.includes(disease)
        ? prev.diseases.filter(d => d !== disease)
        : [...prev.diseases, disease]
    }));
  };

  return (
    <div className="glass-card p-10 rounded-[40px] space-y-10">
      <h3 className="text-2xl font-extrabold flex items-center gap-4 tracking-tight">
        <div className="p-3 bg-emerald-500/10 rounded-2xl">
          <Activity className="w-8 h-8 text-emerald-500" />
        </div>
        Lung Health Assessment
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-400 mb-3 block flex items-center gap-2 tracking-[0.2em]">
              <User className="w-3.5 h-3.5" /> Age Group
            </label>
            <select 
              value={profile.age}
              onChange={(e) => setProfile({...profile, age: e.target.value})}
              className="w-full p-4 bg-slate-50/50 border-2 border-slate-100 rounded-[24px] text-sm font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all appearance-none"
            >
              <option>Under 18</option>
              <option>18-24</option>
              <option>25-34</option>
              <option>35-50</option>
              <option>50+</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-400 mb-3 block flex items-center gap-2 tracking-[0.2em]">
              <Wind className="w-3.5 h-3.5" /> Smoking Status
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Never', 'Former', 'Current'].map((status) => (
                <button
                  key={status}
                  onClick={() => setProfile({...profile, smokingStatus: status as any})}
                  className={`py-3 px-4 rounded-[20px] text-xs font-extrabold transition-all duration-300 border-2 ${
                    profile.smokingStatus === status 
                      ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200' 
                      : 'bg-white border-slate-100 text-slate-500 hover:border-emerald-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-400 mb-3 block flex items-center gap-2 tracking-[0.2em]">
              <AlertCircle className="w-3.5 h-3.5" /> Pre-existing Conditions
            </label>
            <div className="flex flex-wrap gap-3">
              {['Asthma', 'COPD', 'Bronchitis', 'None'].map((disease) => (
                <button
                  key={disease}
                  onClick={() => handleDiseaseToggle(disease)}
                  className={`py-3 px-5 rounded-[20px] text-xs font-extrabold transition-all duration-300 border-2 ${
                    profile.diseases.includes(disease)
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-200 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-100 hover:border-emerald-200'
                  }`}
                >
                  {disease}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-400 mb-3 block flex items-center gap-2 tracking-[0.2em]">
              <Activity className="w-3.5 h-3.5" /> Physical Activity
            </label>
            <select 
              value={profile.activityLevel}
              onChange={(e) => setProfile({...profile, activityLevel: e.target.value as any})}
              className="w-full p-4 bg-slate-50/50 border-2 border-slate-100 rounded-[24px] text-sm font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all appearance-none"
            >
              <option value="Sedentary">Sedentary (Office/Home)</option>
              <option value="Moderate">Moderate (Walking/Light Exercise)</option>
              <option value="High">High (Athletic/Manual Labor)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-400 mb-3 block flex items-center gap-2 tracking-[0.2em]">
              <Briefcase className="w-3.5 h-3.5" /> Occupation
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['Indoor', 'Outdoor'].map((type) => (
                <button
                  key={type}
                  onClick={() => setProfile({...profile, occupation: type as any})}
                  className={`py-3 px-4 rounded-[20px] text-xs font-extrabold transition-all duration-300 border-2 ${
                    profile.occupation === type 
                      ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-200' 
                      : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-400 mb-3 block tracking-[0.2em]">Symptoms / Breathing Issues</label>
            <textarea
              value={profile.breathingIssues}
              onChange={(e) => setProfile({...profile, breathingIssues: e.target.value})}
              placeholder="Describe any breathing issues or symptoms..."
              className="w-full p-5 bg-slate-50/50 border-2 border-slate-100 rounded-[32px] text-sm font-medium outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all min-h-[120px]"
            />
          </div>
        </div>
      </div>

      <button
        onClick={() => onSubmit(profile)}
        disabled={loading}
        className="w-full py-6 bg-emerald-500 text-white rounded-[32px] font-black text-lg shadow-2xl shadow-emerald-200 hover:bg-emerald-600 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
      >
        {loading ? (
          <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Activity className="w-6 h-6" />
            Analyze My Lung Health
          </>
        )}
      </button>
    </div>
  );
};
