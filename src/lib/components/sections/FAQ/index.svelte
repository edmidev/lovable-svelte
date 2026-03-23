<script lang="ts">
  import type { FAQProps } from '$lib/types';
  import type { FAQVariant } from '$lib/types/variants';
  import Accordion from './Accordion.svelte';
  import TwoColumn from './TwoColumn.svelte';
  
  let { variant = 'accordion', ...props }: FAQProps & { variant?: FAQVariant } = $props();
  
  const variants: Record<string, typeof Accordion> = {
    accordion: Accordion,
    'two-column': TwoColumn,
    tabs: Accordion // fallback until Tabs component is implemented
  };
  
  const Component = $derived(variants[variant ?? 'accordion'] || Accordion);
</script>

<Component {...props} />