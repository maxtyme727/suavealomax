
import React, { useState } from 'react';
import { generateProImage, magicEditImage, generateVeoVideo } from '../services/gemini';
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

  const handleRun = async () => {
    if (mode === 'pro' || mode === 'video') {
      const aistudio = (window as any).aistudio;
      if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await aistudio.openSelectKey();
        }
      }
    }

    onLoading(true);
    try {
      let url = '';
      if (mode === 'pro') url = await generateProImage(prompt, size);
      if (mode === 'magic' && baseImage) url = await magicEditImage(baseImage, prompt);
      if (mode === 'video' && baseImage) url = await generateVeoVideo(baseImage, prompt);
      if (url) onGenerate(url);
    } catch (e: any) {
      console.error(e);
      if (e.message?.includes("Requested entity was not found.")) {
        (window as any).aistudio?.openSelectKey();
      } else {
        alert("A technical issue occurred. Please try again shortly.");
      }
    } finally {
      onLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="px-6 pt-12 pb-4 flex items-center justify-between">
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

      <div className="px-6">
        <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar pb-2">
          {['portrait', 'magic', 'pro', 'video'].map((m) => (
            <button 
              key={m} 
              onClick={() => setMode(m as any)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                mode === m ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white/5 text-slate-500'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-6 mt-4">
        {mode === 'portrait' && (
          <UploadView 
            partnerA={baseImage} 
            partnerB={partnerB} 
            onPartnerAChange={setBaseImage} 
            onPartnerBChange={setPartnerB}
            selectedTheme={THEMES[0]}
            onThemeChange={() => {}}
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
                  <span className="text-[10px] text-slate-500 font-bold mt-2 tracking-widest uppercase">Select your image</span>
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
            <textarea 
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder={mode === 'magic' ? "Describe your vision (e.g. 'Add a cinematic warm glow', 'Place us in a high-end lounge')" : "Animate this scene..."}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-primary outline-none h-24 resize-none transition-all placeholder-slate-600 shadow-inner"
            />
          </div>
        )}

        {mode === 'pro' && (
          <div className="space-y-4">
            <textarea 
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Describe a high-resolution masterpiece..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-primary outline-none h-32 resize-none transition-all placeholder-slate-600 shadow-inner"
            />
            <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10 shadow-inner">
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Output Resolution</span>
              <div className="flex gap-2">
                {['1K', '2K', '4K'].map(s => (
                  <button 
                    key={s} 
                    onClick={() => setSize(s as any)}
                    className={`w-12 h-10 rounded-lg text-[10px] font-bold transition-all ${size === s ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white/10 text-slate-500'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode !== 'portrait' && (
          <button 
            onClick={handleRun}
            disabled={!prompt || ((mode === 'magic' || mode === 'video') && !baseImage)}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/40 disabled:opacity-30 active:scale-95 transition-all flex items-center justify-center gap-3 overflow-hidden group relative"
          >
            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="material-icons-round text-xl">bolt</span>
            <span>GENERATE CREATION</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default StudioView;
