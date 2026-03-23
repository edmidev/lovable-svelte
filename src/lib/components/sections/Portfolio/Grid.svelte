<script lang="ts">
  import type { PortfolioProps } from '$lib/types';
  import { X } from 'lucide-svelte';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, subtitle, projects, categories }: PortfolioProps = $props();
  
  let activeCategory = $state('Todos');
  let selectedProject = $state<typeof projects[0] | null>(null);
  
  let filteredProjects = $derived(
    activeCategory === 'Todos' 
      ? projects 
      : projects.filter(p => p.category === activeCategory)
  );
  
  function openModal(project: typeof projects[0]) {
    selectedProject = project;
    document.body.style.overflow = 'hidden';
  }
  
  function closeModal() {
    selectedProject = null;
    document.body.style.overflow = '';
  }
</script>

<section id="proyectos" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-12">
      <AnimateOnScroll animation="fade">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          {title}
        </h2>
      </AnimateOnScroll>
      {#if subtitle}
        <AnimateOnScroll animation="fly-up" delay={100}>
          <p class="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </AnimateOnScroll>
      {/if}
    </div>
    
    {#if categories}
      <AnimateOnScroll animation="fly-up" delay={200}>
        <div class="flex flex-wrap justify-center gap-2 mb-12">
          {#each categories as category}
            <button
              onclick={() => activeCategory = category}
              class="px-4 py-2 rounded-full text-sm font-medium transition-colors {activeCategory === category
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-700 dark:text-slate-300 text-slate-600 hover:bg-slate-100'}"
            >
              {category}
            </button>
          {/each}
        </div>
      </AnimateOnScroll>
    {/if}
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each filteredProjects as project, i (project.id)}
        <AnimateOnScroll animation="fly-up" delay={i * 50}>
          <div 
            class="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            onclick={() => openModal(project)}
            role="button"
            tabindex="0"
            onkeydown={(e) => e.key === 'Enter' && openModal(project)}
          >
            <img 
              src={project.image} 
              alt={project.title}
              class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span class="text-xs font-medium text-indigo-300 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 class="text-xl font-bold text-white mt-1">
                  {project.title}
                </h3>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>

{#if selectedProject}
  <div 
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    onclick={closeModal}
    role="dialog"
    aria-modal="true"
    onkeydown={(e) => e.key === 'Escape' && closeModal()}
    tabindex="-1"
  >
    <div 
      class="bg-white dark:bg-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
      onclick={(e) => e.stopPropagation()}
    >
      <img 
        src={selectedProject.image} 
        alt={selectedProject.title}
        class="w-full h-64 md:h-80 object-cover rounded-t-2xl"
      />
      <div class="p-8">
        <span class="text-sm font-medium text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
          {selectedProject.category}
        </span>
        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
          {selectedProject.title}
        </h3>
        {#if selectedProject.description}
          <p class="text-slate-600 dark:text-slate-300 mb-6">
            {selectedProject.description}
          </p>
        {/if}
        <div class="flex flex-wrap gap-2 mb-6">
          {#each selectedProject.tags as tag}
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm rounded-full">
              {tag}
            </span>
          {/each}
        </div>
        <button
          onclick={closeModal}
          class="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X class="w-5 h-5" />
          Cerrar
        </button>
      </div>
    </div>
  </div>
{/if}