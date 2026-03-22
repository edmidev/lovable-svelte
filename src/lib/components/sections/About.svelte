<script lang="ts">
  import type { AboutProps } from '$lib/types';
  
  let { title, content, image, imagePosition = 'right' }: AboutProps = $props();
</script>

<section id="nosotros" class="section-padding bg-white dark:bg-slate-900">
  <div class="container-max">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      {#if imagePosition === 'left' && image}
        <div class="order-2 lg:order-1">
          <img 
            src={image} 
            alt={title}
            class="rounded-2xl shadow-2xl w-full"
            loading="lazy"
          />
        </div>
      {/if}
      
      <div class="{imagePosition === 'left' ? 'order-1 lg:order-2' : ''}">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6 dark:text-slate-100">
          {title}
        </h2>
        <div class="prose prose-lg text-slate-600 dark:text-slate-300">
          {#each content.split('\n\n') as paragraph}
            <p class="mb-4 leading-relaxed">{paragraph}</p>
          {/each}
        </div>
      </div>
      
      {#if imagePosition === 'right' && image}
        <div class="order-3">
          <img 
            src={image} 
            alt={title}
            class="rounded-2xl shadow-2xl w-full"
            loading="lazy"
          />
        </div>
      {/if}
    </div>
  </div>
</section>