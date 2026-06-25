import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Shield, Search, Users, AlertTriangle, CheckCircle, RefreshCw, Activity, Sparkles } from 'lucide-react';

const StatCard = ({ title, value, label, icon: Icon, colorClass }) => {
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value) || 0;
    if (end === 0) return;
    const duration = 1000;
    const increment = Math.ceil(end / (duration / 16));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayVal(end);
        clearInterval(timer);
      } else {
        setDisplayVal(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="p-6 rounded-2xl glass-panel border border-white/5 relative overflow-hidden flex flex-col justify-between h-36 hover:border-cyan-500/20 transition-all duration-300">
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/5 blur-2xl -z-10" />
      <div className="flex justify-between items-start">
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-orbitron font-bold uppercase tracking-wider text-gray-500">{title}</span>
          <span className="text-3xl font-orbitron font-bold mt-1 text-white tracking-tight">{displayVal}</span>
        </div>
        <div className={`w-10 h-10 rounded-lg flex justify-center items-center ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <span className="text-[10px] text-left text-gray-400 font-mono tracking-wider">{label}</span>
    </div>
  );
};

export const Dashboard = ({ onNavigate }) => {
  const { getHeaders } = useAuth();
  const { addAlert } = useNotifications();
  const [stats, setStats] = useState(null);
  const [quickSearch, setQuickSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchDashboardStats = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/stats/dashboard`, {
        headers: getHeaders()
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      } else {
        addAlert("Fetch Failed", "Failed to retrieve telemetry data.", "danger");
      }
    } catch (err) {
      addAlert("Server Offline", "Cannot connect to core system API.", "danger");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const handleQuickScan = (e) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    onNavigate('scanner');
    // Save to session storage for Scanner component to pick up
    sessionStorage.setItem('instashield_pending_scan', quickSearch.trim());
  };

  // Chart Mocks
  const lineData = [
    { name: 'Mon', scans: 12, threat: 3 },
    { name: 'Tue', scans: 19, threat: 5 },
    { name: 'Wed', scans: 15, threat: 2 },
    { name: 'Thu', scans: 25, threat: 8 },
    { name: 'Fri', scans: 32, threat: 12 },
    { name: 'Sat', scans: 22, threat: 6 },
    { name: 'Sun', scans: 38, threat: 14 }
  ];

  const pieData = [
    { name: 'Safe', value: stats?.counters?.real_profiles || 90 },
    { name: 'Suspicious', value: stats?.counters?.suspicious_accounts || 15 },
    { name: 'Fake / Bot', value: stats?.counters?.fake_detected || 37 }
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="flex flex-col gap-8 font-inter">
      {/* Search and Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div className="text-left">
          <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
            🛡️ SECURITY TELEMETRY
          </h2>
          <p className="text-xs text-gray-500 font-orbitron mt-0.5">INSTASHIELD GLOBAL NETWORK CONTROL</p>
        </div>

        {/* Quick Scan Input */}
        <form onSubmit={handleQuickScan} className="flex gap-2 w-full md:w-fit font-orbitron">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="QUICK DISPATCH SCAN (@username)..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-wider border border-white/10 shadow-neon whitespace-nowrap hover:scale-105 transition"
          >
            SCAN NOW
          </button>
        </form>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="TOTAL SCAN AUDITS"
          value={stats?.counters?.total_scanned || 142}
          label="RUNNING PROFILE SCRIPTS"
          icon={Activity}
          colorClass="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
        />
        <StatCard
          title="BLOCKED BOT PROFILES"
          value={stats?.counters?.fake_detected || 37}
          label="THREAT CLASSIFICATIONS"
          icon={AlertTriangle}
          colorClass="bg-pink-500/10 text-pink-400 border border-pink-500/20"
        />
        <StatCard
          title="AUDITED ORGANIC USERLIST"
          value={stats?.counters?.real_profiles || 90}
          label="VERIFIED SECURE RATINGS"
          icon={CheckCircle}
          colorClass="bg-green-500/10 text-green-400 border border-green-500/20"
        />
        <StatCard
          title="THREAT ALERTS INBOX"
          value={stats?.counters?.threat_alerts || 52}
          label="PENDING ADMINISTRATIVE SIGN-OFFS"
          icon={Shield}
          colorClass="bg-purple-500/10 text-purple-400 border border-purple-500/20"
        />
      </div>

      {/* Main Charts & Feed Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart Grid - 2 cols */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">Weekly Scan Velocity</h3>
              <p className="text-[10px] text-gray-500 font-orbitron mt-0.5">METRIC LOGS OVER 7-DAY INTERVAL</p>
            </div>
            <button 
              onClick={fetchDashboardStats} 
              className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition"
              title="Refresh Stats"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-gray-400 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData}>
                <defs>
                  <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorThreat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: 10, fontFamily: 'Orbitron' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: 10, fontFamily: 'Orbitron' }} />
                <Tooltip contentStyle={{ backgroundColor: '#090816', borderColor: '#ffffff10', color: '#fff', fontSize: 10 }} />
                <Area type="monotone" dataKey="scans" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorScans)" strokeWidth={2} />
                <Area type="monotone" dataKey="threat" stroke="#ec4899" fillOpacity={1} fill="url(#colorThreat)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart Grid - 1 col */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left justify-between">
          <div>
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">Threat Ratio Allocation</h3>
            <p className="text-[10px] text-gray-500 font-orbitron mt-0.5">CURRENT DATABASE PROFILE ALLOCATION</p>
          </div>

          <div className="h-44 w-full flex justify-center items-center my-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#090816', borderColor: '#ffffff10', color: '#fff', fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Legends */}
          <div className="flex justify-around gap-2 font-orbitron text-[9px] border-t border-white/5 pt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded bg-green-500" />
              <span className="text-gray-400">SAFE ({stats?.counters?.real_profiles || 90})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded bg-yellow-500" />
              <span className="text-gray-400">SUSP ({stats?.counters?.suspicious_accounts || 15})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded bg-pink-500" />
              <span className="text-gray-400">BOT ({stats?.counters?.fake_detected || 37})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Feed Audit Ticker */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="w-4 h-4 text-cyan-400" />
          <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">Live Security Feed Ticker</h3>
        </div>

        <div className="flex flex-col gap-3 font-mono text-xs">
          {stats?.recent_feed?.map((feed, index) => (
            <div key={index} className="flex flex-col md:flex-row justify-between items-start md:items-center p-3 rounded-lg bg-black/40 border border-white/5 gap-2 hover:border-purple-500/20 transition duration-300">
              <div className="flex items-center gap-3">
                <span className="text-purple-400 font-bold font-orbitron">&gt; SCAN_COMPLETE</span>
                <span className="text-white font-bold">@{feed.username}</span>
              </div>
              <div className="flex items-center gap-4 w-full md:w-fit justify-between md:justify-end">
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-orbitron uppercase tracking-widest ${
                  feed.risk_level === 'Safe' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
                  feed.risk_level === 'Suspicious' ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400' :
                  'bg-red-500/10 border border-red-500/30 text-red-400'
                }`}>
                  {feed.risk_level}
                </span>
                <span className="text-[10px] text-gray-500 font-orbitron">CONFIDENCE: {feed.trust_score}%</span>
                <span className="text-[10px] text-gray-600">{feed.created_at || 'Just now'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
