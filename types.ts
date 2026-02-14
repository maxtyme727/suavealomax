
export interface Theme {
  id: string;
  name: string;
  image: string;
  prompt: string;
  isCustom?: boolean;
}

export interface GeneratedPortrait {
  imageUrl: string;
  themeId: string;
  id: string;
  timestamp: number;
}

export type AppView = 'studio' | 'assistant' | 'live' | 'profile' | 'generating' | 'editor' | 'feedback';

export interface ImageAdjustments {
  brightness: number;
  contrast: number;
  saturation: number;
  intensity: number;
}

export interface EditorState {
  mainText: string;
  partnerName: string;
  hearts: Array<{ id: number; x: number; y: number; size: number; rotation: number }>;
  adjustments: ImageAdjustments;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
  thought?: string;
}
