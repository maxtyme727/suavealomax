
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';

const LiveCoachView: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState('Ready to talk');
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Manual encode/decode implementations as per guidelines
  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const decodeAudioData = async (
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
  ): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const startSession = async () => {
    // API key selection check is mandatory for Gemini 3 and 2.5 series
    const aistudio = (window as any).aistudio;
    if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
      const hasKey = await aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await aistudio.openSelectKey();
      }
    }

    setIsActive(true);
    setStatus('Connecting...');
    
    // Create instance inside startSession for up-to-date API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const outputNode = audioContextRef.current.createGain();
    outputNode.connect(audioContextRef.current.destination);

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setStatus('Coach is listening...');
          const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
          const source = inputCtx.createMediaStreamSource(stream);
          const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
          
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const l = inputData.length;
            const int16 = new Int16Array(l);
            for (let i = 0; i < l; i++) {
              int16[i] = inputData[i] * 32768;
            }
            const base64 = encode(new Uint8Array(int16.buffer));
            
            // Solely rely on sessionPromise resolution before sending data
            sessionPromise.then(session => {
              session.sendRealtimeInput({ media: { data: base64, mimeType: 'audio/pcm;rate=16000' } });
            });
          };
          
          source.connect(scriptProcessor);
          scriptProcessor.connect(inputCtx.destination);
        },
        onmessage: async (message: LiveServerMessage) => {
          const base64 = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
          if (base64 && audioContextRef.current) {
            const audioBuffer = await decodeAudioData(
              decode(base64),
              audioContextRef.current,
              24000,
              1,
            );

            const source = audioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContextRef.current.destination);
            
            // Manage scheduling for gapless audio playback
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, audioContextRef.current.currentTime);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += audioBuffer.duration;
            sourcesRef.current.add(source);
            source.onended = () => sourcesRef.current.delete(source);
          }
          if (message.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => {
              try { s.stop(); } catch (e) {}
            });
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onerror: (e: any) => { 
          console.error(e); 
          setStatus('Error occurred'); 
          // Re-prompt for key on potential project misconfiguration
          if (e.message?.includes("Requested entity was not found.")) {
             (window as any).aistudio?.openSelectKey();
          }
        },
        onclose: () => { setStatus('Session closed'); setIsActive(false); }
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
        systemInstruction: 'You are an expert romantic dating coach. Provide high-quality, witty, and effective advice on relationships, texting, and first dates. Keep your responses concise, human-like, and charming.'
      }
    });

    sessionRef.current = await sessionPromise;
  };

  const stopSession = () => {
    sessionRef.current?.close();
    setIsActive(false);
    setStatus('Ready to talk');
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  return (
    <div className="flex flex-col h-full items-center justify-center bg-background-dark p-6 text-center">
      <div className={`w-48 h-48 rounded-full flex items-center justify-center relative transition-all duration-500 ${
        isActive ? 'scale-110 shadow-[0_0_50px_rgba(236,19,128,0.4)]' : ''
      }`}>
        <div className={`absolute inset-0 rounded-full border-2 border-primary/20 ${isActive ? 'animate-ping' : ''}`}></div>
        <div className={`absolute inset-4 rounded-full border-2 border-primary/40 ${isActive ? 'animate-[ping_1.5s_infinite_0.5s]' : ''}`}></div>
        <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center z-10">
          <span className="material-icons-round text-white text-5xl">graphic_eq</span>
        </div>
      </div>
      
      <h2 className="mt-12 text-2xl font-bold">Coach Call</h2>
      <p className="mt-2 text-slate-400 text-sm max-w-[250px]">{status}</p>
      
      <div className="mt-12 w-full space-y-4">
        {!isActive ? (
          <button 
            onClick={startSession}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/30 active:scale-95 transition-all"
          >
            START SESSION
          </button>
        ) : (
          <button 
            onClick={stopSession}
            className="w-full py-4 bg-red-500/20 border border-red-500/50 text-red-500 rounded-2xl font-bold active:scale-95 transition-all"
          >
            END SESSION
          </button>
        )}
      </div>

      <div className="mt-8 flex gap-2">
        {[1,2,3,4,5].map(i => (
          <div key={i} className={`w-1 h-8 bg-primary/20 rounded-full transition-all duration-150 ${
            isActive ? `animate-pulse h-${Math.floor(Math.random()*10+4)} bg-primary` : ''
          }`}></div>
        ))}
      </div>
    </div>
  );
};

export default LiveCoachView;
