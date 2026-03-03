import React from 'react';
import { Watch, Bluetooth, Bell, Navigation, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SmartwatchPanelProps {
  aqi: number;
}

export const SmartwatchPanel: React.FC<SmartwatchPanelProps> = ({ aqi }) => {
  const [isConnected, setIsConnected] = React.useState(false);
  const [isConnecting, setIsConnecting] = React.useState(false);

  const connect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 2000);
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold flex items-center gap-3">
          <Watch className="w-6 h-6 text-indigo-500" /> Smartwatch Connect
        </h3>
        <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${
          isConnected ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'
        }`}>
          {isConnected ? 'Connected' : 'Disconnected'}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-10">
        <AnimatePresence mode="wait">
          {!isConnected ? (
            <motion.div
              key="disconnected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center border-2 border-dashed border-slate-200">
                <Bluetooth className={`w-10 h-10 text-slate-300 ${isConnecting ? 'animate-pulse' : ''}`} />
              </div>
              <div className="text-center">
                <p className="text-slate-600 font-medium">No device found</p>
                <p className="text-xs text-slate-400 mt-1">Make sure your device is in pairing mode</p>
              </div>
              <button
                onClick={connect}
                disabled={isConnecting}
                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50"
              >
                {isConnecting ? 'Searching...' : 'Connect Smartwatch'}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="connected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md space-y-6"
            >
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="w-48 h-48 bg-slate-900 rounded-[40px] border-4 border-slate-800 shadow-2xl flex flex-col items-center justify-center p-6 text-white overflow-hidden">
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-slate-700 rounded-full" />
                    <Activity className="w-6 h-6 text-emerald-400 mb-2" />
                    <span className="text-4xl font-black tracking-tighter">{aqi}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">AQI</span>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-bold uppercase text-emerald-400">Live</span>
                    </div>
                  </div>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-slate-800 rounded-t-xl -z-10" />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-slate-800 rounded-b-xl -z-10" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex flex-col items-center text-center">
                  <Bell className="w-5 h-5 text-emerald-600 mb-2" />
                  <p className="text-[10px] font-bold uppercase text-emerald-500 mb-1">Alerts</p>
                  <p className="text-xs font-bold text-emerald-700">Vibration Enabled</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col items-center text-center">
                  <Navigation className="w-5 h-5 text-blue-600 mb-2" />
                  <p className="text-[10px] font-bold uppercase text-blue-500 mb-1">Navigation</p>
                  <p className="text-xs font-bold text-blue-700">Sync Active</p>
                </div>
              </div>

              <button
                onClick={() => setIsConnected(false)}
                className="w-full py-3 text-slate-400 font-bold text-sm hover:text-red-500 transition-colors"
              >
                Disconnect Device
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
