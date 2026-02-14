
import React from 'react';
import { GeneratedPortrait } from '../types';

interface ProfileViewProps {
  gallery: GeneratedPortrait[];
  onBack: () => void;
  onSelectPortrait: (p: GeneratedPortrait) => void;
  onOpenFeedback: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ gallery, onBack, onSelectPortrait, onOpenFeedback }) => {
  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="px-6 pt-12 pb-6 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">Suave Gallery</h2>
        <div className="w-10 h-10"></div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-10 hide-scrollbar">
        <div className="flex items-center gap-4 mb-6 p-5 bg-gradient-to-br from-card-dark to-background-dark rounded-2xl border border-white/5 shadow-xl">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center p-2 border border-primary/20">
            <span className="material-icons-round text-primary text-4xl">person_outline</span>
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">Sophisticated User</h3>
            <p className="text-xs text-primary font-bold tracking-widest uppercase mt-1">{gallery.length} Creations</p>
            <div className="mt-2 flex gap-1">
              {[1,2,3].map(i => <span key={i} className="material-icons-round text-primary text-xs">star</span>)}
            </div>
          </div>
        </div>

        {/* Feedback Affordance */}
        <button 
          onClick={onOpenFeedback}
          className="w-full mb-8 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-between transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-icons-round">feedback</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Help us improve</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Send Feedback</p>
            </div>
          </div>
          <span className="material-icons-round text-slate-600 group-hover:text-primary group-hover:translate-x-1 transition-all">chevron_right</span>
        </button>

        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Recent Works</h4>
          <span className="material-icons-round text-slate-500">grid_view</span>
        </div>

        {gallery.length === 0 ? (
          <div className="flex flex-col h-64 items-center justify-center text-slate-500 gap-6 opacity-50">
             <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center">
                <span className="material-icons-round text-5xl">image_not_supported</span>
             </div>
            <p className="text-sm font-medium">Your suave gallery is waiting for its first addition.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {gallery.map(item => (
              <div 
                key={item.id} 
                onClick={() => onSelectPortrait(item)}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer border border-white/5 shadow-lg"
              >
                <img src={item.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Saved masterpiece" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end pb-4">
                  <div className="bg-primary/90 p-2 rounded-full mb-2">
                    <span className="material-icons-round text-white text-sm">edit</span>
                  </div>
                  <span className="text-[10px] text-white font-bold uppercase tracking-widest">Refine</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileView;
