<script lang="ts">
  import type { AboutProps } from '$lib/types';
  import type { AboutVariant } from '$lib/types/variants';
  import ImageRight from './ImageRight.svelte';
  import ImageLeft from './ImageLeft.svelte';
  import FullWidth from './FullWidth.svelte';
  
  let { variant = 'image-right', ...props }: AboutProps & { variant?: AboutVariant } = $props();
  
  const variants = {
    'image-right': ImageRight,
    'image-left': ImageLeft,
    'full-width': FullWidth
  } as const;
  
  const Component = $derived(variants[variant] || ImageRight);
</script>

<Component {...props} />