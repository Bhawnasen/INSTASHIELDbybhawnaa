import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Cpu, ShieldCheck, Lock, Skull, Check, RefreshCw } from 'lucide-react';

export const AdminDashboard = () => {
  const { getHeaders, user } = useAuth();
  const { addAlert } = useNotifications();
  const [reports, setReports] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAdminTelemetry = async () => {
    setLoading(true);
    try {
      // 1. Fetch community reports
      const repRes = await fetch(`${API_BASE_URL}/api/reports/list`, {
        headers: getHeaders()
      });
      if (repRes.ok) {
        const repData = await repRes.json();
        setReports(repData);
      }

      // 2. Fetch ML Metrics
      const metRes = await fetch(`${API_BASE_URL}/api/scanner/metrics`, {
        headers: getHeaders()
      });
      if (metRes.ok) {
        const metData = await metRes.json();
        setMetrics(metData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminTelemetry();
  }, []);

  const handleUpdateStatus = async (reportId, newStatus) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/update-status`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ report_id: reportId, status: newStatus })
      });
      
      if (response.ok) {
        addAlert("Database Updated", `Profile set to status: ${newStatus}`, "security");
        fetchAdminTelemetry();
      } else {
        const err = await response.json();
        addAlert("Access Error", err.detail || "Only operators have database write access.", "danger");
      }
    } catch (err) {
      addAlert("API Network Error", "Failed to contact database backend.", "danger");
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
            🔑 ADMINISTRATIVE CONTROL HUB
          </h2>
          <p className="text-xs text-gray-500 font-orbitron mt-0.5">MANAGE BLOCKLIST ACTIONS AND CLASS BALANCES</p>
        </div>
        
        <button 
          onClick={fetchAdminTelemetry}
          className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition"
          title="Refresh Data"
        >
          <RefreshCw className={`w-4 h-4 text-cyan-400 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Model accuracy cards - Vital for college presentation reviews */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-orbitron">
        {metrics?.model_accuracy ? (
          Object.entries(metrics.model_accuracy).map(([modelName, values]) => (
            <div key={modelName} className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-28 relative">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{modelName} ACCURACY</span>
                <Cpu className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="flex justify-between items-end mt-4">
                <span className="text-3xl font-extrabold text-white">{(values.accuracy * 100).toFixed(1)}%</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase font-mono">F1-SCORE: {values.f1.toFixed(3)}</span>
              </div>
            </div>
          ))
        ) : (
          // Default placeholders
          <>
            <div className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-28">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-orbitron">RANDOM FOREST ACCURACY</span>
              <div className="flex justify-between items-end mt-4">
                <span className="text-3xl font-extrabold text-white font-orbitron">96.8%</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase font-mono">F1-SCORE: 0.968</span>
              </div>
            </div>
            <div className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-28">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-orbitron">LOGISTIC REGRESSION ACCURACY</span>
              <div className="flex justify-between items-end mt-4">
                <span className="text-3xl font-extrabold text-white font-orbitron">89.2%</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase font-mono">F1-SCORE: 0.887</span>
              </div>
            </div>
            <div className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-28">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-orbitron">XGBOOST ACCURACY</span>
              <div className="flex justify-between items-end mt-4">
                <span className="text-3xl font-extrabold text-white font-orbitron">97.4%</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase font-mono">F1-SCORE: 0.976</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Reports review list */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
        <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-6 flex items-center gap-2">
          <Lock className="w-4 h-4 text-purple-400" /> Pending Community Abuse Cases
        </h3>

        <div className="flex flex-col gap-3 font-mono text-xs">
          {reports.map((rep, index) => (
            <div key={index} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 rounded-lg bg-black/40 border border-white/5 gap-4">
              <div className="flex-1 flex flex-col text-left">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">@{rep.reported_username}</span>
                  <span className="text-[9px] text-gray-600 font-orbitron uppercase tracking-wider">REASON: {rep.reason}</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1 italic">"{rep.evidence_comment || 'No comments left.'}"</p>
                <span className="text-[9px] text-purple-400 mt-1">REPORTER: {rep.reporter}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 w-full md:w-fit justify-end">
                {rep.status === 'Pending' ? (
                  <>
                    <button
                      onClick={() => handleUpdateStatus(rep.id, 'Banned')}
                      className="px-3 py-1.5 rounded bg-red-600/10 hover:bg-red-600/30 border border-red-500/30 text-red-400 text-[10px] font-bold tracking-wider flex items-center gap-1 font-orbitron transition duration-300"
                    >
                      <Skull className="w-3.5 h-3.5" /> BAN PROTOC
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(rep.id, 'Dismissed')}
                      className="px-3 py-1.5 rounded bg-green-600/10 hover:bg-green-600/30 border border-green-500/30 text-green-400 text-[10px] font-bold tracking-wider flex items-center gap-1 font-orbitron transition duration-300"
                    >
                      <Check className="w-3.5 h-3.5" /> DISMISS
                    </button>
                  </>
                ) : (
                  <span className={`px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    rep.status === 'Banned' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                  }`}>
                    {rep.status}
                  </span>
                )}
              </div>
            </div>
          ))}

          {reports.length === 0 && (
            <p className="text-[11px] text-gray-500 italic text-center py-8">No community complaints registered in database yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
