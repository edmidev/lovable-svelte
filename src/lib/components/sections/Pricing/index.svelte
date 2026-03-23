<script lang="ts">
  import type { PricingProps } from '$lib/types';
  import type { PricingVariant } from '$lib/types/variants';
  import Cards from './Cards.svelte';
  import Toggle from './Toggle.svelte';
  
  let { variant = 'cards', ...props }: PricingProps & { variant?: PricingVariant } = $props();
  
  const variants: Record<string, typeof Cards> = {
    cards: Cards,
    toggle: Toggle,
    table: Cards // fallback until Table component is implemented
  };
  
  const Component = $derived(variants[variant] || Cards);
</script>

<Component {...props} />