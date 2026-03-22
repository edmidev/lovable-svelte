<script lang="ts">
  import type { LogoBannerProps } from '$lib/types';
  
  let { title, brands, grayscale = true }: LogoBannerProps = $props();
</script>

<section class="py-16 bg-white border-y border-slate-100 dark:bg-slate-900 dark:border-slate-800">
  <div class="container-max">
    {#if title}
      <p class="text-center text-slate-500 text-sm font-medium uppercase tracking-wider mb-8 dark:text-slate-400">
        {title}
      </p>
    {/if}
    
    <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12">
      {#each brands as brand}
        <img 
          src={brand.logo} 
          alt={brand.name}
          class="h-8 md:h-10 object-contain {grayscale ? 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all' : ''} dark:brightness-0 dark:invert"
          loading="lazy"
        />
      {/each}
    </div>
  </div>
</section>