import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth, API_BASE_URL } from './AuthContext';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const { token, getHeaders } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activeAlerts, setActiveAlerts] = useState([]);

  const fetchNotifications = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/notifications/list`, {
        headers: getHeaders()
      });
      if (response.ok) {
        const data = await response.json();
        setNotifications(data);
        // Simulate reading count
        setUnreadCount(data.length);
      }
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000); // refresh every 15 seconds
    return () => clearInterval(interval);
  }, [token]);

  const addAlert = (title, message, type = 'info') => {
    const id = Date.now();
    const newAlert = { id, title, message, type };
    
    // Add to toast alerts
    setActiveAlerts((prev) => [...prev, newAlert]);
    
    // Auto-remove toast after 4s
    setTimeout(() => {
      setActiveAlerts((prev) => prev.filter(alert => alert.id !== id));
    }, 4500);

    // Save locally to display in center
    const newNotification = {
      id: String(id),
      title,
      message,
      type,
      created_at: 'Just now'
    };
    setNotifications(prev => [newNotification, ...prev]);
    setUnreadCount(prev => prev + 1);
  };

  const markAllRead = () => {
    setUnreadCount(0);
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, activeAlerts, addAlert, markAllRead, refreshNotifications: fetchNotifications }}>
      {children}
      
      {/* Floating Alert Popups Panel */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full">
        {activeAlerts.map(alert => (
          <div 
            key={alert.id} 
            className={`p-4 rounded-lg border glass-panel shadow-lg flex flex-col transition-all duration-300 transform translate-x-0 ${
              alert.type === 'danger' ? 'border-red-500/50 text-red-200' :
              alert.type === 'warning' ? 'border-yellow-500/50 text-yellow-200' :
              alert.type === 'security' ? 'border-purple-500/50 text-purple-200' :
              'border-cyan-500/50 text-cyan-200'
            }`}
          >
            <div className="flex justify-between items-center mb-1">
              <span className="font-orbitron font-bold text-xs uppercase tracking-wider flex items-center gap-1">
                {alert.type === 'danger' ? '🚨 THREAT LEVEL CRITICAL' :
                 alert.type === 'warning' ? '⚠️ WARNING DETECTED' :
                 alert.type === 'security' ? '🛡️ SECURITY TRIGGER' :
                 'ℹ️ SYSTEM NOTICE'}
              </span>
              <button 
                onClick={() => setActiveAlerts(prev => prev.filter(a => a.id !== alert.id))}
                className="text-gray-400 hover:text-white text-xs"
              >
                ✕
              </button>
            </div>
            <h4 className="font-bold text-sm">{alert.title}</h4>
            <p className="text-xs text-gray-300 mt-1">{alert.message}</p>
            <div className="w-full bg-gray-800 h-0.5 mt-2 overflow-hidden rounded">
              <div 
                className={`h-full animate-laser ${
                  alert.type === 'danger' ? 'bg-red-500' :
                  alert.type === 'warning' ? 'bg-yellow-500' :
                  alert.type === 'security' ? 'bg-purple-500' :
                  'bg-cyan-500'
                }`}
                style={{ animationDuration: '4.5s' }}
              />
            </div>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
