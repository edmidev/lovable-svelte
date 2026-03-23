export type AnimationType = 
  | 'fade'
  | 'fly-up'
  | 'fly-down'
  | 'fly-left'
  | 'fly-right'
  | 'scale'
  | 'blur';

export interface AnimateOnScrollProps {
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  easing?: (t: number) => number;
}

export interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export interface InViewOptions {
  threshold?: number | number[];
  once?: boolean;
  rootMargin?: string;
}