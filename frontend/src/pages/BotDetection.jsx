import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { AlertOctagon, Terminal, Radio, Info } from 'lucide-react';

export const BotDetection = () => {
  // Chart Mock: Spam accounts vs Organic account behavior metrics
  const comparisonData = [
    { name: 'Follow-Rate/Hr', Bot: 120, Organic: 12 },
    { name: 'Unfollow-Rate/Hr', Bot: 145, Organic: 8 },
    { name: 'Hashtags/Post', Bot: 28, Organic: 4 },
    { name: 'Spam Comment Ratio (%)', Bot: 85, Organic: 3 },
    { name: 'Digits in Name (%)', Bot: 78, Organic: 10 }
  ];

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
          🤖 AUTOMATED BOT DETECTOR
        </h2>
        <p className="text-xs text-gray-500 font-orbitron mt-0.5">HEURISTIC ANALYSIS OF MASS AUTOMATION & VELOCITY FAULTS</p>
      </div>

      {/* Warning Alert banner */}
      <div className="p-4 rounded-xl border border-pink-500/30 bg-pink-500/5 text-pink-300 flex items-start gap-3">
        <AlertOctagon className="w-5 h-5 shrink-0 text-pink-400 animate-pulse mt-0.5" />
        <div className="flex flex-col gap-1">
          <span className="font-orbitron font-bold text-xs uppercase tracking-wider">Mass follow/unfollow protocol flagged</span>
          <p className="text-xs text-gray-400 leading-relaxed font-mono">
            System monitored 12 network clusters running bot scripts. The current heuristics flag profiles executing over 80 following queries per hour as automated agents.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Heuristics list - 1 col */}
        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left">
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" /> Heuristic Rules
            </h3>
            <p className="text-xs text-gray-400">Bots are classified when crossing multiple threshold tolerances:</p>

            <div className="flex flex-col gap-3 font-mono text-[10px] text-gray-400">
              <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col gap-1">
                <span className="text-white font-bold font-orbitron">RULE_01: FOLLOW VELOCITY</span>
                <span>Limits following changes to &lt; 50/hour. Bots typically push 100+ to gain reciprocal followbacks.</span>
              </div>
              <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col gap-1">
                <span className="text-white font-bold font-orbitron">RULE_02: BIO LINK SHIELD</span>
                <span>Flags links with suspicious domains (.xyz, .ru, URL shorteners) when follower base &lt; 500.</span>
              </div>
              <div className="p-3 rounded bg-black/40 border border-white/5 flex flex-col gap-1">
                <span className="text-white font-bold font-orbitron">RULE_03: COMMENT VELOCITY</span>
                <span>Flags repeated comment strings across multiple targets within short intervals (auto-commenters).</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recharts chart - 2 cols */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left justify-between">
          <div>
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-6 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" /> Behavioral Threshold Comparison
            </h3>
            
            <div className="h-72 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: 10, fontFamily: 'Orbitron' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: 10, fontFamily: 'Orbitron' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#090816', borderColor: '#ffffff10', color: '#fff', fontSize: 10 }} />
                  <Bar dataKey="Bot" fill="#ec4899" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Organic" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex justify-start gap-6 font-orbitron text-[10px] mt-4 border-t border-white/5 pt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-pink-500" />
              <span className="text-gray-400">BOT SPECIFICATIONS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-cyan-500" />
              <span className="text-gray-400">ORGANIC STANDARDS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BotDetection;
