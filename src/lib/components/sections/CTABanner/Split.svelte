<script lang="ts">
  import type { CTABannerProps } from '$lib/types';
  import { ArrowRight } from 'lucide-svelte';
  
  let { title, description, primaryCta }: CTABannerProps = $props();
</script>

<section class="py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
  <div class="container-max">
    <div class="flex flex-col lg:flex-row items-center justify-between gap-8">
      <div class="text-center lg:text-left">
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-2">
          {title}
        </h2>
        {#if description}
          <p class="text-indigo-100">
            {description}
          </p>
        {/if}
      </div>
      
      <a 
        href={primaryCta.href}
        class="inline-flex items-center gap-3 px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap"
      >
        {primaryCta.label}
        <ArrowRight class="w-5 h-5" />
      </a>
    </div>
  </div>
</section>