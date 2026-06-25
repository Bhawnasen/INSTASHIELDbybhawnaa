import React, { useRef, useEffect, useState } from 'react';

export const CyberMatrixLoader = ({ title = "INTRUSION SCANNING ACTIVE", duration = 3000 }) => {
  const canvasRef = useRef(null);
  const [statusIdx, setStatusIdx] = useState(0);

  const statuses = [
    "INITIALIZING SYSTEM HOOKS...",
    "ISOLATING PROFILE STRUCTURE...",
    "PARSING USERNAME LEXICONS & RATIOS...",
    "CALCULATING ENGAGEMENT STRETCH...",
    "FEEDING FEATURE VECTORS TO RANDOM FOREST...",
    "RUNNING LOGISTIC REGRESSION COMPARISONS...",
    "QUERYING NLP SENTIMENT TOXICITY ENGINE...",
    "FINALIZING AI THREAT RATING REPORT..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIdx((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, duration / statuses.length);

    return () => clearInterval(timer);
  }, [duration]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const columns = Math.floor(width / 20) + 1;
    const yPositions = Array(columns).fill(0);

    const matrixRain = () => {
      ctx.fillStyle = 'rgba(5, 5, 21, 0.1)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(6, 182, 212, 0.35)'; // Cyan color
      ctx.font = '14px Orbitron';

      for (let i = 0; i < yPositions.length; i++) {
        const char = Math.random() > 0.5 ? '1' : '0';
        const x = i * 20;
        const y = yPositions[i];

        ctx.fillText(char, x, y);

        if (y > 100 + Math.random() * 10000) {
          yPositions[i] = 0;
        } else {
          yPositions[i] += 20;
        }
      }
      animationId = requestAnimationFrame(matrixRain);
    };

    animationId = requestAnimationFrame(matrixRain);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#050515] z-50 flex flex-col justify-center items-center font-orbitron">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" />
      
      <div className="relative p-8 rounded-lg glass-panel border border-cyan-500/30 max-w-lg w-full text-center shadow-neon">
        <div className="matrix-line" />
        
        {/* Animated Radar/Scanner Target */}
        <div className="w-24 h-24 rounded-full border-2 border-cyan-500/20 border-t-cyan-500 flex justify-center items-center mx-auto mb-6 animate-spin duration-1000">
          <div className="w-16 h-16 rounded-full border border-purple-500/20 border-b-purple-500 flex justify-center items-center animate-spin" style={{ animationDirection: 'reverse' }}>
            <span className="text-2xl animate-pulse">🛡️</span>
          </div>
        </div>

        <h2 className="text-xl font-bold tracking-widest text-cyan-400 glow-cyan mb-2">
          {title}
        </h2>
        
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs text-purple-300 font-mono tracking-wider animate-pulse">
            {statuses[statusIdx]}
          </p>
        </div>

        {/* Cyber Bar Loading Loader */}
        <div className="w-full bg-slate-900 border border-white/5 h-2.5 mt-6 rounded-full overflow-hidden relative">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full transition-all duration-300"
            style={{ width: `${((statusIdx + 1) / statuses.length) * 100}%` }}
          />
        </div>
        
        <div className="flex justify-between items-center mt-2 text-[10px] text-gray-500 font-mono">
          <span>MODULE: SECURE_SCAN_V2</span>
          <span>PROGRESS: {Math.round(((statusIdx + 1) / statuses.length) * 100)}%</span>
        </div>
      </div>
    </div>
  );
};
export default CyberMatrixLoader;
