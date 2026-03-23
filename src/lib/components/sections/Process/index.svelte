<script lang="ts">
  import type { ProcessProps } from '$lib/types';
  import type { ProcessVariant } from '$lib/types/variants';
  import Horizontal from './Horizontal.svelte';
  import Vertical from './Vertical.svelte';
  import Cards from './Cards.svelte';
  
  let { variant = 'horizontal', ...props }: ProcessProps & { variant?: ProcessVariant } = $props();
  
  const variants = {
    horizontal: Horizontal,
    vertical: Vertical,
    cards: Cards
  } as const;
  
  const Component = $derived(variants[variant] || Horizontal);
</script>

<Component {...props} />