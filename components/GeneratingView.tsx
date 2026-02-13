
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Crafting a suave masterpiece...",
  "Applying legendary charm to {theme}...",
  "Refining your creative vision...",
  "Almost ready for the big reveal...",
];

interface GeneratingViewProps {
  themeName: string;
}

const GeneratingView: React.FC<GeneratingViewProps> = ({ themeName }) => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const currentMessage = MESSAGES[msgIndex].replace("{theme}", themeName);

  return (
    <div className="flex flex-col h-full items-center justify-center px-8 text-center bg-background-dark">
      <div className="relative mb-12 flex flex-col items-center">
        <div className="absolute -inset-4 rounded-full border border-primary/10 animate-pulse"></div>
        <div className="absolute -inset-8 rounded-full border border-primary/5 animate-pulse [animation-delay:0.5s]"></div>
        
        <div className="w-40 h-40 relative flex items-center justify-center">
          <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center animate-[float_3s_ease-in-out_infinite]">
            <span className="material-icons-round text-primary text-5xl">auto_awesome</span>
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-t-primary border-transparent animate-spin"></div>
        </div>

        <div className="mt-8">
           <span className="material-icons-round text-primary animate-bounce text-3xl">auto_fix_high</span>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-pink-400 bg-clip-text text-transparent">
        Creative Excellence in Progress
      </h2>
      <p className="text-slate-400 font-medium h-12">
        {currentMessage}
      </p>

      <div className="absolute bottom-20 left-12 right-12">
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
          <div className="h-full bg-gradient-to-r from-primary to-pink-500 animate-[loading_15s_ease-in-out_infinite]"></div>
        </div>
        <div className="mt-4 text-[10px] text-primary font-bold uppercase tracking-[0.3em] opacity-40">
          Suave a lo Max Quality
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default GeneratingView;
