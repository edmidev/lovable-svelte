import { fade, fly, scale, blur } from 'svelte/transition';
import { cubicOut, backOut } from 'svelte/easing';

export const presets = {
  fade: {
    transition: fade,
    defaultDuration:600
  },
  
  'fly-up': {
    transition: fly,
    params: { y: 30, easing: cubicOut },
    defaultDuration: 600
  },
  
  'fly-down': {
    transition: fly,
    params: { y: -30, easing: cubicOut },
    defaultDuration: 600
  },
  
  'fly-left': {
    transition: fly,
    params: { x: 30, easing: cubicOut },
    defaultDuration: 600
  },
  
  'fly-right': {
    transition: fly,
    params: { x: -30, easing: cubicOut },
    defaultDuration: 600
  },
  
  'scale': {
    transition: scale,
    params: { start: 0.95, easing: backOut },
    defaultDuration:500
  },
  
  'scale-up': {
    transition: scale,
    params: { start: 0.9, easing: backOut },
    defaultDuration: 400
  },
  
  'blur': {
    transition: blur,
    params: { amount: 10 },
    defaultDuration: 600
  }
} as const;

export type PresetName = keyof typeof presets;