
import React, { useState } from 'react';
import { Theme } from '../types';

interface CreateThemeViewProps {
  onSave: (theme: Theme) => void;
  onCancel: () => void;
}

const CreateThemeView: React.FC<CreateThemeViewProps> = ({ onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [prompt, setPrompt] = useState('');

  const handleSave = () => {
    if (!name || !prompt) return;
    onSave({
      id: `custom-${Date.now()}`,
      name,
      prompt,
      image: '', // Placeholder
      isCustom: true
    });
  };

  return (
    <div className="flex flex-col h-full bg-background-dark px-6 pt-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">New Theme</h2>
        <p className="text-slate-400 text-sm">Define your own romantic setting for the AI.</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Theme Name</label>
          <input 
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Floating in Space"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Describe the Scene</label>
          <textarea 
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={4}
            placeholder="Describe where the couple is, what the lighting is like, and the overall mood..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-primary resize-none"
          />
        </div>

        <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
          <p className="text-[10px] text-slate-300 italic leading-relaxed">
            Pro Tip: Use descriptive words like "Golden hour", "Cyberpunk", or "Oil painting" for better results.
          </p>
        </div>
      </div>

      <div className="mt-auto pb-10 flex gap-4">
        <button onClick={onCancel} className="flex-1 py-4 font-bold text-slate-400 hover:text-white transition-colors">Cancel</button>
        <button 
          onClick={handleSave}
          disabled={!name || !prompt}
          className={`flex-[2] py-4 rounded-xl font-bold shadow-xl transition-all ${name && prompt ? 'bg-primary text-white shadow-primary/40' : 'bg-white/5 text-white/30 cursor-not-allowed'}`}
        >
          Save Theme
        </button>
      </div>
    </div>
  );
};

export default CreateThemeView;
