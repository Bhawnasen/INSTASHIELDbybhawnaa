import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { ShieldAlert, Send, List, AlertTriangle } from 'lucide-react';

export const CommunityReports = () => {
  const { getHeaders } = useAuth();
  const { addAlert } = useNotifications();
  const [reportedUsername, setReportedUsername] = useState('');
  const [reason, setReason] = useState('Fake Account');
  const [evidenceComment, setEvidenceComment] = useState('');
  const [reportsList, setReportsList] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReports = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/list`, {
        headers: getHeaders()
      });
      if (response.ok) {
        const data = await response.json();
        setReportsList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reportedUsername.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/submit`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          reported_username: reportedUsername.trim().replace('@', ''),
          reason,
          evidence_comment: evidenceComment.trim()
        })
      });
      
      if (response.ok) {
        addAlert("Report Submitted", `Complaint against @${reportedUsername} recorded.`, "info");
        setReportedUsername('');
        setEvidenceComment('');
        fetchReports();
      } else {
        addAlert("Submission Failed", "Unable to log report.", "danger");
      }
    } catch (err) {
      addAlert("API Network Error", "Failed to reach database server.", "danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter">
      {/* Title */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
          🛡️ COMMUNITY REPORTS DESK
        </h2>
        <p className="text-xs text-gray-500 font-orbitron mt-0.5">SUBMIT MALICIOUS PROFILES AND BOT BEHAVIORS FOR REVIEW</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Report Form */}
        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 text-left relative">
            <div className="matrix-line" />
            
            <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-cyan-400" /> Log Profile Abuse
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-orbitron">
              {/* Username */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Scam Account Handle</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. fake_investment_corp"
                  value={reportedUsername}
                  onChange={(e) => setReportedUsername(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono"
                />
              </div>

              {/* Reason */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Violation Type</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition font-mono"
                >
                  <option value="Fake Account">Fake Account / Bot profile</option>
                  <option value="Phishing Link">Scam / Phishing link in Bio</option>
                  <option value="Toxicity/Harassment">Abuse / Cyberbullying comment</option>
                  <option value="Other">Other Policy Violation</option>
                </select>
              </div>

              {/* Evidence */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Abuse Comments / Evidence</label>
                <textarea
                  rows={3}
                  placeholder="PROVIDE SUSPICIOUS POST DETAILS, LINK REDIRECTS, OR ABUSIVE DMs..."
                  value={evidenceComment}
                  onChange={(e) => setEvidenceComment(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono leading-relaxed"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-widest shadow-neon hover:opacity-90 disabled:opacity-50 transition flex justify-center items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> {loading ? 'SAVING...' : 'DISPATCH COMPLAINT'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - Existing database logs */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-panel border border-white/5 flex flex-col text-left">
          <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase mb-6 flex items-center gap-2">
            <List className="w-4 h-4 text-purple-400" /> Active Abuse Reports Database
          </h3>

          <div className="flex flex-col gap-3 font-mono text-xs">
            {reportsList.map((rep, index) => (
              <div key={index} className="flex flex-col md:flex-row justify-between items-start md:items-center p-3 rounded-lg bg-black/40 border border-white/5 gap-2 hover:border-purple-500/20 transition duration-300">
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">@{rep.reported_username}</span>
                    <span className="text-[9px] text-gray-500">reported by: {rep.reporter}</span>
                  </div>
                  <span className="text-[10px] text-purple-300 font-bold mt-1 uppercase font-orbitron">{rep.reason}</span>
                  {rep.evidence_comment && <p className="text-[10px] text-gray-500 mt-0.5 italic">"{rep.evidence_comment}"</p>}
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-orbitron uppercase tracking-widest ${
                    rep.status === 'Pending' ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400' :
                    rep.status === 'Banned' ? 'bg-red-500/10 border border-red-500/30 text-red-400 font-bold' :
                    'bg-gray-500/10 border border-gray-500/30 text-gray-400'
                  }`}>
                    {rep.status}
                  </span>
                </div>
              </div>
            ))}

            {reportsList.length === 0 && (
              <div className="flex flex-col justify-center items-center py-12 text-gray-500 gap-2">
                <AlertTriangle className="w-8 h-8 text-gray-600 animate-pulse" />
                <p className="text-[10px] italic">No abuse cases logged. Feel free to register complaints on the left form.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default CommunityReports;
