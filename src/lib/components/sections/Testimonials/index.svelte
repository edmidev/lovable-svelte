<script lang="ts">
  import type { TestimonialsProps } from '$lib/types';
  import type { TestimonialsVariant } from '$lib/types/variants';
  import Grid from './Grid.svelte';
  import Featured from './Featured.svelte';
  
  let { variant = 'grid', ...props }: TestimonialsProps & { variant?: TestimonialsVariant } = $props();
  
  const variants: Record<string, typeof Grid> = {
    grid: Grid,
    featured: Featured,
    carousel: Grid // fallback until Carousel component is implemented
  };
  
  const Component = $derived(variants[variant] || Grid);
</script>

<Component {...props} />