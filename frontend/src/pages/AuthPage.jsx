import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Lock, Mail, User, Shield, AlertTriangle, Key } from 'lucide-react';

export const AuthPage = ({ onAuthSuccess }) => {
  const { login, register, error } = useAuth();
  const { addAlert } = useNotifications();
  const [isLogin, setIsLogin] = useState(true);
  
  // Forms state
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Forgot Password / OTP Flow Simulation
  const [flow, setFlow] = useState('auth'); 
  const [otpCode, setOtpCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    let success = false;
    if (isLogin) {
      success = await login(username, password);
      if (success) {
        setFlow('otp');
        setLoading(false);
        addAlert("OTP Requested", "A mock 6-digit code was sent for verification.", "warning");
      } else {
        setLoading(false);
      }
    } else {
      success = await register(username, email, password);
      if (success) {
        addAlert("Account Active", "Registration complete. Welcome!", "security");
        onAuthSuccess();
      }
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otpCode.length !== 6 || !/^\d+$/.test(otpCode)) {
      addAlert("Validation Error", "OTP must be exactly 6 digits.", "danger");
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp: otpCode, username })
      });
      if (response.ok) {
        addAlert("Verified", "Security check successful.", "info");
        onAuthSuccess();
      } else {
        addAlert("Access Denied", "Invalid OTP. Use '123456' for presentation testing.", "danger");
      }
    } catch (err) {
      addAlert("API Network Error", "Could not reach authentication server.", "danger");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    addAlert("Recovery Email Sent", "Verification code sent successfully.", "info");
    setFlow('otp');
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-6 relative">
      <div className="absolute inset-0 bg-transparent z-0" />
      
      {/* Container Card */}
      <div className="relative z-10 p-8 max-w-md w-full rounded-2xl glass-panel border shadow-lg">
        <div className="matrix-line" />
        
        {/* Shield Icon header */}
        <div className="flex flex-col items-center gap-2 text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex justify-center items-center shadow-neon animate-pulse">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h2 className="font-orbitron font-extrabold text-xl tracking-widest text-cyber-heading mt-2">
            {flow === 'auth' ? 'SECURE LOGIN' : flow === 'forgot' ? 'PASSWORD RECOVERY' : 'SECURITY CHECK'}
          </h2>
          <p className="text-[10px] text-cyber-muted font-orbitron tracking-wider">
            {flow === 'auth' ? 'ACCESS INSTASHIELD SAFETY PANEL' : flow === 'forgot' ? 'RESET PASSWORD' : 'ENTER 6-DIGIT VERIFICATION CODE'}
          </p>
        </div>

        {/* Auth Error Display */}
        {error && flow === 'auth' && (
          <div className="mb-6 p-3 rounded-lg border border-red-500/30 bg-red-500/5 text-red-200 text-xs flex items-center gap-2 font-mono">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Render Forms */}
        {flow === 'auth' && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-orbitron">
            {/* Tab selection */}
            <div className="flex border border-white/10 rounded-lg overflow-hidden bg-black/40 p-1 mb-2">
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 text-xs font-bold rounded-md transition ${isLogin ? 'bg-purple-600 text-white shadow-neon' : 'text-cyber-muted'}`}
              >
                LOG IN
              </button>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 text-xs font-bold rounded-md transition ${!isLogin ? 'bg-purple-600 text-white shadow-neon' : 'text-cyber-muted'}`}
              >
                REGISTER
              </button>
            </div>

            {/* Username */}
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  required
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-cyber-input border rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-cyan-500/50 transition font-mono"
                />
              </div>
            </div>

            {/* Email (only register) */}
            {!isLogin && (
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-cyber-input border rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-cyan-500/50 transition font-mono"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="flex flex-col gap-1.5 text-left">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Password</label>
                {isLogin && (
                  <button 
                    type="button" 
                    onClick={() => setFlow('forgot')}
                    className="text-[9px] text-purple-400 hover:underline"
                  >
                    FORGOT PASSWORD?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-cyber-input border rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-cyan-500/50 transition font-mono"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-widest shadow-neon hover:opacity-90 disabled:opacity-50 transition"
            >
              {loading ? 'PROCESSING...' : isLogin ? 'LOG IN' : 'CREATE ACCOUNT'}
            </button>
          </form>
        )}

        {flow === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="flex flex-col gap-4 font-orbitron">
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Registered Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  required
                  placeholder="Enter registered email"
                  className="w-full bg-cyber-input border rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-cyan-500/50 transition font-mono"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-widest"
            >
              SEND RECOVERY CODE
            </button>
            <button 
              type="button" 
              onClick={() => setFlow('auth')}
              className="text-[10px] text-gray-500 hover:text-white transition mt-2"
            >
              RETURN TO LOGIN
            </button>
          </form>
        )}

        {flow === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4 font-orbitron">
            <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono leading-relaxed mb-2 text-left">
              <strong>DEMO NOTE:</strong> Enter any 6-digit code (e.g. <strong>123456</strong>) to verify your login.
            </div>
            
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Verification Pin</label>
              <div className="relative">
                <Key className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  maxLength={6}
                  required
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full bg-cyber-input border rounded-lg pl-10 pr-4 py-2.5 text-xs tracking-widest text-center focus:outline-none focus:border-cyan-500/50 transition font-mono"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-widest shadow-neon"
            >
              {loading ? 'VERIFYING...' : 'VERIFY CODE'}
            </button>
            <button 
              type="button" 
              onClick={() => setFlow('auth')}
              className="text-[10px] text-gray-500 hover:text-white transition mt-2"
            >
              CANCEL VERIFICATION
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
export default AuthPage;
