import React from 'react';
import { 
  Home, 
  MapPin, 
  Navigation, 
  Activity, 
  Clock, 
  AlertTriangle, 
  BarChart3, 
  Watch, 
  User,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  demoMode: boolean;
  toggleDemoMode: (enabled: boolean) => void;
}

const menuItems = [
  { id: 'home', label: 'Home Dashboard', icon: Home },
  { id: 'location', label: 'Location & AQI', icon: MapPin },
  { id: 'travel', label: 'Travel Route Planner', icon: Navigation },
  { id: 'lung', label: 'Personal Lung Health', icon: Activity },
  { id: 'timeline', label: 'Exposure Timeline', icon: Clock },
  { id: 'alerts', label: 'Risk Alerts & Prevention', icon: AlertTriangle },
  { id: 'analytics', label: 'Public Health Analytics', icon: BarChart3 },
  { id: 'smartwatch', label: 'Smartwatch Connect', icon: Watch },
  { id: 'profile', label: 'Settings / Profile', icon: User },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, demoMode, toggleDemoMode }) => {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-slate-200"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 280 : 0, opacity: isOpen ? 1 : 0 }}
        className="fixed left-0 top-0 h-screen glass-card border-r border-white/20 z-40 overflow-hidden lg:relative lg:flex lg:flex-col"
      >
        <div className="p-8 flex items-center gap-3 border-b border-slate-100/50">
          <div className="w-12 h-12 bg-emerald-500 rounded-[18px] flex items-center justify-center shadow-lg shadow-emerald-200/50">
            <Activity className="text-white w-7 h-7" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-800">BreatheSafe</span>
        </div>

        <nav className="flex-1 overflow-y-auto p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[20px] text-sm font-bold transition-all duration-300 ${
                  isActive 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-[1.02]' 
                    : 'text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-md'
                }`}
              >
                <Icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-slate-100/50 space-y-4">
          <div className="p-5 bg-slate-900/5 backdrop-blur-sm rounded-[24px] border border-white/20">
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-2">System Status</p>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className={`w-2.5 h-2.5 rounded-full animate-ping absolute inset-0 ${demoMode ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                <div className={`w-2.5 h-2.5 rounded-full relative ${demoMode ? 'bg-amber-500' : 'bg-emerald-500'}`} />
              </div>
              <span className="text-xs font-bold text-slate-700 tracking-tight">
                {demoMode ? 'Demo Mode Active' : 'Cloud Sync Active'}
              </span>
            </div>
          </div>

          <button 
            onClick={() => toggleDemoMode(!demoMode)}
            className={`w-full py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 ${
              demoMode 
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
                : 'bg-slate-900 text-white shadow-lg shadow-slate-200'
            }`}
          >
            {demoMode ? 'Switch to Live' : 'Switch to Demo'}
          </button>
        </div>
      </motion.aside>
    </>
  );
};
