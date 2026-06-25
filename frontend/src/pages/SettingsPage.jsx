import React, { useState } from 'react';
import { useNotifications } from '../context/NotificationContext';
import { Settings, ShieldCheck, Database, Save } from 'lucide-react';

export const SettingsPage = () => {
  const { addAlert } = useNotifications();
  const [botSensitivity, setBotSensitivity] = useState(75);
  const [nlpThreshold, setNlpThreshold] = useState(30);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoBan, setAutoBan] = useState(false);
  const [mongoUri, setMongoUri] = useState('');

  const handleSaveSettings = (e) => {
    e.preventDefault();
    addAlert("Settings Saved", "Cyber firewall parameters adjusted successfully.", "security");
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
          ⚙️ FIREWALL CONFIGURATION
        </h2>
        <p className="text-xs text-gray-500 font-orbitron mt-0.5">FINE-TUNE CLASSIFIER RESOLUTIONS AND GATEWAY CONNECTIONS</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Form */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left relative">
            <div className="matrix-line" />
            
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase flex items-center gap-2">
              <Settings className="w-4 h-4 text-cyan-400" /> Threshold Parameters
            </h3>

            <form onSubmit={handleSaveSettings} className="flex flex-col gap-6 font-orbitron mt-2">
              {/* Bot Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Bot Detection Bias</label>
                  <span className="text-white font-bold">{botSensitivity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={botSensitivity}
                  onChange={(e) => setBotSensitivity(e.target.value)}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[8px] text-gray-500">Determines feature threshold levels. Higher values require absolute evidence.</span>
              </div>

              {/* NLP Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">NLP Toxicity Filter</label>
                  <span className="text-white font-bold">{nlpThreshold}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={nlpThreshold}
                  onChange={(e) => setNlpThreshold(e.target.value)}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-400"
                />
                <span className="text-[8px] text-gray-500">Minimum comment toxicity rating needed to trigger a cyberbullying warning flag.</span>
              </div>

              {/* Toggles */}
              <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-xs text-white font-bold uppercase tracking-wider">Auto-Dispatch Warnings</span>
                    <span className="text-[8px] text-gray-500 font-inter">Triggers instant push-alarm notifications on suspicious accounts.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="w-4 h-4 accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-xs text-white font-bold uppercase tracking-wider">InstaBan Autopilots</span>
                    <span className="text-[8px] text-gray-500 font-inter">Instantly blacklists profiles that score &gt; 95% fake probability.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoBan}
                    onChange={(e) => setAutoBan(e.target.checked)}
                    className="w-4 h-4 accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-widest shadow-neon hover:opacity-90 transition flex justify-center items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> ADJUST PARAMETERS
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - DB status details */}
        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left">
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-400" /> Database Registry
            </h3>
            
            <div className="flex flex-col gap-4 font-mono text-xs">
              <div className="p-3.5 rounded bg-black/40 border border-white/5 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span>STORAGE MODE:</span>
                  <span className="text-green-400 font-bold tracking-wider animate-pulse flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> LOCAL JSON DB
                  </span>
                </div>
                <span className="text-[8px] text-gray-500">File-based persistence fallback located in backend/data/db.json.</span>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">MongoDB Connection Link</label>
                <input
                  type="text"
                  placeholder="mongodb://localhost:27017/db"
                  value={mongoUri}
                  onChange={(e) => setMongoUri(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded px-2.5 py-2 text-[10px] text-white focus:outline-none focus:border-cyan-500/50 transition"
                />
                <button
                  type="button"
                  onClick={() => addAlert("MongoDB Connect Configured", "Restart FastAPI server to load the new Mongo provider.", "security")}
                  className="py-2 rounded bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-400 text-[10px] font-bold font-orbitron tracking-widest transition duration-300 mt-1"
                >
                  SAVE MONGO CREDENTIALS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage;
