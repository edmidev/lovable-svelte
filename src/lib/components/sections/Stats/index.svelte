<script lang="ts">
  import type { StatsProps } from '$lib/types';
  import type { StatsVariant } from '$lib/types/variants';
  import Cards from './Cards.svelte';
  import Horizontal from './Horizontal.svelte';
  import IconGrid from './IconGrid.svelte';
  
  let { variant = 'cards', ...props }: StatsProps & { variant?: StatsVariant } = $props();
  
  const variants = {
    cards: Cards,
    horizontal: Horizontal,
    'icon-grid': IconGrid
  } as const;
  
  const Component = $derived(variants[variant] || Cards);
</script>

<Component {...props} />