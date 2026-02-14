
import React, { useRef, useState } from 'react';
import { Theme } from '../types';
import { ROMANTIC_THEMES, ART_STYLES } from '../constants';

interface ThemeCardProps {
  theme: Theme;
  isSelected: boolean;
  onClick: () => void;
}

const ThemeCard: React.FC<ThemeCardProps> = ({ theme, isSelected, onClick }) => (
  <div onClick={onClick} className="flex-shrink-0 w-32 cursor-pointer">
    <div className={`relative w-full aspect-[3/4] rounded-xl overflow-hidden transition-all duration-300 ${isSelected ? 'ring-2 ring-primary scale-[1.02]' : 'opacity-60 hover:opacity-100'}`}>
      <img className="w-full h-full object-cover" src={theme.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80'} alt={theme.name} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      <div className="absolute bottom-2 left-2"><p className="text-white text-[10px] font-bold uppercase">{theme.name}</p></div>
      {isSelected && <div className="absolute top-2 right-2 bg-primary text-white p-1 rounded-full flex items-center justify-center shadow-lg"><span className="material-icons-round text-[12px]">check</span></div>}
    </div>
  </div>
);

interface UploadViewProps {
  partnerA: string | null;
  partnerB: string | null;
  onPartnerAChange: (base64: string) => void;
  onPartnerBChange: (base64: string) => void;
  selectedTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  onGenerate: () => void;
  onOpenProfile: () => void;
  onOpenCreateTheme: () => void;
  customThemes: Theme[];
  error: string | null;
}

const UploadView: React.FC<UploadViewProps> = ({
  partnerA, partnerB, onPartnerAChange, onPartnerBChange,
  selectedTheme, onThemeChange, onGenerate, onOpenProfile,
  onOpenCreateTheme, customThemes, error
}) => {
  const fileInputARef = useRef<HTMLInputElement>(null);
  const fileInputBRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<'romantic' | 'styles'>('romantic');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const themesToDisplay = category === 'romantic' ? ROMANTIC_THEMES : ART_STYLES;

  return (
    <div className="flex flex-col">
      <section className="mb-6">
        <h2 className="text-2xl font-bold leading-tight mb-2">Create Your Story</h2>
        <p className="text-slate-400 text-sm">Combine two souls into one artistic masterpiece.</p>
      </section>

      {error && <div className="mb-6 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-xs">{error}</div>}

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[
          { ref: fileInputARef, data: partnerA, label: 'Partner A', setter: onPartnerAChange },
          { ref: fileInputBRef, data: partnerB, label: 'Partner B', setter: onPartnerBChange }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-3">
            <input type="file" className="hidden" ref={item.ref} accept="image/*" onChange={(e) => handleFileChange(e, item.setter)} />
            <div onClick={() => item.ref.current?.click()} className={`w-full aspect-[4/5] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 relative group overflow-hidden cursor-pointer transition-all ${item.data ? 'border-primary' : 'border-primary/30 bg-primary/5'}`}>
              {item.data ? <img src={item.data} className="absolute inset-0 w-full h-full object-cover" alt={item.label} /> : (
                <>
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary"><span className="material-icons-round">add_a_photo</span></div>
                  <span className="text-[10px] font-medium text-primary uppercase tracking-widest">{item.label}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="pb-4">
        <div className="flex bg-white/5 p-1 rounded-xl mb-6">
          <button onClick={() => setCategory('romantic')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${category === 'romantic' ? 'bg-primary text-white shadow-sm' : 'text-slate-400'}`}>ROMANTIC</button>
          <button onClick={() => setCategory('styles')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${category === 'styles' ? 'bg-primary text-white shadow-sm' : 'text-slate-400'}`}>ART STYLES</button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 hide-scrollbar -mx-6 px-6">
          <div onClick={onOpenCreateTheme} className="flex-shrink-0 w-32 aspect-[3/4] rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary transition-colors bg-white/5">
            <span className="material-icons-round text-primary text-3xl">add</span>
            <span className="text-[10px] font-bold text-white/40 uppercase">Custom</span>
          </div>
          {customThemes.map(theme => (
            <ThemeCard key={theme.id} theme={theme} isSelected={selectedTheme.id === theme.id} onClick={() => onThemeChange(theme)} />
          ))}
          {themesToDisplay.map((theme) => (
            <ThemeCard key={theme.id} theme={theme} isSelected={selectedTheme.id === theme.id} onClick={() => onThemeChange(theme)} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default UploadView;
