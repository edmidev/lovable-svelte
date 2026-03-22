<script lang="ts">
  import type { CTABannerProps } from '$lib/types';
  import { ArrowRight } from 'lucide-svelte';
  
  let { title, description, primaryCta }: CTABannerProps = $props();
</script>

<section class="py-24 bg-gradient-to-r from-indigo-600 to-indigo-700 relative overflow-hidden dark:from-indigo-700 dark:to-indigo-800">
  <!-- Decorative elements -->
  <div class="absolute inset-0 opacity-10">
    <div class="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
  </div>
  
  <div class="container-max relative z-10">
    <div class="max-w-3xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
        {title}
      </h2>
      
      {#if description}
        <p class="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto dark:text-indigo-200">
          {description}
        </p>
      {/if}
      
      <a 
        href={primaryCta.href}
        class="inline-flex items-center gap-3 px-8 py-5 bg-white text-indigo-600 font-bold text-lg rounded-xl hover:bg-indigo-50 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1"
      >
        {primaryCta.label}
        <ArrowRight class="w-5 h-5" />
      </a>
    </div>
  </div>
</section>