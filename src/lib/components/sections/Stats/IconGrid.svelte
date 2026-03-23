<script lang="ts">
  import type { StatsProps } from '$lib/types';
  import { Users, Calendar, Award, ThumbsUp } from 'lucide-svelte';
  import { onMount } from 'svelte';
  
  let { stats }: StatsProps = $props();
  
  let visible = $state(false);
  let containerRef: HTMLElement;
  
  const icons = [Users, Calendar, Award, ThumbsUp];
  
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

<section bind:this={containerRef} class="py-20 bg-white dark:bg-slate-900">
  <div class="container-max">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
      {#each stats as stat, i}
        {@const Icon = icons[i % icons.length]}
        <div class="text-center">
          <div class="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Icon class="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-2">
            {#if visible}
              <span class="inline-block animate-count">{stat.value}</span>
            {:else}
              0
            {/if}
            {#if stat.suffix}
              <span class="text-2xl">{stat.suffix}</span>
            {/if}
          </div>
          <p class="text-slate-600 dark:text-slate-300 font-medium">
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