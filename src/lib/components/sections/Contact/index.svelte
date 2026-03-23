<script lang="ts">
  import type { ContactProps } from '$lib/types';
  import type { ContactVariant } from '$lib/types/variants';
  import FormInfo from './FormInfo.svelte';
  import FormMap from './FormMap.svelte';
  
  let { variant = 'form-info', ...props }: ContactProps & { variant?: ContactVariant } = $props();
  
  const variants: Record<string, typeof FormInfo> = {
    'form-info': FormInfo,
    'form-map': FormMap,
    centered: FormInfo // fallback until Centered component is implemented
  };
  
  const Component = $derived(variants[variant ?? 'form-info'] || FormInfo);
</script>

<Component {...props} />