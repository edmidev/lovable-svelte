<script lang="ts">
  import type { CTABannerProps } from '$lib/types';
  import type { CTABannerVariant } from '$lib/types/variants';
  import Centered from './Centered.svelte';
  import Split from './Split.svelte';
  
  let { variant = 'centered', ...props }: CTABannerProps & { variant?: CTABannerVariant } = $props();
  
  const variants: Record<string, typeof Centered> = {
    centered: Centered,
    split: Split,
    gradient: Centered // fallback until Gradient component is implemented
  };
  
  const Component = $derived(variants[variant ?? 'centered'] || Centered);
</script>

<Component {...props} />