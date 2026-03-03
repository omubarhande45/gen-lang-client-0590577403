import React from 'react';
import { Search, MapPin, Wind, Activity, Navigation, Info, AlertTriangle, ShieldCheck, Droplets, CheckCircle2, BarChart3, User, Clock, Watch } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Markdown from 'react-markdown';
import { getAQIData, getShortestAQIPath, analyzeLungHealth, getPublicHealthAnalytics, setDemoMode } from './services/aqiService';
import { AQIData, AQIRoute, ExposureRecord, LungHealthProfile, LungHealthReport as LungHealthReportType, PublicAnalytics } from './types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AQIMap } from './components/AQIMap';
import { LungVisual } from './components/LungVisual';
import { PublicHealth } from './components/PublicHealth';
import { Sidebar } from './components/Sidebar';
import { HomeDashboard } from './pages/HomeDashboard';
import { LocationAQI } from './pages/LocationAQI';
import { TravelPlanner } from './pages/TravelPlanner';
import { LungHealthPage } from './pages/LungHealthPage';
import { ExposureTimelinePage } from './pages/ExposureTimelinePage';
import { RiskAlerts } from './pages/RiskAlerts';
import { PublicAnalyticsPage } from './pages/PublicAnalyticsPage';
import { SmartwatchPage } from './pages/SmartwatchPage';
import { ProfileSettings } from './pages/ProfileSettings';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [activeTab, setActiveTab] = React.useState('home');
  const [location, setLocation] = React.useState('Nagpur, Maharashtra');
  const [aqiData, setAqiData] = React.useState<AQIData | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isQuotaExhausted, setIsQuotaExhausted] = React.useState(false);
  const [demoMode, setDemoModeState] = React.useState(false);

  // Travel state
  const [from, setFrom] = React.useState('');
  const [to, setTo] = React.useState('');
  const [route, setRoute] = React.useState<AQIRoute | null>(null);
  const [routeLoading, setRouteLoading] = React.useState(false);

  // Lung Health state
  const [lungReport, setLungReport] = React.useState<LungHealthReportType | null>(null);
  const [lungLoading, setLungLoading] = React.useState(false);

  // Exposure History state
  const [exposureHistory, setExposureHistory] = React.useState<ExposureRecord[]>([]);

  // Public Analytics state
  const [publicAnalytics, setPublicAnalytics] = React.useState<PublicAnalytics | null>(null);

  // User Profile state
  const [userProfile, setUserProfile] = React.useState({
    name: 'John Doe',
    age: '25-34',
    condition: 'None',
    activity: 'Moderate'
  });

  const toggleDemoMode = (enabled: boolean) => {
    setDemoModeState(enabled);
    setDemoMode(enabled);
    setIsQuotaExhausted(false);
    setError(null);
    fetchAQI(location);
  };

  const handleQuotaError = () => {
    setIsQuotaExhausted(true);
    setError('API Quota Exhausted. You can switch to Demo Mode to explore the UI or connect your own API key.');
  };

  const openKeySelection = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      // After opening, we assume success and reset state to let user retry
      setIsQuotaExhausted(false);
      setError(null);
      fetchAQI(location);
    } catch (err) {
      console.error('Failed to open key selection:', err);
    }
  };

  const fetchAQI = async (loc: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAQIData(loc, { age: userProfile.age, condition: userProfile.condition });
      setAqiData(data);
      setLocation(loc);

      // Set public analytics from merged data
      if (data.publicAnalytics) {
        setPublicAnalytics(data.publicAnalytics);
      }

      // Track exposure locally
      const newRecord: ExposureRecord = {
        date: new Date().toISOString(),
        aqi: data.aqi,
        location: data.location
      };
      const savedHistory = localStorage.getItem('exposure_history');
      const history = savedHistory ? JSON.parse(savedHistory) : [];
      const updatedHistory = [newRecord, ...history].slice(0, 30);
      setExposureHistory(updatedHistory);
      localStorage.setItem('exposure_history', JSON.stringify(updatedHistory));
    } catch (err: any) {
      if (err.message === 'QUOTA_EXHAUSTED') {
        // If it's the first load and we hit quota, maybe auto-enable demo mode
        // but let's stick to the manual choice for now to be transparent, 
        // just make it very easy.
        handleQuotaError();
      } else {
        setError('Failed to fetch AQI data. Please try again.');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRoute = async () => {
    if (!from || !to) return;
    setRouteLoading(true);
    try {
      const data = await getShortestAQIPath(from, to);
      setRoute(data);
    } catch (err: any) {
      if (err.message === 'QUOTA_EXHAUSTED') handleQuotaError();
      console.error(err);
    } finally {
      setRouteLoading(false);
    }
  };

  const handleLungAnalysis = async (profile: LungHealthProfile) => {
    if (!aqiData) return;
    setLungLoading(true);
    try {
      const report = await analyzeLungHealth(profile, aqiData.aqi);
      setLungReport(report);
    } catch (err: any) {
      if (err.message === 'QUOTA_EXHAUSTED') handleQuotaError();
      console.error(err);
    } finally {
      setLungLoading(false);
    }
  };

  React.useEffect(() => {
    // Load exposure history from localStorage
    const savedHistory = localStorage.getItem('exposure_history');
    if (savedHistory) {
      setExposureHistory(JSON.parse(savedHistory));
    }

    // Debounce initial fetch and profile changes
    const timer = setTimeout(() => {
      fetchAQI(location);
    }, 500);

    return () => clearTimeout(timer);
  }, [userProfile.age, userProfile.condition]);

  const renderContent = () => {
    if (!aqiData && loading) return null;

    switch (activeTab) {
      case 'home':
        return aqiData ? <HomeDashboard aqiData={aqiData} exposureHistory={exposureHistory} /> : null;
      case 'location':
        return <LocationAQI aqiData={aqiData} fetchAQI={fetchAQI} />;
      case 'travel':
        return (
          <TravelPlanner 
            from={from} setFrom={setFrom} 
            to={to} setTo={setTo} 
            route={route} routeLoading={routeLoading} 
            fetchRoute={fetchRoute} 
          />
        );
      case 'lung':
        return (
          <LungHealthPage 
            handleLungAnalysis={handleLungAnalysis} 
            lungLoading={lungLoading} 
            lungReport={lungReport} 
          />
        );
      case 'timeline':
        return <ExposureTimelinePage exposureHistory={exposureHistory} location={location} />;
      case 'alerts':
        return <RiskAlerts aqiData={aqiData} />;
      case 'analytics':
        return (
          <PublicAnalyticsPage 
            publicAnalytics={publicAnalytics} 
            aqiData={aqiData} 
            location={location} 
          />
        );
      case 'smartwatch':
        return <SmartwatchPage aqi={aqiData?.aqi || 0} />;
      case 'profile':
        return <ProfileSettings userProfile={userProfile} setUserProfile={setUserProfile} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-100 flex flex-col lg:flex-row relative overflow-hidden">
      {/* Atmospheric Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-100/40 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-blue-100/30 blur-[100px] rounded-full" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] bg-indigo-50/40 blur-[140px] rounded-full" />
      </div>

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        demoMode={demoMode} 
        toggleDemoMode={toggleDemoMode} 
      />
      
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-h-screen relative z-10">
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={cn(
                "mb-8 p-6 rounded-[32px] border flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl",
                isQuotaExhausted 
                  ? "bg-rose-500/10 border-rose-500/20 text-rose-900" 
                  : "bg-amber-500/10 border-amber-500/20 text-amber-900"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "p-3 rounded-2xl",
                  isQuotaExhausted ? "bg-rose-500 text-white" : "bg-amber-500 text-white"
                )}>
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black tracking-tight text-lg">
                    {isQuotaExhausted ? "API Quota Exceeded" : "System Notice"}
                  </h4>
                  <p className="text-sm font-bold opacity-80">{error}</p>
                </div>
              </div>
              
              {isQuotaExhausted ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button 
                    onClick={() => toggleDemoMode(true)}
                    className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-lg hover:bg-slate-800 transition-all active:scale-95"
                  >
                    Try Demo Mode
                  </button>
                  <button 
                    onClick={openKeySelection}
                    className="px-8 py-3 bg-rose-500 text-white rounded-2xl font-black text-sm shadow-lg shadow-rose-500/30 hover:bg-rose-600 transition-all active:scale-95 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Connect Paid API Key
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => fetchAQI(location)}
                  className="px-8 py-3 bg-amber-500 text-white rounded-2xl font-black text-sm shadow-lg shadow-amber-500/30 hover:bg-amber-600 transition-all active:scale-95"
                >
                  Retry Connection
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="space-y-1">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 capitalize leading-none">
              {activeTab.replace('-', ' ')}
            </h2>
            <p className="text-slate-500 font-medium tracking-tight">Welcome back. Here's your health overview.</p>
          </div>
          <div className="flex items-center gap-3">
            {demoMode && (
              <button 
                onClick={() => toggleDemoMode(false)}
                className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl flex items-center gap-2 hover:bg-slate-800 transition-all"
              >
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-widest">Demo Mode Active</span>
              </button>
            )}
            <div className="hidden md:flex items-center gap-2 px-5 py-2.5 glass-card rounded-2xl">
              <MapPin className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-bold text-slate-700 tracking-tight">{location}</span>
            </div>
            <div className="px-5 py-2.5 glass-card rounded-2xl flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Live Analysis</span>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {loading && !aqiData ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-40"
            >
              <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
              <p className="mt-4 text-slate-500 font-medium">Synchronizing health data...</p>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
