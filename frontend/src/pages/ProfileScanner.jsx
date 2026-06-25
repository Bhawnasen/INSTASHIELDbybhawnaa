import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import CyberMatrixLoader from '../components/CyberMatrixLoader';
import { Search, Terminal, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

export const ProfileScanner = ({ onScanComplete }) => {
  const { getHeaders } = useAuth();
  const { addAlert } = useNotifications();
  const [username, setUsername] = useState('');
  const [modelName, setModelName] = useState('Random Forest');
  const [scanning, setScanning] = useState(false);

  // Check if there is a pending scan from quick search
  useEffect(() => {
    const pendingScan = sessionStorage.getItem('instashield_pending_scan');
    if (pendingScan) {
      setUsername(pendingScan);
      sessionStorage.removeItem('instashield_pending_scan');
    }
  }, []);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      addAlert("Validation Error", "Target username cannot be empty.", "warning");
      return;
    }
    
    setScanning(true);
    
    // Simulate terminal delay and show Matrix Rain Loader
    setTimeout(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/scanner/scan`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({
            username: username.trim().replace('@', ''),
            model_name: modelName
          })
        });

        const data = await response.json();
        if (response.ok) {
          addAlert("Analysis Complete", `@${username} scanning finished. Generating report...`, "info");
          onScanComplete(data);
        } else {
          addAlert("Scan Failed", data.detail || "Unable to parse profile metadata.", "danger");
        }
      } catch (err) {
        addAlert("Network Interruption", "Failed to connect to ML model backend.", "danger");
      } finally {
        setScanning(false);
      }
    }, 3200);
  };

  // Quick select autofills for demonstration
  const handleAutofill = (filledName, model = 'Random Forest') => {
    setUsername(filledName);
    setModelName(model);
    addAlert("Macro Loaded", `Demo profile @${filledName} ready to audit.`, "security");
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {scanning && <CyberMatrixLoader title="DECRYPTING TARGET INSTAGRAM METADATA" duration={3000} />}

      {/* Title */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
          🔍 INSTAGRAM PROFILE SCANNER
        </h2>
        <p className="text-xs text-gray-500 font-orbitron mt-0.5">RUN MACHINE LEARNING CLASSIFIERS ON SOCIAL METADATA</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Terminal Form */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Cyber Terminal Panel */}
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-6 relative">
            <div className="matrix-line" />
            
            {/* Terminal Title Bar */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-orbitron font-bold text-xs text-cyan-400">
                <Terminal className="w-4 h-4" />
                <span>TERMINAL_SESSION://INSTASHIELD_V1</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleScan} className="flex flex-col gap-5 font-orbitron">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Username Input */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Target Handle</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. travel_blogger"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono"
                    />
                  </div>
                </div>

                {/* Model Selection */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Classifier Engine</label>
                  <select
                    value={modelName}
                    onChange={(e) => setModelName(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition font-mono"
                  >
                    <option value="Random Forest">Random Forest Classifier (Ensemble)</option>
                    <option value="Logistic Regression">Logistic Regression Classifier (Linear)</option>
                    <option value="XGBoost">XGBoost Classifier (Gradient Boosting)</option>
                  </select>
                </div>
              </div>

              {/* Console logs */}
              <div className="p-4 rounded-lg bg-black/60 border border-white/5 font-mono text-[10px] text-gray-400 flex flex-col gap-1 h-36 overflow-y-auto">
                <p className="text-cyan-400">&gt; SYSTEM STATUS: READY</p>
                <p>&gt; ACTIVE_PORTS: 8000 (FASTAPI REST API)</p>
                <p>&gt; CLASSIFIERS LOADED: RandomForestClassifier, LogisticRegression, XGBClassifier</p>
                <p>&gt; DIRECTORY_TARGET: C:\Users\bhavn\.gemini\antigravity\scratch\instashield-ai</p>
                {username && <p className="text-purple-400">&gt; TARGET_LOADED: @{username.replace('@', '')}</p>}
                {username && <p className="text-purple-400">&gt; DISPATCHING MODEL: {modelName}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={scanning}
                className="w-full py-4 rounded-lg bg-gradient-to-r from-purple-600 via-cyan-500 to-purple-700 text-white font-bold text-xs tracking-widest shadow-neon hover:opacity-90 disabled:opacity-50 transition"
              >
                INITIALIZE COMPILATION & SCAN
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - Demo Macros */}
        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left">
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">Presentation Macros</h3>
            <p className="text-xs text-gray-400">Use these pre-configured profiles to demonstrate classification patterns instantly during evaluation:</p>
            
            <div className="flex flex-col gap-3 font-orbitron mt-2">
              <button
                onClick={() => handleAutofill('taylor_photos_official', 'Random Forest')}
                className="w-full p-3 rounded-lg bg-green-500/5 hover:bg-green-500/10 border border-green-500/10 flex items-center justify-between text-xs transition duration-300"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-400 animate-pulse" />
                  <span className="text-white font-bold">@taylor_photos</span>
                </div>
                <span className="text-[10px] text-green-400 uppercase font-bold tracking-wider">REAL PROTOC</span>
              </button>

              <button
                onClick={() => handleAutofill('crypto_giveaway_bot99', 'XGBoost')}
                className="w-full p-3 rounded-lg bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 flex items-center justify-between text-xs transition duration-300"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
                  <span className="text-white font-bold">@crypto_giveaway_bot99</span>
                </div>
                <span className="text-[10px] text-red-400 uppercase font-bold tracking-wider">FAKE PROTOC</span>
              </button>

              <button
                onClick={() => handleAutofill('followers_cheap_shill', 'Logistic Regression')}
                className="w-full p-3 rounded-lg bg-yellow-500/5 hover:bg-yellow-500/10 border border-yellow-500/10 flex items-center justify-between text-xs transition duration-300"
              >
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-yellow-400 animate-pulse" />
                  <span className="text-white font-bold">@followers_cheap_shill</span>
                </div>
                <span className="text-[10px] text-yellow-400 uppercase font-bold tracking-wider">SUSPICIOUS</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfileScanner;
