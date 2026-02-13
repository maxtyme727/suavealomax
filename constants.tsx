
import { Theme } from './types';

export const ROMANTIC_THEMES: Theme[] = [
  {
    id: 'paris',
    name: 'Paris at Night',
    image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80',
    prompt: 'A romantic couple in front of the illuminated Eiffel Tower in Paris at night. Cinematic lighting, soft glow, realistic photo style.'
  },
  {
    id: 'beach',
    name: 'Sunset Beach',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    prompt: 'A romantic couple on a tropical beach at sunset. Golden hour lighting, calm waves, realistic and emotional atmosphere.'
  },
  {
    id: 'moonlight',
    name: 'Moonlight Serenade',
    image: 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=800&q=80',
    prompt: 'A romantic couple in a dark, beautiful park under a full moon. Silvery lighting, magical atmosphere, realistic photography.'
  }
];

export const ART_STYLES: Theme[] = [
  {
    id: 'cyberpunk',
    name: 'Neon Future',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    prompt: 'A couple in a neon-drenched cyberpunk city. Vibrant pink and cyan lighting, rain-slicked streets, futuristic tech aesthetic.'
  },
  {
    id: 'renaissance',
    name: 'Renaissance Oil',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
    prompt: 'A couple portrait in the style of a classical Renaissance oil painting. Dramatic chiaroscuro lighting, rich textures, fine brushstrokes.'
  },
  {
    id: 'ghibli',
    name: 'Anime Dream',
    image: 'https://images.unsplash.com/photo-1578632738981-4330ce951002?auto=format&fit=crop&w=800&q=80',
    prompt: 'A couple in a Studio Ghibli anime style. Lush hand-painted watercolor backgrounds, soft afternoon sun, whimsical and emotional.'
  },
  {
    id: 'watercolor',
    name: 'Soft Watercolor',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
    prompt: 'A couple portrait in ethereal watercolor style. Fluid edges, soft pastel bleeds, minimalist artistic lines.'
  },
  {
    id: 'gothic',
    name: 'Gothic Eternal',
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80',
    prompt: 'A couple in Gothic Victorian style. Dark ornate architecture, dramatic shadows, lace and velvet textures, moody atmosphere.'
  }
];

export const THEMES = [...ROMANTIC_THEMES, ...ART_STYLES];
