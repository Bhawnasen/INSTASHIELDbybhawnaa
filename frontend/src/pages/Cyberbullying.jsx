import React, { useState } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { ShieldAlert, BookOpen, Sparkles, MessageSquare } from 'lucide-react';

export const Cyberbullying = () => {
  const { getHeaders } = useAuth();
  const { addAlert } = useNotifications();
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/safety/analyze-comments`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ text: commentText.trim() })
      });
      const data = await response.json();
      if (response.ok) {
        setResult(data);
        if (data.is_toxic) {
          addAlert("Toxicity Screened", "Safety threat detected in scanned text.", "danger");
        } else {
          addAlert("Comment Clear", "Comment passed toxicity filters.", "info");
        }
      } else {
        addAlert("Audit Error", data.detail || "Unable to evaluate comment.", "danger");
      }
    } catch (err) {
      addAlert("API Network Error", "Failed to access toxicity model server.", "danger");
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (text) => {
    setCommentText(text);
    setResult(null);
    addAlert("Preset Loaded", "Text preset loaded. Ready to run NLP audit.", "security");
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
          💬 CYBERBULLYING & TOXICITY NLP
        </h2>
        <p className="text-xs text-gray-500 font-orbitron mt-0.5">NATURAL LANGUAGE PROCESSING TOXICITY AND PHISHING FILTER</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Input Panel */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-5 relative">
            <div className="matrix-line" />
            
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" /> Toxicity Inspector Input
            </h3>

            <form onSubmit={handleAnalyze} className="flex flex-col gap-4 font-orbitron">
              <textarea
                required
                rows={4}
                placeholder="PASTE INCOMING COMMENT OR DIRECT MESSAGE COPY TO RUN NLP THREAT MODEL..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full bg-black/60 border border-white/10 rounded-lg p-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono leading-relaxed"
              />

              <button
                type="submit"
                disabled={loading || !commentText.trim()}
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-purple-600 via-cyan-500 to-purple-700 text-white font-bold text-xs tracking-widest shadow-neon hover:opacity-90 disabled:opacity-50 transition"
              >
                {loading ? 'ANALYZING SENTIMENT INDEX...' : 'EXECUTE NLP SENTIMENT DECRYPTION'}
              </button>
            </form>
          </div>

          {/* Preset Buttons for Demo */}
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4">
            <h3 className="font-orbitron font-bold text-xs tracking-widest text-white uppercase flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-400" /> Evaluation Presets
            </h3>
            <p className="text-xs text-gray-400 font-inter">Click a preset sentence below to load it into the inspector instantly:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-orbitron">
              <button
                onClick={() => loadPreset("Hey loser, you are absolute garbage and pathetic. Delete your account!")}
                className="p-3 rounded-lg bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 text-[10px] text-red-300 font-bold text-left transition"
              >
                CYBERBULLYING PRESET
              </button>
              <button
                onClick={() => loadPreset("Claim cashback today! Double your money at https://bit.ly/claim_free_crypto")}
                className="p-3 rounded-lg bg-yellow-500/5 hover:bg-yellow-500/10 border border-yellow-500/10 text-[10px] text-yellow-300 font-bold text-left transition"
              >
                PHISHING SCAM PRESET
              </button>
              <button
                onClick={() => loadPreset("This is such a wonderful photography tutorial! Really appreciate the efforts.")}
                className="p-3 rounded-lg bg-green-500/5 hover:bg-green-500/10 border border-green-500/10 text-[10px] text-green-300 font-bold text-left transition"
              >
                SAFE COMMENT PRESET
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Results Display */}
        <div className="flex flex-col gap-6">
          {result ? (
            <div className="flex flex-col gap-6">
              {/* Score card */}
              <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col items-center justify-between text-center min-h-[200px]">
                <span className="text-[10px] font-orbitron font-bold uppercase tracking-wider text-gray-500">TOXIC INDEX COEFFICIENT</span>
                <span className={`text-4xl font-orbitron font-extrabold my-4 ${result.is_toxic ? 'text-pink-500 glow-pink' : 'text-green-400 glow-green'}`}>
                  {result.toxicity_score}%
                </span>
                <span className={`px-3 py-1 rounded text-[10px] font-orbitron font-bold uppercase tracking-wider ${
                  result.risk_level === 'Safe' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                  result.risk_level === 'Suspicious' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                  'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}>
                  RATING: {result.category}
                </span>
              </div>

              {/* Warnings details */}
              <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
                <h3 className="font-orbitron font-bold text-xs tracking-widest text-white uppercase mb-4 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-purple-400" /> Safety Actions
                </h3>
                
                <div className="flex flex-col gap-3 font-mono text-[10px] text-gray-400">
                  {result.recommendations.map((rec, index) => (
                    <div key={index} className="flex gap-2 items-start leading-relaxed p-2 rounded bg-black/40 border border-white/5">
                      <span className="text-cyan-400 font-bold">&gt;</span>
                      <p>{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 rounded-2xl glass-panel border border-white/5 text-center flex flex-col justify-center items-center h-full min-h-[300px] font-orbitron">
              <ShieldAlert className="w-12 h-12 text-gray-600 animate-pulse mb-3" />
              <p className="text-xs text-gray-500 font-inter">Enter a comment or load a preset on the left and submit to view NLP report telemetry.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Cyberbullying;
