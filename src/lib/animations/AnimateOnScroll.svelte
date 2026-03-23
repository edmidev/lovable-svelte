<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, fly, scale, blur } from 'svelte/transition';
  import { cubicOut, backOut } from 'svelte/easing';
  import type { Snippet } from 'svelte';
  import type { AnimationType } from './types';
  
  interface Props {
    animation?: AnimationType;
    delay?: number;
    duration?: number;
    threshold?: number;
    once?: boolean;
    easing?: (t: number) => number;
    children: Snippet;
  }
  
  let { 
    animation = 'fade', 
    delay = 0, 
    duration = 600, 
    threshold = 0.2,
    once = true,
    easing = cubicOut,
    children 
  }: Props = $props();
  
  let visible = $state(false);
  let element: HTMLElement;
  
  onMount(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      visible = true;
      return;
    }
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          if (once) observer.disconnect();
        } else if (!once) {
          visible = false;
        }
      },
      { threshold }
    );
    
    observer.observe(element);
    return () => observer.disconnect();
  });
</script>

<div bind:this={element}>
  {#if visible}
    {#if animation === 'fade'}
      <div in:fade={{ duration, delay }}>
        {@render children()}
      </div>
    {:else if animation === 'fly-up'}
      <div in:fly={{ y: 30, duration, delay, easing }}>
        {@render children()}
      </div>
    {:else if animation === 'fly-down'}
      <div in:fly={{ y: -30, duration, delay, easing }}>
        {@render children()}
      </div>
    {:else if animation === 'fly-left'}
      <div in:fly={{ x: 30, duration, delay, easing }}>
        {@render children()}
      </div>
    {:else if animation === 'fly-right'}
      <div in:fly={{ x: -30, duration, delay, easing }}>
        {@render children()}
      </div>
    {:else if animation === 'scale'}
      <div in:scale={{ start: 0.9, duration, delay, easing: backOut }}>
        {@render children()}
      </div>
    {:else if animation === 'blur'}
      <div in:blur={{ amount: 10, duration, delay }}>
        {@render children()}
      </div>
    {:else}
      <div in:fade={{ duration, delay }}>
        {@render children()}
      </div>
    {/if}
  {:else}
    <div class="opacity-0">
      {@render children()}
    </div>
  {/if}
</div>