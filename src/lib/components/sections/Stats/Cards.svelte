<script lang="ts">
  import type { StatsProps } from '$lib/types';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  import Counter from '$lib/animations/Counter.svelte';
  
  let { stats }: StatsProps = $props();
</script>

<section class="py-20 bg-indigo-600">
  <div class="container-max">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
      {#each stats as stat, i}
        <AnimateOnScroll animation="scale" delay={i * 100}>
          <div class="text-center">
            <div class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p class="text-indigo-200 font-medium">
              {stat.label}
            </p>
          </div>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>