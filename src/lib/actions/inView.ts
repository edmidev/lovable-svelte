import type { InViewOptions } from '$lib/animations/types';

export function inView(
  node: HTMLElement, 
  options: InViewOptions = {}
) {
  const { threshold = 0.2, once = true } = options;
  
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        node.dispatchEvent(new CustomEvent('enterView'));
        if (once) observer.disconnect();
      } else if (!once) {
        node.dispatchEvent(new CustomEvent('leaveView'));
      }
    },
    { threshold }
  );
  
  observer.observe(node);
  
  return {
    destroy() {
      observer.disconnect();
    }
  };
}