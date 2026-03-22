<script lang="ts">
  import type { StatsProps } from '$lib/types';
  import { onMount } from 'svelte';
  
  let { stats }: StatsProps = $props();
  
  let visible = $state(false);
  let containerRef: HTMLElement;
  
  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    
    if (containerRef) {
      observer.observe(containerRef);
    }
    return () => observer.disconnect();
  });
</script>

<section bind:this={containerRef} class="py-20 bg-indigo-600">
  <div class="container-max">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
      {#each stats as stat}
        <div class="text-center">
          <div class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            {#if visible}
              <span class="inline-block animate-count" data-target={stat.value}>
                {stat.value}
              </span>
            {:else}
              0
            {/if}
            {#if stat.suffix}
              <span class="text-3xl md:text-4xl">{stat.suffix}</span>
            {/if}
          </div>
          <p class="text-indigo-200 font-medium">
            {stat.label}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  @keyframes countUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .animate-count {
    animation: countUp 0.6s ease-out forwards;
  }
</style>