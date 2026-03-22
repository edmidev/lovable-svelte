<script lang="ts">
  import { ArrowUp } from 'lucide-svelte';
  import { onMount } from 'svelte';
  
  let visible = $state(false);
  
  onMount(() => {
    const handleScroll = () => {
      visible = window.scrollY > 500;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  });
  
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

{#if visible}
  <button
    onclick={scrollToTop}
    class="fixed bottom-6 right-6 z-40 w-12 h-12 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center"
    aria-label="Volver arriba"
  >
    <ArrowUp class="w-5 h-5" />
  </button>
{/if}