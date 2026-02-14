
import React, { useState, useEffect } from 'react';
import { AppView, GeneratedPortrait } from './types';
import StudioView from './components/StudioView';
import AssistantView from './components/AssistantView';
import LiveCoachView from './components/LiveCoachView';
import ProfileView from './components/ProfileView';
import GeneratingView from './components/GeneratingView';
import EditorView from './components/EditorView';
import FeedbackView from './components/FeedbackView';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('studio');
  const [gallery, setGallery] = useState<GeneratedPortrait[]>([]);
  const [activePortrait, setActivePortrait] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('eros_gallery');
    if (saved) setGallery(JSON.parse(saved));
  }, []);

  const saveToGallery = (imageUrl: string) => {
    const newItem = { imageUrl, themeId: 'custom', id: Date.now().toString(), timestamp: Date.now() };
    const updated = [newItem, ...gallery];
    setGallery(updated);
    localStorage.setItem('eros_gallery', JSON.stringify(updated));
    setActivePortrait(imageUrl);
    setView('editor');
  };

  return (
    <div className="flex justify-center min-h-screen bg-black">
      <div className="w-full max-w-[430px] h-screen bg-background-dark relative flex flex-col overflow-hidden shadow-2xl border-x border-white/5">
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden">
          {isGenerating && <GeneratingView themeName="Magic" />}
          {!isGenerating && (
            <>
              {view === 'studio' && <StudioView onGenerate={saveToGallery} onLoading={setIsGenerating} />}
              {view === 'assistant' && <AssistantView />}
              {view === 'live' && <LiveCoachView />}
              {view === 'profile' && (
                <ProfileView 
                  gallery={gallery} 
                  onBack={() => setView('studio')} 
                  onSelectPortrait={(p) => { setActivePortrait(p.imageUrl); setView('editor'); }}
                  onOpenFeedback={() => setView('feedback')}
                />
              )}
              {view === 'editor' && activePortrait && (
                <EditorView imageUrl={activePortrait} onBack={() => setView('studio')} onReset={() => setView('studio')} />
              )}
              {view === 'feedback' && (
                <FeedbackView onBack={() => setView('profile')} />
              )}
            </>
          )}
        </div>

        {/* Bottom Navigation */}
        {view !== 'generating' && view !== 'editor' && view !== 'feedback' && (
          <nav className="h-20 glass border-t border-white/10 flex items-center justify-around px-6 pb-2">
            <NavBtn icon="auto_awesome" label="Studio" active={view === 'studio'} onClick={() => setView('studio')} />
            <NavBtn icon="chat_bubble" label="Coach" active={view === 'assistant'} onClick={() => setView('assistant')} />
            <NavBtn icon="graphic_eq" label="Live" active={view === 'live'} onClick={() => setView('live')} />
            <NavBtn icon="person" label="Me" active={view === 'profile'} onClick={() => setView('profile')} />
          </nav>
        )}
      </div>
    </div>
  );
};

const NavBtn = ({ icon, label, active, onClick }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-primary' : 'text-white/40 hover:text-white/60'}`}>
    <span className={`material-icons-round text-2xl ${active ? 'scale-110' : ''}`}>{icon}</span>
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);

export default App;
