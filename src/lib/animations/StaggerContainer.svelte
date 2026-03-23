<script lang="ts">
  import type { Snippet } from 'svelte';
  import { onMount } from 'svelte';
  
  interface Props {
    staggerDelay?: number;
    children: Snippet<[index: number]>;
  }
  
  let { staggerDelay = 100, children }: Props = $props();
  
  let visible = $state(false);
  let element: HTMLElement;
  
  onMount(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      visible = true;
      return;
    }
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    observer.observe(element);
    return () => observer.disconnect();
  });
</script>

<div bind:this={element} class="stagger-container" style="--stagger-delay: {staggerDelay}ms; --stagger-visible: {visible ? 1 : 0}">
  {@render children(0)}
</div>

<style>
  .stagger-container {
    display: contents;
  }
  
  .stagger-container > :global(*:nth-child(1)) { animation-delay: calc(var(--stagger-delay) * 0); }
  .stagger-container > :global(*:nth-child(2)) { animation-delay: calc(var(--stagger-delay) * 1); }
  .stagger-container > :global(*:nth-child(3)) { animation-delay: calc(var(--stagger-delay) * 2); }
  .stagger-container > :global(*:nth-child(4)) { animation-delay: calc(var(--stagger-delay) * 3); }
  .stagger-container > :global(*:nth-child(5)) { animation-delay: calc(var(--stagger-delay) * 4); }
  .stagger-container > :global(*:nth-child(6)) { animation-delay: calc(var(--stagger-delay) * 5); }
  .stagger-container > :global(*:nth-child(7)) { animation-delay: calc(var(--stagger-delay) * 6); }
  .stagger-container > :global(*:nth-child(8)) { animation-delay: calc(var(--stagger-delay) * 7); }
</style>