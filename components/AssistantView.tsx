
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { analyzeVibe, speakText } from '../services/gemini';

const AssistantView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: 'Welcome to Suave a lo Max. I specialize in the art of sophisticated connection. Upload a dating app screenshot for analysis, or a portrait for a custom vibe check. How can I help you today?' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() && !pendingImage) return;

    const userMsg: ChatMessage = { role: 'user', text: input, image: pendingImage || undefined };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setPendingImage(null);
    setIsLoading(true);

    try {
      const response = await analyzeVibe(userMsg.image || '', userMsg.text);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "Apologies, there was a minor interruption in our session. Let's try that again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPendingImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="px-6 pt-10 pb-4 flex items-center justify-between glass">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
            <span className="material-icons-round text-primary">auto_awesome</span>
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent italic">Suave a lo Max</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Active</span>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6 space-y-4 hide-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xl ${
              m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-none'
            }`}>
              {m.image && <img src={m.image} className="w-full rounded-lg mb-2 shadow-2xl border border-white/10" alt="Upload" />}
              <div className="whitespace-pre-wrap leading-relaxed">{m.text}</div>
              {m.role === 'model' && (
                <button onClick={() => speakText(m.text)} className="mt-3 text-primary/80 flex items-center gap-2 text-[10px] font-bold border border-primary/20 rounded-full px-2 py-1 bg-primary/5 hover:bg-primary/10 transition-colors">
                  <span className="material-icons-round text-sm">volume_up</span> LISTEN TO SUAVE VOICE
                </button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start items-center gap-3">
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-background-dark/80 backdrop-blur-md border-t border-white/5">
        <div className="flex gap-2 mb-3">
          <button 
            onClick={() => setInput("Analyze this chat screenshot and tell me my interest level vs theirs.")}
            className="text-[9px] font-bold uppercase tracking-tighter bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-slate-400 hover:border-primary/50 hover:text-primary transition-all"
          >
            Chat Analysis
          </button>
          <button 
            onClick={() => setInput("What kind of personality does she have based on this photo?")}
            className="text-[9px] font-bold uppercase tracking-tighter bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-slate-400 hover:border-primary/50 hover:text-primary transition-all"
          >
            Vibe Check
          </button>
        </div>

        {pendingImage && (
          <div className="mb-2 relative w-20 h-24">
            <img src={pendingImage} className="w-full h-full object-cover rounded-lg border-2 border-primary shadow-lg" alt="Preview" />
            <button onClick={() => setPendingImage(null)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-lg">
              <span className="material-icons-round text-xs">close</span>
            </button>
          </div>
        )}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-4 py-2 focus-within:border-primary/50 transition-colors shadow-inner">
          <label className="cursor-pointer text-slate-400 hover:text-primary transition-colors p-1">
            <span className="material-icons-round">add_photo_alternate</span>
            <input type="file" className="hidden" accept="image/*" onChange={handleFile} />
          </label>
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Describe your situation..."
            className="flex-1 bg-transparent border-none outline-none text-sm py-2 text-white placeholder-slate-500"
          />
          <button onClick={handleSend} disabled={!input.trim() && !pendingImage} className="text-primary disabled:opacity-30 p-1">
            <span className="material-icons-round text-2xl">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssistantView;
