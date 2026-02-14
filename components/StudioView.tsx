
import React, { useState } from 'react';
import { generateProImage, magicEditImage, generateVeoVideo, combinePortraits } from '../services/gemini';
import { Theme } from '../types';
import { THEMES } from '../constants';
import UploadView from './UploadView';

interface StudioViewProps {
  onGenerate: (url: string) => void;
  onLoading: (val: boolean) => void;
}

const StudioView: React.FC<StudioViewProps> = ({ onGenerate, onLoading }) => {
  const [mode, setMode] = useState<'portrait' | 'magic' | 'pro' | 'video'>('portrait');
  const [baseImage, setBaseImage] = useState<string | null>(null);
  const [partnerB, setPartnerB] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<"1K" | "2K" | "4K">("1K");
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);

  const handleRun = async () => {
    // API key check for Gemini 3 and 2.5 series
    const aistudio = (window as any).aistudio;
    if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
      const hasKey = await aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await aistudio.openSelectKey();
      }
    }

    onLoading(true);
    try {
      let url = '';
      if (mode === 'portrait' && baseImage && partnerB) {
         // Uses both images as input to ensure consistency
         url = await combinePortraits(baseImage, partnerB, selectedTheme.prompt);
      }
      else if (mode === 'pro') {
         url = await generateProImage(prompt, size);
      }
      else if (mode === 'magic' && baseImage) {
         url = await magicEditImage(baseImage, prompt);
      }
      else if (mode === 'video' && baseImage) {
         url = await generateVeoVideo(baseImage, prompt);
      }
      
      if (url) onGenerate(url);
    } catch (e: any) {
      console.error(e);
      if (e.message?.includes("Requested entity was not found.")) {
        (window as any).aistudio?.openSelectKey();
      } else {
        alert("A technical issue occurred. Please check your connection.");
      }
    } finally {
      onLoading(false);
    }
  };

  const isButtonDisabled = () => {
    if (mode === 'portrait') return !baseImage || !partnerB;
    if (mode === 'magic' || mode === 'video') return !prompt || !baseImage;
    if (mode === 'pro') return !prompt;
    return true;
  };

  return (
    <div className="flex flex-col h-full bg-background-dark relative">
      <header className="px-6 pt-12 pb-4 flex items-center justify-between z-10 shrink-0">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Suave Studio
          </h1>
          <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase mt-1">Sophisticated AI Art</p>
        </div>
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="material-icons-round text-primary text-2xl">auto_awesome</span>
        </div>
      </header>

      <div className="px-6 z-10 bg-background-dark/80 backdrop-blur-sm sticky top-0 shrink-0">
        <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar pb-4">
          {[
            { id: 'portrait', label: 'Portrait', icon: 'people' },
            { id: 'magic', label: 'Magic Edit', icon: 'auto_fix_high' },
            { id: 'pro', label: 'Pro Art', icon: 'brush' },
            { id: 'video', label: 'Motion', icon: 'movie' }
          ].map((m) => (
            <button 
              key={m.id} 
              onClick={() => setMode(m.id as any)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all flex items-center gap-2 ${
                mode === m.id ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white/5 text-slate-500'
              }`}
            >
              <span className="material-icons-round text-sm">{m.icon}</span>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-40 space-y-6 mt-4 hide-scrollbar">
        {mode === 'portrait' && (
          <UploadView 
            partnerA={baseImage} 
            partnerB={partnerB} 
            onPartnerAChange={setBaseImage} 
            onPartnerBChange={setPartnerB}
            selectedTheme={selectedTheme}
            onThemeChange={setSelectedTheme}
            onGenerate={handleRun}
            customThemes={[]}
            onOpenProfile={() => {}}
            onOpenCreateTheme={() => {}}
            error={null}
          />
        )}

        {(mode === 'magic' || mode === 'video') && (
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-2xl bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center relative overflow-hidden group transition-colors hover:border-primary/50">
              {baseImage ? (
                <img src={baseImage} className="w-full h-full object-cover" alt="Base" />
              ) : (
                <label className="cursor-pointer flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <span className="material-icons-round text-3xl text-primary">add_photo_alternate</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-bold mt-2 tracking-widest uppercase">Select Image to Edit</span>
                  <input type="file" className="hidden" onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const r = new FileReader();
                      r.onload = () => setBaseImage(r.result as string);
                      r.readAsDataURL(f);
                    }
                  }} />
                </label>
              )}
              {baseImage && (
                <button onClick={() => setBaseImage(null)} className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white backdrop-blur-md">
                  <span className="material-icons-round text-sm">close</span>
                </button>
              )}
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Your Instruction</label>
               <textarea 
                 value={prompt}
                 onChange={e => setPrompt(e.target.value)}
                 placeholder={mode === 'magic' ? "e.g. 'Add a retro filter', 'Change background to Paris', 'Make it look like a sketch'" : "e.g. 'Make the clouds move', 'Make the person wink'"}
                 className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-primary outline-none h-28 resize-none transition-all placeholder-slate-600 shadow-inner"
               />
            </div>
          </div>
        )}

        {mode === 'pro' && (
          <div className="space-y-6">
            <div className="space-y-2">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Masterpiece Prompt</label>
               <textarea 
                 value={prompt}
                 onChange={e => setPrompt(e.target.value)}
                 placeholder="Describe a high-resolution artistic masterpiece in detail..."
                 className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-primary outline-none h-40 resize-none transition-all placeholder-slate-600 shadow-inner"
               />
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Output Resolution</label>
              <div className="grid grid-cols-3 gap-3">
                {['1K', '2K', '4K'].map(s => (
                  <button 
                    key={s} 
                    onClick={() => setSize(s as any)}
                    className={`h-12 rounded-xl text-xs font-bold transition-all border ${size === s ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30' : 'bg-white/5 border-white/10 text-slate-500 hover:border-primary/30'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 italic">Gemini 3 Pro Image Preview creates industry-leading high-fidelity art.</p>
            </div>
          </div>
        )}
      </div>

      {/* Persistent Footer Button - Fixed for Mobile */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent pt-10 z-20 shrink-0">
        <button 
          onClick={handleRun}
          disabled={isButtonDisabled()}
          className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/40 disabled:opacity-30 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-3 overflow-hidden group relative"
        >
          <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <span className="material-icons-round text-xl">bolt</span>
          <span>
            {mode === 'portrait' ? 'GENERATE PORTRAIT' : 
             mode === 'magic' ? 'MAGIC EDIT' :
             mode === 'pro' ? 'CREATE PRO ART' : 'ANIMATE MOTION'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default StudioView;
