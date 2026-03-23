<script lang="ts">
  import type { FooterProps } from '$lib/types';
  import type { FooterVariant } from '$lib/types/variants';
  import Simple from './Simple.svelte';
  import Extended from './Extended.svelte';
  
  let { variant = 'simple', ...props }: FooterProps & { variant?: FooterVariant } = $props();
  
  const variants: Record<string, typeof Simple> = {
    simple: Simple,
    extended: Extended,
    minimal: Simple // fallback until Minimal component is implemented
  };
  
  const Component = $derived(variants[variant ?? 'simple'] || Simple);
</script>

<Component {...props} />