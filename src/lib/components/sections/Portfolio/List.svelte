<script lang="ts">
  import type { PortfolioProps } from '$lib/types';
  import { ArrowRight } from 'lucide-svelte';
  
  let { title, subtitle, projects }: PortfolioProps = $props();
</script>

<section id="proyectos" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
        {title}
      </h2>
      {#if subtitle}
        <p class="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          {subtitle}
        </p>
      {/if}
    </div>
    
    <div class="space-y-6 max-w-4xl mx-auto">
      {#each projects as project}
        <div class="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
          <img 
            src={project.image} 
            alt={project.title}
            class="w-full md:w-64 h-48 object-cover"
            loading="lazy"
          />
          <div class="flex-1 p-6 flex flex-col justify-between">
            <div>
              <span class="text-xs font-medium text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {project.category}
              </span>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-2">
                {project.title}
              </h3>
              {#if project.description}
                <p class="text-slate-600 dark:text-slate-300 text-sm">
                  {project.description}
                </p>
              {/if}
            </div>
            <div class="flex flex-wrap gap-2 mt-4">
              {#each project.tags as tag}
                <span class="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-full">
                  {tag}
                </span>
              {/each}
            </div>
          </div>
          <div class="p-6 flex items-center">
            <a 
              href="#"
              class="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors"
            >
              <ArrowRight class="w-5 h-5" />
            </a>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>