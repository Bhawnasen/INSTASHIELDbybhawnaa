import React, { useState, useRef, useEffect } from 'react';
import { API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Send, Cpu, User, HelpCircle, Terminal, Mic, Volume2, VolumeX } from 'lucide-react';

export const ChatbotPage = ({ scanContext }) => {
  const { addAlert } = useNotifications();
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Greetings operator! I am ShieldBot, your InstaShield AI safety assistant. You can type your questions below or click the microphone to speak. I can explain scan metrics, comment toxicity ratings, and parent control dashboard features." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Voice-to-Text: Web Speech Recognition
  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      addAlert("Speech Blocked", "Your browser does not support Speech Recognition. Use Chrome or Edge.", "warning");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      addAlert("Mic Active", "Listening to voice input...", "security");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setUserInput(spokenText);
      addAlert("Transcribed", "Voice input captured successfully.", "info");
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Text-to-Speech: Voice output
  const speakResponse = (text) => {
    if (!window.speechSynthesis || !voiceEnabled) return;
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.includes('en')) || voices[0];
    if (voice) {
      utterance.voice = voice;
    }
    utterance.pitch = 0.95;
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;
    
    const userMsg = { sender: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setUserInput('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chatbot/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          scan_context: scanContext
        })
      });
      
      const data = await response.json();
      if (response.ok) {
        const botReply = data.response;
        setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
        speakResponse(botReply);
      } else {
        setMessages(prev => [...prev, { sender: 'bot', text: "SYSTEM_ERROR: Could not retrieve response from safety server." }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: "SYSTEM_OFFLINE: Safety database connection interrupted." }]);
      addAlert("API Error", "Chatbot API offline.", "danger");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  return (
    <div className="flex flex-col gap-8 text-left font-inter h-[78vh]">
      {/* Title */}
      <div className="border-b border-white/5 pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-orbitron font-extrabold text-white tracking-widest flex items-center gap-2">
            🤖 SHIELDBOT CYBER ASSISTANT
          </h2>
          <p className="text-xs text-gray-500 font-orbitron mt-0.5">CHAT FOR SYSTEM CLARITY AND SECURITY EXPLANATIONS</p>
        </div>

        {/* Voice Toggle */}
        <button
          onClick={() => {
            setVoiceEnabled(!voiceEnabled);
            if (voiceEnabled) window.speechSynthesis.cancel();
            addAlert("Voice Toggle", voiceEnabled ? "Voice outputs disabled." : "TTS voice output enabled.", "info");
          }}
          className={`px-4 py-2.5 rounded-lg border font-orbitron font-bold text-xs tracking-wider flex items-center gap-1.5 transition duration-300 ${
            voiceEnabled 
              ? 'bg-purple-600/20 border-purple-500/50 text-cyan-300 shadow-neon' 
              : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          {voiceEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
          <span>{voiceEnabled ? "VOICE ON" : "VOICE OFF"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Chat box - 3 cols */}
        <div className="lg:col-span-3 flex flex-col rounded-2xl glass-panel border overflow-hidden h-full">
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-black/40 flex justify-between items-center font-orbitron text-xs">
            <div className="flex items-center gap-2 font-bold text-cyan-400">
              <Cpu className="w-4 h-4 animate-pulse" />
              <span>SHIELDBOT_AGENTS://SECURE_CHANNEL</span>
            </div>
            <span className="text-[10px] text-green-400 font-bold tracking-widest animate-pulse">&gt; OPERATIONAL</span>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-mono text-xs">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
              >
                <div className={`w-8 h-8 rounded-full flex justify-center items-center shrink-0 border ${
                  msg.sender === 'user' 
                    ? 'bg-purple-600/20 border-purple-500 text-purple-300' 
                    : 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                </div>
                <div className={`p-3 rounded-lg leading-relaxed text-left border ${
                  msg.sender === 'user'
                    ? 'bg-purple-600/10 border-purple-500/20 text-purple-200'
                    : 'bg-black/50 border-white/5 text-gray-300'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3 self-start items-center">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500 text-cyan-300 flex justify-center items-center animate-spin">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-gray-500 font-orbitron tracking-wider animate-pulse">COMPUTING THREAT MODEL EXPLANATION...</span>
              </div>
            )}

            {/* Listening Waveform Overlay */}
            {isListening && (
              <div className="flex items-center gap-3 p-3 bg-cyan-500/5 border border-cyan-500/20 text-cyan-300 rounded-lg justify-center w-fit self-center">
                <div className="flex items-center gap-0.5 h-4">
                  <div className="w-0.5 bg-cyan-400 h-3 animate-pulse" />
                  <div className="w-0.5 bg-cyan-400 h-1.5 animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-0.5 bg-cyan-400 h-4.5 animate-pulse" style={{ animationDelay: '0.4s' }} />
                  <div className="w-0.5 bg-cyan-400 h-2.5 animate-pulse" style={{ animationDelay: '0.6s' }} />
                </div>
                <span className="font-orbitron font-bold text-[10px]">MIC LISTENING...</span>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="p-3 border-t border-white/10 bg-black/40 flex gap-2 font-orbitron">
            {/* Mic trigger */}
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`w-10 h-10 rounded-lg flex justify-center items-center border transition ${
                isListening 
                  ? 'bg-red-500/10 border-red-500/50 text-red-400' 
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
              }`}
              title="Speak your query"
            >
              <Mic className={`w-4 h-4 ${isListening ? 'animate-pulse' : ''}`} />
            </button>

            <input
              type="text"
              required
              placeholder="ASK ABOUT CLASSIFIERS, NLP COMMENTS TOXICITY, OR TYPE A QUERY..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="flex-1 bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition font-mono"
            />
            <button
              type="submit"
              disabled={loading || !userInput.trim()}
              className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs tracking-wider border border-white/10 hover:opacity-90 transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Info card - 1 col */}
        <div className="flex flex-col gap-6 h-full font-orbitron">
          <div className="p-6 rounded-2xl glass-panel border flex flex-col gap-4 text-left h-full justify-between">
            <div>
              <h3 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-purple-400" /> Auto Suggestions
              </h3>
              <p className="text-xs text-gray-400 mt-2 font-inter">Click an auto-suggestion below to submit it immediately to ShieldBot:</p>
              
              <div className="flex flex-col gap-2.5 mt-4">
                <button
                  onClick={() => handleSendMessage("How does fake profile detection work?")}
                  className="w-full p-2.5 rounded bg-black/40 hover:bg-black/60 border border-white/5 text-[9px] text-cyan-300 font-bold text-left transition leading-relaxed"
                >
                  &gt; HOW DETECTION WORKS?
                </button>
                <button
                  onClick={() => handleSendMessage("How does comment toxicity NLP work?")}
                  className="w-full p-2.5 rounded bg-black/40 hover:bg-black/60 border border-white/5 text-[9px] text-purple-300 font-bold text-left transition leading-relaxed"
                >
                  &gt; TOXICITY COMMENTS SCANNER?
                </button>
                <button
                  onClick={() => handleSendMessage("Explain Parent Guard dashboards")}
                  className="w-full p-2.5 rounded bg-black/40 hover:bg-black/60 border border-white/5 text-[9px] text-pink-300 font-bold text-left transition leading-relaxed"
                >
                  &gt; PARENT MONITOR SYNC?
                </button>
              </div>
            </div>

            {scanContext && (
              <div className="p-3 rounded-lg border border-purple-500/20 bg-purple-500/5 font-mono text-[9px] text-purple-300 flex flex-col gap-1 text-left">
                <span className="font-bold font-orbitron text-white">ACTIVE CONTEXT LOADED</span>
                <span>TARGET: @{scanContext.username}</span>
                <span>RISK: {scanContext.risk_level}</span>
                <button 
                  onClick={() => handleSendMessage(`Why was @${scanContext.username} flagged as ${scanContext.risk_level}?`)}
                  className="text-cyan-400 font-bold hover:underline mt-1 text-left font-orbitron"
                >
                  EXPLAIN SCAN SCORE &gt;
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ChatbotPage;
