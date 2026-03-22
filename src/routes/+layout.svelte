<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { themeStore } from '$lib/stores/theme.svelte';
  
  let { children } = $props();
  
  onMount(() => {
    themeStore.init();
  });
</script>

<!-- Skip to main content link for accessibility -->
<a 
  href="#main-content"
  class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-indigo-600 focus:text-white focus:font-semibold focus:rounded-lg focus:shadow-lg"
>
  Saltar al contenido principal
</a>

<div class="min-h-screen flex flex-col">
  {@render children()}
</div>

<style>
  /* Custom scrollbar for webkit browsers */
  :global(::-webkit-scrollbar) {
    width: 10px;
  }
  
  :global(::-webkit-scrollbar-track) {
    background: #f1f5f9;
  }
  
  :global(html.dark ::-webkit-scrollbar-track) {
    background: #1e293b;
  }
  
  :global(::-webkit-scrollbar-thumb) {
    background: #94a3b8;
    border-radius: 5px;
  }
  
  :global(html.dark ::-webkit-scrollbar-thumb) {
    background: #475569;
  }
  
  :global(::-webkit-scrollbar-thumb:hover) {
    background: #64748b;
  }
  
  :global(html.dark ::-webkit-scrollbar-thumb:hover) {
    background: #64748b;
  }
  
  /* Smooth scroll behavior */
  :global(html) {
    scroll-behavior: smooth;
  }
  
  /* Selection color */
  :global(::selection) {
    background-color: #4F46E5;
    color: white;
  }
  
  /* Focus visible styles */
  :global(:focus-visible) {
    outline: 2px solid #4F46E5;
    outline-offset: 2px;
  }
</style>