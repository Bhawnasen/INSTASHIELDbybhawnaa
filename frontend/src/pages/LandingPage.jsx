import React, { useEffect, useRef } from 'react';
import { Shield, Cpu, ShieldAlert, Users, Radio, Lock } from 'lucide-react';

export const LandingPage = ({ onEnter }) => {
  const hologramRef = useRef(null);

  useEffect(() => {
    const canvas = hologramRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let angle = 0;
    
    const drawHologram = () => {
      const w = canvas.width = 400;
      const h = canvas.height = 400;
      ctx.clearRect(0, 0, w, h);
      
      const cx = w / 2;
      const cy = h / 2;
      
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
      ctx.lineWidth = 1;
      for (let r = 40; r <= 160; r += 40) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.25)';
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-160, 0); ctx.lineTo(160, 0);
      ctx.moveTo(0, -160); ctx.lineTo(0, 160);
      ctx.stroke();
      
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.5)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 150, 0, Math.PI / 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 150, Math.PI, Math.PI * 4/3);
      ctx.stroke();
      
      ctx.restore();
      ctx.fillStyle = 'rgba(6, 182, 212, 0.05)';
      ctx.beginPath();
      ctx.arc(cx, cy, 35, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = '#06b6d4';
      ctx.font = '32px Orbitron';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#06b6d4';
      ctx.fillText('🛡️', cx, cy);
      ctx.shadowBlur = 0;

      angle += 0.005;
      animationId = requestAnimationFrame(drawHologram);
    };

    drawHologram();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 md:p-12 relative overflow-hidden font-orbitron">
      {/* Background neon blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-700/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-700/10 blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="flex justify-between items-center max-w-7xl mx-auto w-full z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 flex justify-center items-center shadow-neon">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-widest">
            INSTASHIELD AI
          </span>
        </div>
        <div className="text-xs border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 px-3 py-1.5 rounded-full font-bold tracking-widest animate-pulse">
          SYSTEM ACTIVE
        </div>
      </header>

      {/* Hero Body */}
      <main className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 my-auto z-10">
        {/* Left Side Info */}
        <div className="flex-1 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 border border-purple-500/30 bg-purple-500/5 px-3 py-1.5 rounded-full text-xs text-purple-300 font-bold uppercase tracking-wider w-fit">
            <Cpu className="w-4 h-4 text-purple-400" /> AI-Powered Social Safety Suite
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-cyber-heading leading-tight">
            PROTECT YOUR <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent glow-purple">
              SOCIAL SPACE
            </span>
          </h1>
          <p className="text-sm md:text-base text-cyber-muted font-inter font-light leading-relaxed max-w-lg">
            InstaShield AI is an intelligent profile detection and monitoring suite. We detect fake Instagram accounts, automate spam checks, and block cyberbullying using machine learning.
          </p>

          {/* Action CTA */}
          <div className="flex flex-wrap gap-4 mt-4">
            <button 
              onClick={onEnter}
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 via-cyan-500 to-purple-700 text-white font-bold text-sm tracking-widest shadow-neon hover:scale-[1.02] transition-transform duration-300 border border-white/20"
            >
              START SCANNING NOW
            </button>
          </div>
        </div>

        {/* Right Side Hologram Visualizer */}
        <div className="flex-1 flex justify-center items-center relative">
          <canvas ref={hologramRef} className="max-w-full w-[400px] h-[400px] radial-cyber-pulse" />
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-64 h-64 rounded-full border border-cyan-500/5 animate-pulse" />
          </div>
        </div>
      </main>

      {/* Features Cards Grid Footer */}
      <footer className="max-w-7xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 z-10 border-t border-white/5 pt-8 font-inter">
        <div className="p-4 rounded-xl glass-panel text-left flex flex-col gap-2">
          <div className="w-8 h-8 rounded bg-cyan-500/10 flex justify-center items-center border border-cyan-500/20 text-cyan-400">
            <Cpu className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-bold text-xs tracking-wider text-cyber-heading">AI DETECTION</h3>
          <p className="text-[11px] text-cyber-muted">Verify real vs. fake accounts using Random Forest and XGBoost classifiers.</p>
        </div>
        <div className="p-4 rounded-xl glass-panel text-left flex flex-col gap-2">
          <div className="w-8 h-8 rounded bg-purple-500/10 flex justify-center items-center border border-purple-500/20 text-purple-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-bold text-xs tracking-wider text-cyber-heading">BOT SCREENING</h3>
          <p className="text-[11px] text-cyber-muted">Detect automated accounts, spam links, and mass-following behaviors.</p>
        </div>
        <div className="p-4 rounded-xl glass-panel text-left flex flex-col gap-2">
          <div className="w-8 h-8 rounded bg-pink-500/10 flex justify-center items-center border border-pink-500/20 text-pink-400">
            <Radio className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-bold text-xs tracking-wider text-cyber-heading">NLP SCANNER</h3>
          <p className="text-[11px] text-cyber-muted">Analyze comments for toxic terms, abuse, and promotional scams.</p>
        </div>
        <div className="p-4 rounded-xl glass-panel text-left flex flex-col gap-2">
          <div className="w-8 h-8 rounded bg-green-500/10 flex justify-center items-center border border-green-500/20 text-green-400">
            <Lock className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-bold text-xs tracking-wider text-cyber-heading">FAMILY GUARD</h3>
          <p className="text-[11px] text-cyber-muted">Monitor child profiles with parent notifications and activity summaries.</p>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage;
