
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, Send, X, Wind, Loader2 } from 'lucide-react';

const WellnessAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string }[]>([
    { role: 'assistant', text: "Welcome to Svara Movement. I'm your wellness assistant. How can I help you find your flow today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are the AI Concierge for "Svara Movement", a high-end wellness studio in Santa Monica, USA. 
          Your tone is calm, professional, welcoming, and Zen-like. 
          You help users understand classes like Pilates, Yoga, Strength Training, and Breathwork. 
          You can mention pricing: Intro ($99), Monthly Unlimited ($249), and 10-Class Pack ($350). 
          Location: 123 Harmony Way, Santa Monica. 
          Keep answers concise (max 3 sentences) and encouraging. If someone asks for medical advice, gently suggest consulting a professional first.`,
        }
      });

      const text = response.text || "I'm sorry, I couldn't process that. Please try again or visit our front desk.";
      setMessages(prev => [...prev, { role: 'assistant', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', text: "I'm having a bit of trouble connecting right now. How else can I assist you?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[calc(100vw-2rem)] sm:w-[380px] h-[550px] max-h-[80vh] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-neutral-100 animate-slide-up">
          {/* Header */}
          <div className="bg-neutral-900 p-5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/10 p-2 rounded-full">
                <Wind className="w-5 h-5 text-svara-taupe" />
              </div>
              <div>
                <span className="serif text-lg tracking-widest uppercase block">Svara AI</span>
                <span className="text-[9px] text-white/50 uppercase tracking-[0.2em]">Always Online</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white/50 hover:text-white transition-colors bg-white/5 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-grow p-5 overflow-y-auto space-y-6 bg-svara-beige/50 no-scrollbar">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                <div className={`max-w-[85%] p-4 rounded-[1.5rem] text-[13px] leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-neutral-900 text-white rounded-br-none' 
                    : 'bg-white text-neutral-800 border border-neutral-100 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-neutral-100 flex items-center gap-3">
                  <Loader2 className="w-4 h-4 animate-spin text-svara-taupe" />
                  <span className="text-[11px] italic text-neutral-400 tracking-wide">Flowing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-5 border-t border-neutral-100 bg-white shrink-0">
            <div className="flex gap-2 bg-neutral-50 rounded-full p-1 border border-neutral-100 focus-within:border-svara-taupe transition-colors">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="How can we help you?"
                className="flex-grow bg-transparent px-5 py-3 text-sm focus:outline-none placeholder:text-neutral-400"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-neutral-900 text-white p-3 rounded-full hover:bg-svara-taupe transition-all duration-300 disabled:opacity-30 shadow-lg"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative bg-neutral-900 text-white p-5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-500 flex items-center justify-center overflow-hidden"
        >
          {/* Subtle pulse effect */}
          <div className="absolute inset-0 bg-svara-taupe scale-0 group-hover:scale-100 transition-transform duration-700 opacity-20 rounded-full" />
          <MessageSquare className="w-6 h-6 text-white group-hover:text-svara-taupe transition-colors relative z-10" />
          
          <div className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-svara-taupe opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-svara-taupe"></span>
          </div>
        </button>
      )}
    </div>
  );
};

export default WellnessAssistant;
