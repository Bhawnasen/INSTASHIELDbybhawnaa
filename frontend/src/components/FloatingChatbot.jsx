import React, { useState, useRef, useEffect } from 'react';
import { API_BASE_URL } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { 
  MessageSquare, X, Send, Mic, Volume2, VolumeX, 
  Cpu, CornerDownLeft, Sparkles, HelpCircle 
} from 'lucide-react';

export const FloatingChatbot = ({ scanContext }) => {
  const { addAlert } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Greetings! I am ShieldBot, your AI safety assistant. Talk to me or click the microphone to ask questions about fake profiles, toxicity NLP, parent dashboards, or system stats." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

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
      addAlert("Speech Transcribed", "Spoken command captured.", "info");
    };

    recognition.onerror = (err) => {
      console.error(err);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Text-to-Speech: Speak text out loud
  const speakResponse = (text) => {
    if (!window.speechSynthesis || !voiceEnabled) return;
    window.speechSynthesis.cancel(); // Stop active speech
    
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    // Choose a nice robotic/english voice
    const voice = voices.find(v => v.lang.includes('en')) || voices[0];
    if (voice) {
      utterance.voice = voice;
    }
    utterance.pitch = 0.9;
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
        setMessages(prev => [...prev, { sender: 'bot', text: "Error: Could not retrieve response from safety server." }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: "Error: Connection to safety database offline." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-orbitron text-xs">
      {/* Floating Button Trigger */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 via-cyan-500 to-purple-700 text-white flex justify-center items-center shadow-neon hover:scale-110 transition duration-300 relative group border border-white/20"
        >
          <MessageSquare className="w-6 h-6 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-cyan-400 border border-slate-900 animate-ping" />
        </button>
      )}

      {/* Floating Chat Panel overlay */}
      {isOpen && (
        <div className="w-80 md:w-96 h-[480px] rounded-2xl glass-panel border flex flex-col justify-between overflow-hidden shadow-neon relative">
          <div className="matrix-line" />
          
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-black/40 flex justify-between items-center">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Cpu className="w-4 h-4 animate-pulse" />
              <span>SHIELDBOT AI ASSISTANT</span>
            </div>
            
            <div className="flex items-center gap-2.5">
              {/* Voice toggle */}
              <button
                onClick={() => {
                  setVoiceEnabled(!voiceEnabled);
                  if (voiceEnabled) window.speechSynthesis.cancel();
                  addAlert("Voice Toggle", voiceEnabled ? "Voice outputs disabled." : "Futuristic TTS active.", "info");
                }}
                className={`p-1.5 rounded hover:bg-white/5 transition ${voiceEnabled ? 'text-cyan-400' : 'text-gray-500'}`}
                title={voiceEnabled ? "Mute Voice Out" : "Enable Robot Voice Out"}
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 font-mono text-[10px]">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
              >
                <div className={`p-2.5 rounded-lg leading-relaxed text-left border ${
                  msg.sender === 'user'
                    ? 'bg-purple-600/10 border-purple-500/20 text-purple-200'
                    : 'bg-black/40 border-white/5 text-gray-300'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex gap-2 items-center text-left text-gray-500 italic">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>Computing safety metrics...</span>
              </div>
            )}
            
            {/* Listening waves */}
            {isListening && (
              <div className="flex items-center gap-2 p-2 bg-cyan-500/5 border border-cyan-500/20 text-cyan-300 rounded-lg justify-center">
                <div className="flex items-center gap-0.5 h-3">
                  <div className="w-0.5 bg-cyan-400 h-2.5 animate-pulse" />
                  <div className="w-0.5 bg-cyan-400 h-1 animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-0.5 bg-cyan-400 h-3 animate-pulse" style={{ animationDelay: '0.4s' }} />
                  <div className="w-0.5 bg-cyan-400 h-1.5 animate-pulse" style={{ animationDelay: '0.6s' }} />
                </div>
                <span>LISTENING DIRECT VOICE...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestions grid */}
          <div className="px-4 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto select-none no-scrollbar shrink-0">
            <button
              onClick={() => handleSendMessage("Why is this profile suspicious?")}
              className="px-2 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] text-cyan-300 font-bold whitespace-nowrap"
            >
              Why suspicious?
            </button>
            <button
              onClick={() => handleSendMessage("How does fake profile detection work?")}
              className="px-2 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] text-purple-300 font-bold whitespace-nowrap"
            >
              AI scoring?
            </button>
            <button
              onClick={() => handleSendMessage("Explain Parent Guard dashboards")}
              className="px-2 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] text-pink-300 font-bold whitespace-nowrap"
            >
              Parent Monitor?
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="p-3 border-t border-white/10 bg-black/40 flex gap-2 shrink-0">
            {/* Microphone listener */}
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`w-10 h-10 rounded-lg flex justify-center items-center border transition ${
                isListening 
                  ? 'bg-red-500/10 border-red-500/50 text-red-400 shadow-lg shadow-red-500/20' 
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
              }`}
              title="Speak to Assistant"
            >
              <Mic className={`w-4 h-4 ${isListening ? 'animate-pulse' : ''}`} />
            </button>

            <input
              type="text"
              required
              placeholder="Ask a safety question..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition font-mono"
            />
            <button
              type="submit"
              disabled={loading || !userInput.trim()}
              className="w-10 h-10 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 text-white flex justify-center items-center border border-white/10 hover:opacity-90 transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
export default FloatingChatbot;
