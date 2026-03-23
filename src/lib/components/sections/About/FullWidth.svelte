<script lang="ts">
  import type { AboutProps } from '$lib/types';
  
  let { title, content, image }: AboutProps = $props();
</script>

<section id="nosotros" class="bg-slate-900 dark:bg-slate-800">
  <!-- Full width image -->
  <div class="h-96 lg:h-[500px] relative overflow-hidden">
    <img 
      src={image || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=500&fit=crop"} 
      alt={title}
      class="w-full h-full object-cover opacity-40"
      loading="lazy"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
  </div>
  
  <!-- Content overlay -->
  <div class="container-max -mt-32 relative z-10 pb-20">
    <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 lg:p-12 shadow-2xl max-w-3xl">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
        {title}
      </h2>
      <div class="prose prose-lg text-slate-600 dark:text-slate-300">
        {#each content.split('\n\n') as paragraph}
          <p class="mb-4 leading-relaxed">{paragraph}</p>
        {/each}
      </div>
    </div>
  </div>
</section>