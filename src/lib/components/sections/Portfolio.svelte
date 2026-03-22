<script lang="ts">
  import type { PortfolioProps } from '$lib/types';
  import { X } from 'lucide-svelte';
  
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
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
        {title}
      </h2>
      {#if subtitle}
        <p class="text-lg text-slate-600 max-w-2xl mx-auto dark:text-slate-300">
          {subtitle}
        </p>
      {/if}
    </div>
    
    <!-- Category Filters -->
    {#if categories}
      <div class="flex flex-wrap justify-center gap-2 mb-12">
        {#each categories as category}
          <button
            onclick={() => activeCategory = category}
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors {activeCategory === category
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'}"
          >
            {category}
          </button>
        {/each}
      </div>
    {/if}
    
    <!-- Projects Grid -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each filteredProjects as project (project.id)}
        <div 
          class="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer dark:bg-slate-800"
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
              <p class="text-slate-300 text-sm mt-2">
                Ver proyecto 
              </p>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Project Modal -->
{#if selectedProject}
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div 
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm dark:bg-black/80"
    onclick={closeModal}
    onkeydown={(e) => e.key === 'Escape' && closeModal()}
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    tabindex="-1"
  >
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div 
      class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto dark:bg-slate-800"
      onclick={(e) => e.stopPropagation()}
    >
      <img 
        src={selectedProject.image} 
        alt={selectedProject.title}
        class="w-full h-64 md:h-80 object-cover rounded-t-2xl"
      />
      <div class="p-8">
        <span class="text-sm font-medium text-indigo-600 uppercase tracking-wider dark:text-indigo-300">
          {selectedProject.category}
        </span>
        <h3 id="modal-title" class="text-2xl font-bold text-slate-900 mt-2 mb-4 dark:text-slate-100">
          {selectedProject.title}
        </h3>
        {#if selectedProject.description}
          <p class="text-slate-600 mb-6 dark:text-slate-300">
            {selectedProject.description}
          </p>
        {/if}
        <div class="flex flex-wrap gap-2 mb-6">
          {#each selectedProject.tags as tag}
            <span class="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full dark:bg-slate-700 dark:text-slate-300">
              {tag}
            </span>
          {/each}
        </div>
        <button
          onclick={closeModal}
          class="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X class="w-5 h-5" />
          Cerrar
        </button>
      </div>
    </div>
  </div>
{/if}