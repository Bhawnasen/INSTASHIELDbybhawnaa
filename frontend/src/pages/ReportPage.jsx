import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { ArrowLeft, ShieldAlert, ShieldCheck, Cpu, Database, AlertOctagon } from 'lucide-react';

export const ReportPage = ({ report, onBackToScan }) => {
  if (!report) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh] gap-6 text-center font-orbitron">
        <AlertOctagon className="w-16 h-16 text-pink-500 animate-bounce" />
        <div>
          <h2 className="text-xl font-bold text-white tracking-widest uppercase">No Active Scan Loaded</h2>
          <p className="text-xs text-gray-500 mt-2 font-inter max-w-sm">Please initialize a scanner session by entering an Instagram handle in the scanner panel.</p>
        </div>
        <button
          onClick={onBackToScan}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-wider border border-white/10 shadow-neon hover:scale-105 transition"
        >
          GO TO PROFILE SCANNER
        </button>
      </div>
    );
  }

  const {
    username,
    selected_model,
    fake_probability,
    trust_score,
    risk_level,
    model_confidence,
    features,
    explanation,
    model_comparison
  } = report;

  // Format features for the contribution chart
  const chartData = [
    { name: 'Follower-Following Ratio', value: parseFloat((features.follower_following_ratio * 100).toFixed(1)) },
    { name: 'Spam Comment Ratio', value: parseFloat((features.spam_comment_ratio * 100).toFixed(1)) },
    { name: 'Engagement Rate (%)', value: parseFloat((features.engagement_rate * 100).toFixed(2)) },
    { name: 'Username Length', value: features.username_length },
    { name: 'Profile Pic Present', value: features.profile_pic_present === 1 ? 100 : 0 },
    { name: 'Bio Links Present', value: features.bio_has_link === 1 ? 100 : 0 }
  ];

  const getRiskColor = (lvl) => {
    switch (lvl) {
      case 'Safe': return 'text-green-400 border-green-500/30 bg-green-500/10 glow-green';
      case 'Suspicious': return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10 glow-yellow';
      case 'High Risk': return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
      default: return 'text-pink-400 border-pink-500/30 bg-pink-500/10 glow-pink';
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <button 
            onClick={onBackToScan}
            className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-orbitron font-bold mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> RETRACT SCAN PROTOCOL
          </button>
          <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
            📊 AI THREAT ASSESSMENT REPORT
          </h2>
          <p className="text-xs text-gray-500 font-orbitron mt-0.5">TARGET PROFILE SCAN DETAILS: @{username}</p>
        </div>

        <span className={`px-4 py-2 rounded-lg text-sm font-bold font-orbitron uppercase border ${getRiskColor(risk_level)}`}>
          CLASSIFICATION: {risk_level}
        </span>
      </div>

      {/* Dials & Scores Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Trust Score Card */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col items-center justify-between text-center min-h-[220px]">
          <span className="text-[10px] font-orbitron font-bold uppercase tracking-wider text-gray-500">TRUST RATING INDEX</span>
          <div className="relative w-32 h-32 flex justify-center items-center mt-3">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="40" 
                stroke={risk_level === 'Safe' ? '#10b981' : risk_level === 'Suspicious' ? '#f59e0b' : '#ec4899'} 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * trust_score) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col justify-center items-center">
              <span className="text-3xl font-orbitron font-bold text-white">{trust_score}%</span>
              <span className="text-[8px] text-gray-500 font-orbitron mt-0.5">INTEGRITY RATING</span>
            </div>
          </div>
          <span className="text-[10px] text-gray-400 mt-2 font-orbitron font-semibold">
            {trust_score > 60 ? 'AUTHENTIC INTEGRITY MARK' : 'CRITICAL BOT RISK REGISTERED'}
          </span>
        </div>

        {/* Fake Probability Card */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col items-center justify-between text-center min-h-[220px]">
          <span className="text-[10px] font-orbitron font-bold uppercase tracking-wider text-gray-500">SPAM PROBABILITY RATE</span>
          <div className="relative w-32 h-32 flex justify-center items-center mt-3">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="40" 
                stroke="#a855f7" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * (fake_probability * 100)) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col justify-center items-center">
              <span className="text-3xl font-orbitron font-bold text-white">{Math.round(fake_probability * 100)}%</span>
              <span className="text-[8px] text-gray-500 font-orbitron mt-0.5">BOT COEFFICIENT</span>
            </div>
          </div>
          <span className="text-[10px] text-gray-400 mt-2 font-orbitron font-semibold">
            PRIMARY ENGINE: {selected_model}
          </span>
        </div>

        {/* Model confidence Card */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col items-center justify-between text-center min-h-[220px]">
          <span className="text-[10px] font-orbitron font-bold uppercase tracking-wider text-gray-500">DECISION WEIGHT RATING</span>
          <div className="relative w-32 h-32 flex justify-center items-center mt-3">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="40" 
                stroke="#06b6d4" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * model_confidence) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col justify-center items-center">
              <span className="text-3xl font-orbitron font-bold text-white">{model_confidence}%</span>
              <span className="text-[8px] text-gray-500 font-orbitron mt-0.5">CLASSIFIER TRUST</span>
            </div>
          </div>
          <span className="text-[10px] text-gray-400 mt-2 font-orbitron font-semibold">
            ENSEMBLE SYSTEM MARGINS
          </span>
        </div>
      </div>

      {/* Feature Contributions Graph & Explanation Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Card - Feature Contribution Recharts */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
          <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-6 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" /> Key Feature Vector Measurements
          </h3>
          <div className="h-64 w-full text-[10px] font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <XAxis type="number" stroke="#6b7280" />
                <YAxis dataKey="name" type="category" stroke="#6b7280" width={140} style={{ fontSize: 9 }} />
                <Tooltip contentStyle={{ backgroundColor: '#090816', borderColor: '#ffffff10', color: '#fff', fontSize: 10 }} />
                <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.value > 50 ? '#a855f7' : '#06b6d4'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Card - AI Explanation details */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left justify-between">
          <div>
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-4 flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-400" /> AI Diagnostic Summary
            </h3>
            
            <div className="flex flex-col gap-3 font-mono text-[11px] text-gray-300">
              {explanation.map((exp, idx) => (
                <div key={idx} className="flex gap-2.5 items-start p-2.5 rounded bg-black/40 border border-white/5 leading-relaxed">
                  <span className="text-purple-400 font-orbitron font-bold mt-0.5">&gt;</span>
                  <p>{exp}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 mt-4 text-[10px] text-gray-500 font-mono">
            <span>AUDIT SESSION: {report.id || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Model comparison Panel - Essential for Final Year Project presentation */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
        <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-6 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-pink-400" /> Multi-Model Comparison Panel
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-orbitron">
          {model_comparison && Object.entries(model_comparison).map(([modelName, details]) => (
            <div key={modelName} className="p-4 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between h-28">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">{modelName}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                  details.prediction === 0 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                }`}>
                  {details.prediction === 0 ? 'REAL' : 'FAKE'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">{Math.round(details.probability * 100)}%</span>
                <span className="text-[8px] text-gray-500 tracking-wider">PROBABILITY COEFFICIENT</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ReportPage;
