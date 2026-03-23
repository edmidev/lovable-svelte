<script lang="ts">
  import { onMount } from 'svelte';
  import { cubicOut } from 'svelte/easing';
  
  interface Props {
    value: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
    decimals?: number;
  }
  
  let { 
    value, 
    duration = 2000, 
    suffix = '',
    prefix = '',
    decimals = 0 
  }: Props = $props();
  
  let currentValue = $state(0);
  let element: HTMLElement;
  let hasAnimated = $state(false);
  
  // Easing function for smooth animation
  function easeOutQuad(t: number): number {
    return t * (2 - t);
  }
  
  function animateValue(start: number, end: number, durationMs: number) {
    const startTime = performance.now();
    
    function update(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const easedProgress = cubicOut(progress);
      
      currentValue = start + (end - start) * easedProgress;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    
    requestAnimationFrame(update);
  }
  
  onMount(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      currentValue = value;
      return;
    }
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          animateValue(0, value, duration);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    
    observer.observe(element);
    return () => observer.disconnect();
  });
</script>

<span bind:this={element}>
  {prefix}{currentValue.toFixed(decimals)}{suffix}
</span>