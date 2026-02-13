
import React, { useState } from 'react';
import { EditorState } from '../types';

interface EditorViewProps {
  imageUrl: string;
  onBack: () => void;
  onReset: () => void;
}

const EditorView: React.FC<EditorViewProps> = ({ imageUrl, onBack, onReset }) => {
  const [editor, setEditor] = useState<EditorState>({
    mainText: 'Forever Love',
    partnerName: 'Story Of Us',
    hearts: [],
    adjustments: { brightness: 100, contrast: 100, saturation: 100, intensity: 50 }
  });
  const [activeTab, setActiveTab] = useState<'adjust' | 'hearts' | 'text' | 'share'>('adjust');
  const [inputValue, setInputValue] = useState('');

  const handleAdjust = (key: keyof typeof editor.adjustments, val: number) => {
    setEditor(prev => ({ ...prev, adjustments: { ...prev.adjustments, [key]: val } }));
  };

  const addHeart = () => {
    const newHeart = { id: Date.now(), x: Math.random() * 80 + 10, y: Math.random() * 50 + 10, size: Math.random() * 40 + 20, rotation: Math.random() * 60 - 30 };
    setEditor(prev => ({ ...prev, hearts: [...prev.hearts, newHeart] }));
  };

  const imgStyle: React.CSSProperties = {
    filter: `brightness(${editor.adjustments.brightness}%) contrast(${editor.adjustments.contrast}%) saturate(${editor.adjustments.saturation}%)`,
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between px-6 py-4 z-50">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white">
          <span className="material-icons-round text-2xl">arrow_back_ios_new</span>
        </button>
        <button onClick={onReset} className="bg-primary px-5 py-2.5 rounded-full flex items-center gap-2 font-bold shadow-lg shadow-primary/20">
          <span className="text-xs text-white">SAVE</span>
          <span className="material-icons-round text-lg text-white">download</span>
        </button>
      </header>

      <main className="flex-1 relative flex flex-col items-center justify-center px-6">
        <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
          <img alt="Result" className="absolute inset-0 w-full h-full object-cover transition-all" style={imgStyle} src={imageUrl} />
          
          {/* Theme Intensity Overlay */}
          <div className="absolute inset-0 pointer-events-none transition-opacity duration-300" style={{ opacity: editor.adjustments.intensity / 200, background: 'radial-gradient(circle, transparent 20%, rgba(236, 19, 128, 0.2))' }}></div>

          {editor.hearts.map(h => (
            <div key={h.id} className="absolute animate-pulse" style={{ left: `${h.x}%`, top: `${h.y}%`, transform: `rotate(${h.rotation}deg)` }}>
              <span className="material-icons-round text-primary" style={{ fontSize: `${h.size}px` }}>favorite</span>
            </div>
          ))}

          <div className="absolute bottom-10 left-0 w-full text-center px-8 pointer-events-none">
            <h2 className="font-cursive text-5xl text-white drop-shadow-lg">{editor.mainText}</h2>
            <div className="mt-1 text-primary font-bold tracking-[0.2em] text-[10px] uppercase drop-shadow-md">{editor.partnerName}</div>
          </div>
        </div>
      </main>

      <section className="glass rounded-t-3xl px-6 pt-6 pb-8 flex flex-col gap-6 z-50">
        {activeTab === 'adjust' && (
          <div className="space-y-4">
            <AdjustmentSlider label="Brightness" value={editor.adjustments.brightness} onChange={(v) => handleAdjust('brightness', v)} min={50} max={150} />
            <AdjustmentSlider label="Saturation" value={editor.adjustments.saturation} onChange={(v) => handleAdjust('saturation', v)} min={0} max={200} />
            <AdjustmentSlider label="Theme Intensity" value={editor.adjustments.intensity} onChange={(v) => handleAdjust('intensity', v)} min={0} max={100} />
          </div>
        )}

        {activeTab === 'text' && (
          <div className="relative w-full">
            <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (setEditor(p => ({ ...p, partnerName: inputValue })), setInputValue(''))} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary" placeholder="Type partner name..." />
            <button onClick={() => { setEditor(p => ({ ...p, partnerName: inputValue })); setInputValue(''); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary"><span className="material-icons-round">check</span></button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <ToolbarBtn icon="tune" label="Adjust" active={activeTab === 'adjust'} onClick={() => setActiveTab('adjust')} />
          <ToolbarBtn icon="favorite" label="Love" active={activeTab === 'hearts'} onClick={() => { setActiveTab('hearts'); addHeart(); }} />
          <ToolbarBtn icon="text_fields" label="Text" active={activeTab === 'text'} onClick={() => setActiveTab('text')} />
          <ToolbarBtn icon="share" label="Share" active={activeTab === 'share'} onClick={() => setActiveTab('share')} />
        </div>
      </section>
    </div>
  );
};

const AdjustmentSlider = ({ label, value, onChange, min, max }: any) => (
  <div className="flex flex-col gap-2">
    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" />
  </div>
);

const ToolbarBtn = ({ icon, label, active, onClick }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1.5 transition-all ${active ? 'scale-110 opacity-100' : 'opacity-50 hover:opacity-100'}`}>
    <div className={`w-12 h-12 flex items-center justify-center rounded-2xl ${active ? 'bg-primary' : 'bg-white/5'}`}>
      <span className="material-icons-round text-white text-xl">{icon}</span>
    </div>
    <span className="text-[9px] font-bold uppercase tracking-widest text-white">{label}</span>
  </button>
);

export default EditorView;
