
import React from 'react';

interface SuaveGoatProps {
  className?: string;
  mood?: 'suave' | 'thinking' | 'wink';
}

const SuaveGoat: React.FC<SuaveGoatProps> = ({ className, mood = 'suave' }) => {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
        {/* Tuxedo Body */}
        <path d="M60 180 Q100 160 140 180 L150 200 H50 Z" fill="#1a1a1a" />
        <path d="M100 165 L80 200 H120 Z" fill="#ffffff" /> {/* Shirt */}
        <path d="M100 170 L90 175 L100 180 L110 175 Z" fill="#ec1380" /> {/* Bowtie */}
        
        {/* Head */}
        <path d="M100 40 C60 40 50 80 70 140 Q100 160 130 140 C150 80 140 40 100 40" fill="#e5e5e5" />
        
        {/* Horns */}
        <path d="M80 45 Q60 10 40 30" fill="none" stroke="#666" strokeWidth="12" strokeLinecap="round" />
        <path d="M120 45 Q140 10 160 30" fill="none" stroke="#666" strokeWidth="12" strokeLinecap="round" />
        
        {/* Face Details */}
        <path d="M85 90 Q85 85 90 85" fill="none" stroke="#333" strokeWidth="2" /> {/* Eyebrow */}
        <path d="M115 90 Q115 85 110 85" fill="none" stroke="#333" strokeWidth="2" /> {/* Eyebrow */}
        
        {mood === 'suave' && (
          <>
            <circle cx="85" cy="100" r="4" fill="#333" />
            <circle cx="115" cy="100" r="4" fill="#333" />
            <path d="M90 130 Q100 140 110 130" fill="none" stroke="#ec1380" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        
        {mood === 'wink' && (
          <>
            <circle cx="85" cy="100" r="4" fill="#333" />
            <path d="M110 100 Q115 105 120 100" fill="none" stroke="#333" strokeWidth="3" />
            <path d="M90 130 Q105 145 110 130" fill="none" stroke="#ec1380" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {mood === 'thinking' && (
          <>
            <circle cx="85" cy="100" r="3" fill="#333" />
            <circle cx="115" cy="100" r="3" fill="#333" />
            <path d="M95 130 H105" fill="none" stroke="#666" strokeWidth="2" />
            <circle cx="115" cy="100" r="10" fill="none" stroke="#ec1380" strokeWidth="1" opacity="0.5" /> {/* Monocle hint */}
          </>
        )}

        {/* Small Rose */}
        <path d="M110 135 L125 145" fill="none" stroke="#4a7c44" strokeWidth="2" />
        <circle cx="125" cy="145" r="5" fill="#ec1380" />
      </svg>
    </div>
  );
};

export default SuaveGoat;
