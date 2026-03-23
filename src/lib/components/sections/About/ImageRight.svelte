<script lang="ts">
  import type { AboutProps } from '$lib/types';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, content, image }: AboutProps = $props();
</script>

<section id="nosotros" class="section-padding bg-white dark:bg-slate-900">
  <div class="container-max">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div>
        <AnimateOnScroll animation="fly-right" delay={0}>
          <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            {title}
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll animation="fly-up" delay={200}>
          <div class="prose prose-lg text-slate-600 dark:text-slate-300">
            {#each content.split('\n\n') as paragraph}
              <p class="mb-4 leading-relaxed">{paragraph}</p>
            {/each}
          </div>
        </AnimateOnScroll>
      </div>
      
      {#if image}
        <AnimateOnScroll animation="scale" delay={300}>
          <div>
            <img 
              src={image} 
              alt={title}
              class="rounded-2xl shadow-2xl w-full"
              loading="lazy"
            />
          </div>
        </AnimateOnScroll>
      {:else}
        <AnimateOnScroll animation="scale" delay={300}>
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" 
              alt="About us"
              class="rounded-2xl shadow-2xl w-full"
              loading="lazy"
            />
            <div class="absolute -bottom-4 -right-4 w-32 h-32 bg-indigo-600 rounded-xl -z-10"></div>
          </div>
        </AnimateOnScroll>
      {/if}
    </div>
  </div>
</section>