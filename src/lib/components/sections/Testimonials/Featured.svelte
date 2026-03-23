<script lang="ts">
  import type { TestimonialsProps } from '$lib/types';
  import { Quote, ChevronLeft, ChevronRight } from 'lucide-svelte';
  
  let { title, testimonials }: TestimonialsProps = $props();
  
  let currentIndex = $state(0);
  
  function next() {
    currentIndex = (currentIndex + 1) % testimonials.length;
  }
  
  function prev() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  }
  
  $effect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  });
</script>

<section class="section-padding bg-slate-900">
  <div class="container-max max-w-4xl">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-4 dark:text-slate-100">
        {title}
      </h2>
    </div>
    
    <div class="relative">
      <div class="bg-slate-800 rounded-3xl p-8 md:p-12 text-center">
        <Quote class="w-12 h-12 text-indigo-500 mx-auto mb-6" />
        
        <blockquote class="text-xl md:text-2xl text-slate-200 leading-relaxed mb-8">
          "{testimonials[currentIndex].quote}"
        </blockquote>
        
        <div class="flex items-center justify-center gap-4">
          {#if testimonials[currentIndex].avatar}
            <img 
              src={testimonials[currentIndex].avatar} 
              alt={testimonials[currentIndex].author}
              class="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-500"
            />
          {:else}
            <div class="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
              {testimonials[currentIndex].author.charAt(0)}
            </div>
          {/if}
          <div class="text-left">
            <p class="font-bold text-white text-lg dark:text-white">
              {testimonials[currentIndex].author}
            </p>
            <p class="text-slate-400">
              {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
            </p>
          </div>
        </div>
      </div>
      
      <!-- Navigation buttons -->
      <button 
        onclick={prev}
        class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-slate-700 hover:bg-indigo-600 rounded-full flex items-center justify-center text-white transition-colors"
        aria-label="Anterior testimonio"
      >
        <ChevronLeft class="w-6 h-6" />
      </button>
      <button 
        onclick={next}
        class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-slate-700 hover:bg-indigo-600 rounded-full flex items-center justify-center text-white transition-colors"
        aria-label="Siguiente testimonio"
      >
        <ChevronRight class="w-6 h-6" />
      </button>
      
      <!-- Dots -->
      <div class="flex justify-center gap-2 mt-8">
        {#each testimonials as _, i}
          <button
            onclick={() => currentIndex = i}
            class="w-3 h-3 rounded-full transition-colors {i === currentIndex ? 'bg-indigo-500' : 'bg-slate-600 hover:bg-slate-500'}"
            aria-label="Ir a testimonio {i + 1}"
          ></button>
        {/each}
      </div>
    </div>
  </div>
</section>