import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Plus, Users, ShieldAlert, CheckCircle, Clock } from 'lucide-react';

export const ParentMonitoring = () => {
  const { getHeaders } = useAuth();
  const { addAlert } = useNotifications();
  const [childUsername, setChildUsername] = useState('');
  const [childrenList, setChildrenList] = useState([]);
  const [childLogs, setChildLogs] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchParentData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/parent/child-logs`, {
        headers: getHeaders()
      });
      if (response.ok) {
        const data = await response.json();
        setChildrenList(data.children);
        setChildLogs(data.logs);
        if (data.children.length > 0 && !selectedChild) {
          setSelectedChild(data.children[0].child_username);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchParentData();
  }, []);

  const handleAddChild = async (e) => {
    e.preventDefault();
    if (!childUsername.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/parent/add-child`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ child_username: childUsername.trim().replace('@', '') })
      });
      const data = await response.json();
      if (response.ok) {
        addAlert("Guard Activated", `Linked @${childUsername} to monitor deck.`, "security");
        setChildUsername('');
        fetchParentData();
      } else {
        addAlert("Sync Failed", data.detail || "Unable to register child.", "danger");
      }
    } catch (err) {
      addAlert("API Network Error", "Failed to contact safety system.", "danger");
    } finally {
      setLoading(false);
    }
  };

  // Get active logs for selected child
  const activeChildLog = childLogs.find(log => log.child_username === selectedChild);

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
          🛡️ PARENTAL MONITORING SUITE
        </h2>
        <p className="text-xs text-gray-500 font-orbitron mt-0.5">FAMILY SOCIAL SAFETY AND HARASSMENT MONITOR</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Children List & Add Form */}
        <div className="flex flex-col gap-6">
          {/* Add Child Hook */}
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left">
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">Link Child Handle</h3>
            <p className="text-xs text-gray-400">Initialize real-time comment and direct message scanning triggers:</p>
            
            <form onSubmit={handleAddChild} className="flex gap-2 font-orbitron mt-2">
              <input
                type="text"
                required
                placeholder="child_instagram_id"
                value={childUsername}
                onChange={(e) => setChildUsername(e.target.value)}
                className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono"
              />
              <button
                type="submit"
                disabled={loading}
                className="p-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs hover:scale-105 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Children List */}
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left">
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">Protected Profiles</h3>
            <div className="flex flex-col gap-2 font-orbitron">
              {childrenList.map((child, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedChild(child.child_username)}
                  className={`w-full p-3 rounded-lg border flex items-center justify-between text-xs transition duration-300 ${
                    selectedChild === child.child_username
                      ? 'bg-purple-600/35 border-purple-500/50 text-cyan-300 shadow-neon'
                      : 'bg-black/40 border-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className="font-bold">@{child.child_username}</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 font-bold border border-green-500/20">
                    {child.status}
                  </span>
                </button>
              ))}
              
              {childrenList.length === 0 && (
                <p className="text-[10px] text-gray-500 font-mono italic text-center py-4">No accounts linked yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Logs and Alerts */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {selectedChild ? (
            <div className="flex flex-col gap-6">
              {/* Child Stats */}
              <div className="grid grid-cols-3 gap-4 font-orbitron">
                <div className="p-4 rounded-xl bg-black/50 border border-white/5 flex flex-col">
                  <span className="text-[8px] text-gray-500">COMMENTS SCREENED</span>
                  <span className="text-xl font-bold text-cyan-400 mt-1">{activeChildLog?.stats?.scanned_comments || 0}</span>
                </div>
                <div className="p-4 rounded-xl bg-black/50 border border-white/5 flex flex-col">
                  <span className="text-[8px] text-gray-500">BLOCKED BOT REQUESTS</span>
                  <span className="text-xl font-bold text-pink-400 mt-1">{activeChildLog?.stats?.blocked_bots || 0}</span>
                </div>
                <div className="p-4 rounded-xl bg-black/50 border border-white/5 flex flex-col">
                  <span className="text-[8px] text-gray-500">TOXICITY NOTIFICATIONS</span>
                  <span className="text-xl font-bold text-yellow-400 mt-1">{activeChildLog?.stats?.toxicity_alerts || 0}</span>
                </div>
              </div>

              {/* Log Timeline */}
              <div className="p-6 rounded-2xl glass-panel border border-white/5 text-left">
                <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-6 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" /> Active Security Log Timeline
                </h3>

                <div className="flex flex-col gap-4 font-mono text-xs">
                  {activeChildLog?.activities?.map((act, index) => (
                    <div key={index} className="flex gap-4 p-3.5 rounded-lg bg-black/40 border border-white/5 items-start">
                      <div className="mt-0.5">
                        {act.type === 'danger' ? (
                          <ShieldAlert className="w-4.5 h-4.5 text-red-500" />
                        ) : act.type === 'warning' ? (
                          <ShieldAlert className="w-4.5 h-4.5 text-yellow-500" />
                        ) : (
                          <CheckCircle className="w-4.5 h-4.5 text-cyan-500" />
                        )}
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <p className="text-gray-300 leading-relaxed">{act.event}</p>
                        <span className="text-[9px] text-gray-600 font-orbitron">{act.time}</span>
                      </div>
                    </div>
                  ))}
                  
                  {!activeChildLog?.activities && (
                    <p className="text-[10px] text-gray-500 font-mono italic text-center py-4">No recent security events registered.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 rounded-2xl glass-panel border border-white/5 text-center flex flex-col justify-center items-center h-[50vh] font-orbitron">
              <ShieldAlert className="w-12 h-12 text-gray-500 animate-pulse mb-3" />
              <p className="text-xs text-gray-500 font-inter">No children loaded. Link a profile on the left panel to begin monitoring.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ParentMonitoring;
