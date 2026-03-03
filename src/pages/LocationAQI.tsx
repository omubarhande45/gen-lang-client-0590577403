import React from 'react';
import { Search, MapPin, Wind } from 'lucide-react';
import { motion } from 'motion/react';
import { AQIData } from '../types';
import { AQIGauge } from '../components/AQIGauge';

interface LocationAQIProps {
  aqiData: AQIData | null;
  fetchAQI: (loc: string) => void;
}

export const LocationAQI: React.FC<LocationAQIProps> = ({ aqiData, fetchAQI }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="glass-card p-12 rounded-[48px] text-center relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-4xl font-black tracking-tighter text-slate-900 mb-3 leading-none">Location Search</h3>
          <p className="text-slate-500 font-medium mb-12 tracking-tight">Get precise air quality data for any region or pincode</p>
          
          <div className="flex flex-col md:flex-row items-center gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1 w-full group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                id="page-location-search"
                type="text" 
                placeholder="Enter City Name or 6-digit Pincode..."
                className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border-2 border-slate-100 rounded-[24px] text-lg font-medium focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white transition-all outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') fetchAQI(e.currentTarget.value);
                }}
              />
            </div>
            <button 
              onClick={() => {
                const input = document.getElementById('page-location-search') as HTMLInputElement;
                if (input?.value) fetchAQI(input.value);
              }}
              className="w-full md:w-auto px-12 py-5 bg-emerald-500 text-white rounded-[24px] font-extrabold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-600 active:scale-95 transition-all"
            >
              Search
            </button>
          </div>
          
          <button 
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition((position) => {
                  fetchAQI(`${position.coords.latitude}, ${position.coords.longitude}`);
                });
              }
            }}
            className="mt-10 flex items-center gap-2 text-emerald-600 font-extrabold hover:text-emerald-700 transition-colors mx-auto tracking-tight"
          >
            <div className="p-2 bg-emerald-50 rounded-xl">
              <MapPin className="w-5 h-5" />
            </div>
            Use My Current Location
          </button>
        </div>
        <Wind className="absolute -top-20 -right-20 w-80 h-80 text-emerald-500/5 rotate-12" />
      </div>

      {aqiData && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <div className="glass-card p-10 rounded-[40px] flex flex-col items-center">
            <h3 className="text-xl font-extrabold mb-10 w-full text-center tracking-tight">AQI Gauge</h3>
            <AQIGauge aqi={aqiData.aqi} />
          </div>
          <div className="glass-card p-10 rounded-[40px]">
            <h3 className="text-xl font-extrabold mb-10 flex items-center gap-3 tracking-tight">
              <div className="p-2 bg-emerald-500/10 rounded-xl">
                <Wind className="w-6 h-6 text-emerald-500" />
              </div>
              Pollutant Concentration
            </h3>
            <div className="space-y-4">
              {[
                { label: 'PM2.5', value: aqiData.pollutants.pm25, unit: 'µg/m³', desc: 'Fine inhalable particles', color: 'text-emerald-500' },
                { label: 'PM10', value: aqiData.pollutants.pm10, unit: 'µg/m³', desc: 'Inhalable particles', color: 'text-emerald-500' },
                { label: 'O3', value: aqiData.pollutants.o3, unit: 'µg/m³', desc: 'Ground-level ozone', color: 'text-blue-500' },
                { label: 'NO2', value: aqiData.pollutants.no2, unit: 'µg/m³', desc: 'Nitrogen dioxide', color: 'text-indigo-500' },
                { label: 'CO', value: aqiData.pollutants.co, unit: 'mg/m³', desc: 'Carbon monoxide', color: 'text-slate-500' },
              ].map((p) => (
                <div key={p.label} className="p-5 bg-slate-50/50 backdrop-blur-sm rounded-[24px] border border-slate-100 flex items-center justify-between transition-all hover:bg-white hover:shadow-md">
                  <div>
                    <p className="text-sm font-extrabold text-slate-800 tracking-tight">{p.label}</p>
                    <p className="text-xs font-medium text-slate-400 tracking-tight">{p.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-black tracking-tighter ${p.color}`}>{p.value}</p>
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em]">{p.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
