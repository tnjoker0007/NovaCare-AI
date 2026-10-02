import React, { useState, useEffect } from 'react';
import { 
  X, Mic, MicOff, Volume2, Sparkles, Send, 
  Globe, AlertTriangle, ShieldCheck, ArrowRight, Bot, Key, Settings, CheckCircle2
} from 'lucide-react';
import { AIService } from '../services/aiService';
import { AIOrbVisualizer } from './HealthcareIllustrations';

export default function NovaCareAIVoiceModal({ isOpen, onClose, onTriggerSOS, onNavigateTab }) {
  const [inputText, setInputText] = useState('');
  const [lastRawVoice, setLastRawVoice] = useState('');
  const [lastPolishedVoice, setLastPolishedVoice] = useState('');
  const [messages, setMessages] = useState([
    { 
      sender: 'ai', 
      text: 'Hello! 👋 I am novaai, powered by Google Gemini 1.5 Flash AI. Speak or type your query — I automatically clean speech accents, fix grammatical errors, and clarify medical terms in real time!', 
      time: 'Just now' 
    }
  ]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en-US');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [userApiKey, setUserApiKey] = useState(AIService.geminiApiKey);

  useEffect(() => {
    AIService.setLanguage(selectedLang);
  }, [selectedLang]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend = inputText) => {
    if (!textToSend.trim() || isThinking) return;

    // Polish voice grammar & medical terms using Gemini Engine
    const polishedText = await AIService.polishVoiceGrammar(textToSend);
    setLastPolishedVoice(polishedText);

    const userMsg = { 
      sender: 'user', 
      text: polishedText, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    const response = await AIService.generateResponse(polishedText);
    setIsThinking(false);

    const aiMsg = { 
      sender: 'ai', 
      text: response.text, 
      action: response.action, 
      category: response.category,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages(prev => [...prev, aiMsg]);

    setIsSpeaking(true);
    const cleanSpeechText = response.text.replace(/✨\s*\[.*?\]:\s*/, '');
    AIService.speakText(cleanSpeechText, () => setIsSpeaking(false));
  };

  const handleSaveApiKey = () => {
    AIService.setGeminiApiKey(userApiKey);
    setShowApiKeyModal(false);
    alert("Google Gemini API Key saved successfully!");
  };

  const toggleMic = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      AIService.startVoiceInput(
        async (transcript) => {
          setLastRawVoice(transcript);
          setIsListening(false);

          // Automatically polish speech grammar
          const polished = await AIService.polishVoiceGrammar(transcript);
          setInputText(polished);
          handleSendMessage(polished);
        },
        (err) => {
          console.error('Voice error:', err);
          setIsListening(false);
        }
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
      <div className="glass-card w-full max-w-2xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border border-slate-200">
        
        {/* Header with 3D AI Orb & Google Gemini Badge */}
        <div className="bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 p-5 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-4">
            <AIOrbVisualizer className="w-12 h-12" />
            <div>
              <div className="font-extrabold text-lg flex items-center gap-2">
                novaai Voice Assistant
                <span className="bg-white/20 text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider backdrop-blur-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-yellow-300" /> Google Gemini 1.5 Flash
                </span>
              </div>
              <p className="text-xs text-sky-100 font-medium">Auto-Grammar & Medical Spelling Corrector • Zoho Catalyst</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowApiKeyModal(!showApiKeyModal)}
              className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors text-xs font-bold flex items-center gap-1"
              title="Configure Google Gemini API Key"
            >
              <Key className="w-4 h-4" /> API Key
            </button>

            {/* Multi-Language Selector */}
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="bg-black/20 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl border border-white/20 outline-none backdrop-blur-md"
            >
              <option value="en-US" className="text-slate-900">English (US)</option>
              <option value="es-ES" className="text-slate-900">Español (Spanish)</option>
              <option value="hi-IN" className="text-slate-900">Hindi (हिंदी)</option>
              <option value="fr-FR" className="text-slate-900">Français (French)</option>
            </select>

            <button 
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-white/20 transition-colors text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Gemini API Key Configuration Drawer */}
        {showApiKeyModal && (
          <div className="p-4 bg-sky-50 border-b border-sky-200 flex items-center gap-3 text-xs">
            <Key className="w-4 h-4 text-sky-600 shrink-0" />
            <input
              type="password"
              value={userApiKey}
              onChange={(e) => setUserApiKey(e.target.value)}
              placeholder="Paste Google Gemini API Key (AIzaSy...)"
              className="flex-1 px-3 py-2 rounded-xl border border-sky-200 glass-input font-mono text-xs"
            />
            <button
              onClick={handleSaveApiKey}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl"
            >
              Save Key
            </button>
          </div>
        )}

        {/* Gemini Voice Grammar Polisher Notification Banner */}
        {lastRawVoice && (
          <div className="p-3 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between text-xs text-emerald-900 px-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold">✨ Gemini Voice Grammar Polished: </span>
                <span className="line-through text-slate-400 mr-2">"{lastRawVoice}"</span>
                <span className="font-extrabold text-emerald-700">➔ "{lastPolishedVoice || lastRawVoice}"</span>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full">Grammar Corrected</span>
          </div>
        )}

        {/* Chat Messages Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-sky-600 to-emerald-600 text-white rounded-br-none font-medium'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
              }`}>
                <div className="flex items-center justify-between text-[10px] mb-1 opacity-75 font-semibold">
                  <span className="flex items-center gap-1">
                    {msg.sender === 'user' ? 'You (Cleaned Voice Transcript)' : '✨ Google Gemini AI'}
                  </span>
                  <span>{msg.time}</span>
                </div>
                <p className="text-sm leading-relaxed">{msg.text}</p>

                {msg.action === 'TRIGGER_SOS' && (
                  <div className="mt-3 pt-2 border-t border-red-200 flex items-center justify-between bg-red-50 p-2.5 rounded-xl text-red-800">
                    <div className="flex items-center gap-2 font-bold text-xs">
                      <AlertTriangle className="w-4 h-4 text-red-600 animate-bounce" />
                      Critical Symptoms Detected
                    </div>
                    <button
                      onClick={onTriggerSOS}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow-sm"
                    >
                      Dispatch SOS Ambulance Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Thinking Indicator */}
          {isThinking && (
            <div className="flex items-center gap-2 px-4 py-2 bg-sky-100/90 rounded-full w-max text-sky-800 text-xs font-bold animate-pulse shadow-sm">
              <Sparkles className="w-4 h-4 text-sky-600 animate-spin" />
              <span>Google Gemini AI is correcting grammar & medical response...</span>
            </div>
          )}

          {/* Audio Wave Visualizer when AI is Speaking */}
          {isSpeaking && (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-100/90 rounded-full w-max text-emerald-800 text-xs font-bold animate-pulse shadow-sm">
              <Volume2 className="w-4 h-4 text-emerald-600" />
              <span>novaai Reading Response Aloud...</span>
            </div>
          )}
        </div>

        {/* Quick Voice Demo Options */}
        <div className="px-5 py-3 bg-white/80 border-t border-slate-200/80 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-slate-400 whitespace-nowrap">Voice Grammar Tests:</span>
          <button 
            onClick={() => handleSendMessage('me having fever want dolo six fifty table')}
            className="px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold border border-sky-200 whitespace-nowrap transition-all hover:scale-105"
          >
            🗣️ "me having fever want dolo six fifty"
          </button>
          <button 
            onClick={() => handleSendMessage('i wants doc for cardio logist consult')}
            className="px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 whitespace-nowrap transition-all hover:scale-105"
          >
            🗣️ "i wants doc for cardio logist"
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
          <button
            onClick={toggleMic}
            className={`p-3 rounded-2xl flex items-center justify-center transition-all ${
              isListening
                ? 'bg-red-600 text-white animate-pulse shadow-lg shadow-red-600/30 ring-4 ring-red-200'
                : 'bg-sky-100 text-sky-700 hover:bg-sky-200'
            }`}
            title={isListening ? 'Listening...' : 'Click to Speak (Voice Input)'}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={isListening ? "Listening to your voice..." : "Speak or type (Gemini auto-corrects grammar)..."}
            className="flex-1 px-4 py-3 rounded-2xl glass-input text-sm font-medium"
          />

          <button
            onClick={() => handleSendMessage()}
            className="p-3 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white transition-all shadow-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
}
