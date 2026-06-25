import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider, useNotifications } from './context/NotificationContext';
import ParticleBackground from './components/ParticleBackground';

// Pages imports
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProfileScanner from './pages/ProfileScanner';
import ReportPage from './pages/ReportPage';
import ParentMonitoring from './pages/ParentMonitoring';
import BotDetection from './pages/BotDetection';
import Cyberbullying from './pages/Cyberbullying';
import NotificationCenter from './pages/NotificationCenter';
import CommunityReports from './pages/CommunityReports';
import AdminDashboard from './pages/AdminDashboard';
import ChatbotPage from './pages/ChatbotPage';
import SettingsPage from './pages/SettingsPage';
import FloatingChatbot from './components/FloatingChatbot';

// Icon helpers
import { 
  ShieldAlert, LayoutDashboard, Search, Eye, Radio, 
  MessageSquare, HelpCircle, Settings, Shield, 
  Bell, LogOut, Lock, User, AlertOctagon, CheckCircle2,
  Sun, Moon
} from 'lucide-react';

const SidebarLink = ({ active, label, icon: Icon, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-orbitron text-sm font-semibold tracking-wider transition-all duration-300 ${
      active
        ? 'bg-gradient-to-r from-purple-600/35 to-cyan-500/10 border border-purple-500/50 text-cyan-300 shadow-neon'
        : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-cyan-400' : 'text-gray-400'}`} />
    <span className="hidden md:inline">{label}</span>
  </button>
);

const AppContent = () => {
  const { user, token, logout } = useAuth();
  const { unreadCount, notifications, markAllRead } = useNotifications();
  const [activePage, setActivePage] = useState('landing');
  const [showNotifications, setShowNotifications] = useState(false);
  const [scanReportData, setScanReportData] = useState(null); 
  const [darkMode, setDarkMode] = useState(true);

  // Sync dark mode class to document body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, [darkMode]);

  // If user is authenticated and is on landing/auth page, redirect to dashboard
  useEffect(() => {
    if (token && (activePage === 'landing' || activePage === 'auth')) {
      setActivePage('dashboard');
    } else if (!token && activePage !== 'landing') {
      setActivePage('landing');
    }
  }, [token]);

  const renderPage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage onEnter={() => token ? setActivePage('dashboard') : setActivePage('auth')} />;
      case 'auth':
        return <AuthPage onAuthSuccess={() => setActivePage('dashboard')} />;
      case 'dashboard':
        return <Dashboard onNavigate={setActivePage} />;
      case 'scanner':
        return (
          <ProfileScanner 
            onScanComplete={(report) => {
              setScanReportData(report);
              setActivePage('report');
            }} 
          />
        );
      case 'report':
        return <ReportPage report={scanReportData} onBackToScan={() => setActivePage('scanner')} />;
      case 'parent':
        return <ParentMonitoring />;
      case 'bot':
        return <BotDetection />;
      case 'cyberbullying':
        return <Cyberbullying />;
      case 'notifications':
        return <NotificationCenter />;
      case 'community':
        return <CommunityReports />;
      case 'admin':
        return <AdminDashboard />;
      case 'chatbot':
        return <ChatbotPage scanContext={scanReportData} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  };

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Dashboard';
      case 'scanner': return 'Profile Scanner';
      case 'report': return 'Scan Report';
      case 'bot': return 'Bot Analyzer';
      case 'cyberbullying': return 'Comment Scanner';
      case 'parent': return 'Parent Control';
      case 'community': return 'Report Abuse';
      case 'admin': return 'Admin Panel';
      case 'chatbot': return 'AI Help Chatbot';
      case 'settings': return 'Settings';
      case 'notifications': return 'System Alerts';
      default: return 'InstaShield AI';
    }
  };

  // Render Full Screen layouts for landing or auth
  if (activePage === 'landing' || activePage === 'auth') {
    return (
      <div className="min-h-screen relative w-full overflow-x-hidden transition-colors duration-300">
        <ParticleBackground />
        
        {/* Floating Topbar Theme Switcher for Landing/Auth */}
        <div className="absolute top-6 right-6 z-50">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex justify-center items-center hover:bg-white/10 transition text-gray-300"
          >
            {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-purple-400" />}
          </button>
        </div>

        {renderPage()}
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex w-full overflow-hidden transition-colors duration-300">
      <ParticleBackground />
      
      {/* Sidebar Layout */}
      <aside className="w-20 md:w-64 border-r border-white/10 bg-cyber-sidebar backdrop-blur-xl flex flex-col justify-between p-4 z-20 transition-all duration-300">
        <div className="flex flex-col gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2 px-2 py-3 cursor-pointer" onClick={() => setActivePage('dashboard')}>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 flex justify-center items-center shadow-neon">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="hidden md:inline font-orbitron font-extrabold text-base bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-wider">
              INSTASHIELD
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            <SidebarLink 
              active={activePage === 'dashboard'} 
              label="Dashboard" 
              icon={LayoutDashboard} 
              onClick={() => setActivePage('dashboard')} 
            />
            <SidebarLink 
              active={activePage === 'scanner' || activePage === 'report'} 
              label="Profile Scanner" 
              icon={Search} 
              onClick={() => setActivePage('scanner')} 
            />
            <SidebarLink 
              active={activePage === 'bot'} 
              label="Bot Analyzer" 
              icon={Radio} 
              onClick={() => setActivePage('bot')} 
            />
            <SidebarLink 
              active={activePage === 'cyberbullying'} 
              label="Comment Scanner" 
              icon={MessageSquare} 
              onClick={() => setActivePage('cyberbullying')} 
            />
            <SidebarLink 
              active={activePage === 'parent'} 
              label="Parent Control" 
              icon={Eye} 
              onClick={() => setActivePage('parent')} 
            />
            <SidebarLink 
              active={activePage === 'chatbot'} 
              label="AI Help Chatbot" 
              icon={HelpCircle} 
              onClick={() => setActivePage('chatbot')} 
            />
            <SidebarLink 
              active={activePage === 'community'} 
              label="Report Abuse" 
              icon={ShieldAlert} 
              onClick={() => setActivePage('community')} 
            />
            <SidebarLink 
              active={activePage === 'admin'} 
              label="Admin Panel" 
              icon={Lock} 
              onClick={() => setActivePage('admin')} 
            />
            <SidebarLink 
              active={activePage === 'settings'} 
              label="Settings" 
              icon={Settings} 
              onClick={() => setActivePage('settings')} 
            />
          </nav>
        </div>

        {/* User profile */}
        <div className="flex flex-col gap-3">
          <div className="hidden md:flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 font-orbitron">
            <div className="w-8 h-8 rounded-full bg-purple-600/50 flex justify-center items-center border border-purple-500">
              <User className="w-4 h-4 text-cyan-300" />
            </div>
            <div className="flex flex-col overflow-hidden text-left">
              <span className="text-xs text-cyber-heading font-bold truncate">{user?.username}</span>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">{user?.role}</span>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-white hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all font-orbitron text-sm font-semibold tracking-wider"
          >
            <LogOut className="w-5 h-5 text-red-400" />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden z-10">
        {/* Top Header Panel */}
        <header className="h-16 border-b border-white/10 bg-cyber-sidebar backdrop-blur-xl px-6 flex justify-between items-center z-30">
          {/* Left Title / Breadcrumb */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-orbitron font-extrabold uppercase tracking-widest text-cyan-400 glow-cyan">
              {getPageTitle()}
            </span>
            <span className="text-xs px-2 py-0.5 rounded border border-green-500/30 bg-green-500/10 text-green-400 font-bold tracking-wider animate-pulse flex items-center gap-1 font-orbitron">
              <CheckCircle2 className="w-3 h-3" /> SYSTEM ONLINE
            </span>
          </div>

          {/* Right Header Operations */}
          <div className="flex items-center gap-4">
            {/* Quick stats overlay */}
            <div className="hidden lg:flex items-center gap-6 text-xs font-orbitron text-gray-500 border-r border-white/10 pr-6">
              <div>
                Status: <span className="text-cyan-300 font-bold">Running</span>
              </div>
              <div>
                AI Models: <span className="text-purple-300 font-bold">3 Active</span>
              </div>
            </div>

            {/* Dark/Light Mode Toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex justify-center items-center hover:bg-white/10 transition text-gray-300"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-purple-400" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  markAllRead();
                }}
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex justify-center items-center hover:bg-white/10 transition relative"
              >
                <Bell className="w-5 h-5 text-gray-300" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 text-[10px] text-white flex justify-center items-center font-bold font-orbitron animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown Box */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 rounded-xl border border-white/10 bg-slate-950/95 backdrop-blur-2xl shadow-neon p-4 flex flex-col gap-3 z-50">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="font-orbitron font-bold text-xs text-white tracking-widest">LIVE ALERTS</span>
                    <button 
                      onClick={() => setActivePage('notifications')}
                      className="text-[10px] text-cyan-400 hover:underline font-bold"
                    >
                      VIEW ALL
                    </button>
                  </div>
                  <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto">
                    {notifications.slice(0, 4).map((note, index) => (
                      <div 
                        key={index}
                        className={`p-2.5 rounded-lg border flex gap-2 ${
                          note.type === 'danger' ? 'bg-red-500/5 border-red-500/20 text-red-200' :
                          note.type === 'warning' ? 'bg-yellow-500/5 border-yellow-500/20 text-yellow-200' :
                          note.type === 'security' ? 'bg-purple-500/5 border-purple-500/20 text-purple-200' :
                          'bg-cyan-500/5 border-cyan-500/20 text-cyan-200'
                        }`}
                      >
                        <AlertOctagon className="w-4 h-4 mt-0.5 shrink-0" />
                        <div className="flex flex-col overflow-hidden text-left">
                          <span className="text-[11px] font-bold font-orbitron">{note.title}</span>
                          <span className="text-[10px] text-gray-400 truncate mt-0.5">{note.message}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Inner Panel Viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto w-full h-full">
            {renderPage()}
          </div>
        </main>
      </div>

      {/* Floating AI Chatbot Assistant */}
      <FloatingChatbot scanContext={scanReportData} />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
}
