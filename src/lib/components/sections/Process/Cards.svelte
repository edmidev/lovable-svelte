<script lang="ts">
  import type { ProcessProps } from '$lib/types';
  import { Circle, Briefcase, Search, FileText, Rocket } from 'lucide-svelte';
  
  const iconMap: Record<string, typeof Circle> = {
    'briefcase': Briefcase,
    'search': Search,
    'file-text': FileText,
    'rocket': Rocket,
    'circle': Circle
  };
  
  let { title, subtitle, steps }: ProcessProps = $props();
</script>

<section class="section-padding bg-white dark:bg-slate-900">
  <div class="container-max">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
        {title}
      </h2>
      {#if subtitle}
        <p class="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          {subtitle}
        </p>
      {/if}
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each steps as step}
        {@const Icon = iconMap[step.icon] || Circle}
        <div class="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
          <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-4">
            <Icon class="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <span class="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            Paso {step.number}
          </span>
          <h3 class="text-lg font-bold text-slate-900 dark:text-slate-100 mt-2 mb-3">
            {step.title}
          </h3>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            {step.description}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>