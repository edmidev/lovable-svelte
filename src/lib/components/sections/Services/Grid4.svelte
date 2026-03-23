<script lang="ts">
  import type { ServicesProps } from '$lib/types';
  import { Code, Smartphone, Palette, Cpu } from 'lucide-svelte';
  
  const iconMap: Record<string, typeof Code> = {
    'code-2': Code,
    'code': Code,
    'smartphone': Smartphone,
    'palette': Palette,
    'cpu': Cpu
  };
  
  let { title, subtitle, services }: ServicesProps = $props();
</script>

<section id="servicios" class="section-padding bg-slate-50 dark:bg-slate-800/50">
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
      {#each services as service}
        {@const ServiceIcon = iconMap[service.icon] || Code}
        <div class="bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div class="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
            <ServiceIcon class="w-7 h-7 text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            {service.title}
          </h3>
          <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
            {service.description}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>