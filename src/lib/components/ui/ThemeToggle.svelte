<script lang="ts">
  import { Sun, Moon } from 'lucide-svelte';
  import { themeStore } from '$lib/stores/theme.svelte';
</script>

<button
  onclick={themeStore.toggle}
  class="relative w-14 h-7 rounded-full transition-colors duration-200 {themeStore.isDark ? 'bg-indigo-600' : 'bg-slate-200'} focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
  aria-label={themeStore.isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
>
  <span 
    class="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 flex items-center justify-center {themeStore.isDark ? 'left-8' : 'left-1'}"
  >
    {#if themeStore.isDark}
      <Moon class="w-3 h-3 text-indigo-600" />
    {:else}
      <Sun class="w-3 h-3 text-amber-500" />
    {/if}
  </span>
</button>