<script lang="ts">
  import type { HeroProps } from '$lib/types';
  import type { HeroVariant } from '$lib/types/variants';
  import Centered from './Centered.svelte';
  import Split from './Split.svelte';
  
  let { variant = 'centered', ...props }: HeroProps & { variant?: HeroVariant } = $props();
  
  const variants: Record<string, typeof Centered> = {
    centered: Centered,
    split: Split,
    video: Centered // fallback until Video component is implemented
  };
  
  const Component = $derived(variants[variant ?? 'centered'] || Centered);
</script>

<Component {...props} />