<script lang="ts">
  import type { BlogProps } from '$lib/types';
  import type { BlogVariant } from '$lib/types/variants';
  import Grid from './Grid.svelte';
  import Featured from './Featured.svelte';
  
  let { variant = 'grid', ...props }: BlogProps & { variant?: BlogVariant } = $props();
  
  const variants: Record<string, typeof Grid> = {
    grid: Grid,
    featured: Featured,
    list: Grid // fallback until List component is implemented
  };
  
  const Component = $derived(variants[variant ?? 'grid'] || Grid);
</script>

<Component {...props} />