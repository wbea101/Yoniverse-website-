import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X } from 'lucide-react';
import { ChatMessage, LoadingState } from '../types';
import { sendMessageToOracle } from '../services/geminiService';

const OracleChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: "Greetings, magical being. I am the Fairy Oracle. Welcome to the Yoniverse. How can I nourish your spirit today? 🌿✨🔮",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputText.trim() || status === LoadingState.LOADING) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setStatus(LoadingState.LOADING);

    const historyForApi = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    try {
      const responseText = await sendMessageToOracle(userMsg.text, historyForApi);
      
      const oracleMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, oracleMsg]);
      setStatus(LoadingState.SUCCESS);
    } catch (e) {
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        } bg-gradient-to-br from-purple-800 to-emerald-900 border border-amber-500/30 ring-2 ring-purple-900/50`}
      >
        <Sparkles className="w-8 h-8 text-amber-200 animate-pulse-slow" />
      </button>

      {/* Chat Interface */}
      <div 
        className={`fixed bottom-6 right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-[#1a1412]/95 backdrop-blur-xl border border-purple-900/30 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 flex flex-col overflow-hidden transition-all duration-500 transform origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-0 opacity-0 translate-y-20 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#2d1b2e] to-[#1b2d20] border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-purple-400/30 flex items-center justify-center overflow-hidden relative shadow-lg">
               <img src="https://images.unsplash.com/photo-1620066579088-25dc3971239f?q=80&w=200&auto=format&fit=crop" alt="Oracle" className="opacity-90 object-cover w-full h-full scale-125" />
               <div className="absolute inset-0 bg-purple-500/20 mix-blend-overlay"></div>
            </div>
            <div>
              <h3 className="font-display text-amber-100 text-lg tracking-wide">Fairy Oracle</h3>
              <p className="text-[10px] text-emerald-300 uppercase tracking-widest">Womb Magic Guide</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1a1412] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-4 rounded-xl text-sm leading-relaxed shadow-lg ${
                  msg.role === 'user'
                    ? 'bg-purple-900/40 text-white rounded-br-none border border-purple-700/30'
                    : 'bg-[#2a2320] text-[#eaddcf] rounded-bl-none border border-stone-800 italic font-serif'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {status === LoadingState.LOADING && (
             <div className="flex justify-start">
               <div className="bg-[#2a2320] p-3 rounded-xl rounded-bl-none border border-stone-800 flex gap-2">
                 <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce"></span>
                 <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-100"></span>
                 <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce delay-200"></span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-[#15100e] border-t border-white/5">
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for guidance..."
              className="w-full bg-[#231b18] border border-stone-800 text-stone-200 rounded-full py-3 pl-5 pr-12 focus:outline-none focus:border-purple-800 focus:ring-1 focus:ring-purple-900 placeholder-stone-600 transition-all font-sans text-sm"
            />
            <button
              onClick={handleSend}
              disabled={status === LoadingState.LOADING || !inputText.trim()}
              className="absolute right-2 p-2 bg-gradient-to-r from-purple-800 to-purple-700 hover:from-purple-700 hover:to-purple-600 text-white rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OracleChat;