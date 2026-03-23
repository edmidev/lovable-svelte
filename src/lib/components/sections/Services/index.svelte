<script lang="ts">
  import type { ServicesProps } from '$lib/types';
  import type { ServicesVariant } from '$lib/types/variants';
  import Grid4 from './Grid4.svelte';
  import Grid2 from './Grid2.svelte';
  import List from './List.svelte';
  
  let { variant = 'grid-4', ...props }: ServicesProps & { variant?: ServicesVariant } = $props();
  
  const variants = {
    'grid-4': Grid4,
    'grid-2': Grid2,
    'grid-3': Grid4, // fallback to Grid4
    'list': List
  } as const;
  
  const Component = $derived(variants[variant] || Grid4);
</script>

<Component {...props} />