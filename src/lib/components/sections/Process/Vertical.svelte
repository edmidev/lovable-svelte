<script lang="ts">
  import type { ProcessProps } from '$lib/types';
  import * as Icons from 'lucide-svelte';
  
  let { title, subtitle, steps }: ProcessProps = $props();
</script>

<section class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max max-w-3xl">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
        {title}
      </h2>
      {#if subtitle}
        <p class="text-lg text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      {/if}
    </div>
    
    <div class="space-y-8">
      {#each steps as step, i}
        {@const Icon = Icons[step.icon as keyof typeof Icons] || Icons.Circle}
        <div class="flex gap-6">
          <div class="flex-shrink-0">
            <div class="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {step.number}
            </div>
            {#if i < steps.length - 1}
              <div class="w-0.5 h-full bg-indigo-200 dark:bg-indigo-800 mx-auto mt-2"></div>
            {/if}
          </div>
          <div class="flex-1 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
            <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {step.title}
            </h3>
            <p class="text-slate-600 dark:text-slate-300">
              {step.description}
            </p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>