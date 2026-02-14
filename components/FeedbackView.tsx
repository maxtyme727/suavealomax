
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

interface FeedbackViewProps {
  onBack: () => void;
}

const FeedbackView: React.FC<FeedbackViewProps> = ({ onBack }) => {
  const [feedbackType, setFeedbackType] = useState<'suggestion' | 'bug' | 'compliment'>('suggestion');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [thankYouMessage, setThankYouMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!message.trim()) return;

    setIsSubmitting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // We simulate sending it to a backend, but use the AI to generate a suave thank you response.
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `A user has submitted the following ${feedbackType} for our app 'Suave a lo Max': "${message}". 
        Act as Suave a lo Max and provide a charming, witty, and sophisticated 2-sentence response thanking them for their contribution.`,
      });

      setThankYouMessage(response.text || "Thank you for your sophisticated insight. We shall reflect upon it with the utmost care.");
    } catch (error) {
      console.error(error);
      setThankYouMessage("Your feedback has been received. Your contribution to excellence is appreciated.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-dark p-6">
      <header className="pt-6 pb-8 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">Feedback</h2>
        <div className="w-10 h-10"></div>
      </header>

      {thankYouMessage ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 px-4 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-4">
            <span className="material-icons-round text-primary text-5xl">auto_awesome</span>
          </div>
          <h3 className="text-2xl font-cursive text-white">Magnificent</h3>
          <p className="text-slate-300 italic leading-relaxed">{thankYouMessage}</p>
          <button 
            onClick={onBack}
            className="mt-8 px-10 py-3 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/30 active:scale-95 transition-all"
          >
            RETURN TO ME
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col space-y-8 overflow-y-auto hide-scrollbar pb-10">
          <section className="space-y-4">
            <h3 className="text-2xl font-bold leading-tight">What's on your mind?</h3>
            <p className="text-slate-400 text-sm">Every masterpiece requires continuous refinement. Share your thoughts with us.</p>
          </section>

          <div className="flex gap-2">
            {(['suggestion', 'bug', 'compliment'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFeedbackType(type)}
                className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl border transition-all ${
                  feedbackType === type 
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white/5 border-white/10 text-slate-500 hover:border-primary/50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-2 flex-1 flex flex-col">
            <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your refined thoughts go here..."
              className="flex-1 w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-sm text-white focus:border-primary outline-none resize-none transition-all placeholder-slate-600 shadow-inner min-h-[150px]"
            />
          </div>

          <button 
            onClick={handleSubmit}
            disabled={!message.trim() || isSubmitting}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/40 disabled:opacity-30 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-3 overflow-hidden group relative"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            ) : (
              <>
                <span className="material-icons-round text-xl">send</span>
                <span>SUBMIT INSIGHT</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default FeedbackView;
