<script lang="ts">
  import type { StatsProps } from '$lib/types';
  
  let { stats }: StatsProps = $props();
  
  // Calculate max value for percentage bars
  const maxValue = $derived(Math.max(...stats.map(s => s.value)));
</script>

<section class="py-20 bg-indigo-600">
  <div class="container-max">
    <div class="space-y-8">
      {#each stats as stat}
        <div>
          <div class="flex justify-between mb-2">
            <span class="text-white font-semibold text-lg">{stat.label}</span>
            <span class="text-indigo-200 font-bold text-lg">
              {stat.value}{stat.suffix || ''}
            </span>
          </div>
          <div class="h-4 bg-indigo-800 rounded-full overflow-hidden">
            <div 
              class="h-full bg-white rounded-full transition-all duration-1000 ease-out"
              style="width: {Math.min((stat.value / maxValue) * 100, 100)}%"
            ></div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>