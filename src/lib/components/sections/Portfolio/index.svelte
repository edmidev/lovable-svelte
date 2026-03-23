<script lang="ts">
  import type { PortfolioProps } from '$lib/types';
  import type { PortfolioVariant } from '$lib/types/variants';
  import Grid from './Grid.svelte';
  import List from './List.svelte';
  
  let { variant = 'grid', ...props }: PortfolioProps & { variant?: PortfolioVariant } = $props();
  
  const variants = {
    grid: Grid,
    list: List
  } as const;
  
  const Component = $derived(variants[variant] || Grid);
</script>

<Component {...props} />