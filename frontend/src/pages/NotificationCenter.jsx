import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import { Bell, AlertTriangle, ShieldCheck, Info, ShieldAlert } from 'lucide-react';

export const NotificationCenter = () => {
  const { notifications, markAllRead } = useNotifications();

  // Mark read on load
  React.useEffect(() => {
    markAllRead();
  }, []);

  const getNoteIcon = (type) => {
    switch (type) {
      case 'danger': return <AlertTriangle className="w-5 h-5 text-pink-400" />;
      case 'warning': return <ShieldAlert className="w-5 h-5 text-yellow-400" />;
      case 'security': return <ShieldCheck className="w-5 h-5 text-purple-400" />;
      default: return <Info className="w-5 h-5 text-cyan-400" />;
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'danger': return 'border-red-500/20 bg-red-500/5 text-red-200';
      case 'warning': return 'border-yellow-500/20 bg-yellow-500/5 text-yellow-200';
      case 'security': return 'border-purple-500/20 bg-purple-500/5 text-purple-200';
      default: return 'border-cyan-500/20 bg-cyan-500/5 text-cyan-200';
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
            🔔 THREAT ALERTS CENTER
          </h2>
          <p className="text-xs text-gray-500 font-orbitron mt-0.5">CHRONOLOGICAL THREAT DETECTIONS AND CYBER SHIELD LOGS</p>
        </div>
        
        <div className="font-orbitron text-[10px] text-gray-500 uppercase tracking-widest font-semibold border border-white/10 px-3 py-1.5 rounded bg-black/40">
          LOGS ACTIVE
        </div>
      </div>

      {/* Notifications logs list */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4">
        <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-2 flex items-center gap-2">
          <Bell className="w-4 h-4 text-cyan-400" /> Active Alert Stream
        </h3>

        <div className="flex flex-col gap-3 font-mono text-xs">
          {notifications.map((note, index) => (
            <div 
              key={index} 
              className={`p-4 rounded-xl border flex gap-4 items-start ${getBorderColor(note.type)}`}
            >
              <div className="mt-0.5 shrink-0">
                {getNoteIcon(note.type)}
              </div>
              <div className="flex-1 flex flex-col gap-1 text-left">
                <div className="flex justify-between items-center">
                  <span className="font-orbitron font-bold text-[11px] uppercase tracking-widest text-white">{note.title}</span>
                  <span className="text-[9px] text-gray-500 font-orbitron font-semibold">{note.created_at || 'Just now'}</span>
                </div>
                <p className="text-[11px] text-gray-400 font-inter leading-relaxed mt-1">{note.message}</p>
              </div>
            </div>
          ))}

          {notifications.length === 0 && (
            <p className="text-[11px] text-gray-500 italic text-center py-12">No notifications found in current session memory.</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default NotificationCenter;
