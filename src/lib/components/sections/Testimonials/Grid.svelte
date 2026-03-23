<script lang="ts">
  import type { TestimonialsProps } from '$lib/types';
  import { Quote } from 'lucide-svelte';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, testimonials }: TestimonialsProps = $props();
</script>

<section class="section-padding bg-slate-900">
  <div class="container-max">
    <div class="text-center mb-16">
      <AnimateOnScroll animation="fade">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4 dark:text-slate-100">
          {title}
        </h2>
      </AnimateOnScroll>
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each testimonials as testimonial, i}
        <AnimateOnScroll animation="fly-up" delay={i* 100}>
          <div class="bg-slate-800 p-8 rounded-2xl relative">
            <!-- Quote icon -->
            <div class="absolute -top-4 left-8 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
              <Quote class="w-4 h-4 text-white" />
            </div>
            
            <blockquote class="text-slate-300 text-lg leading-relaxed mb-8 dark:text-slate-300">
              "{testimonial.quote}"
            </blockquote>
            
            <div class="flex items-center gap-4">
              {#if testimonial.avatar}
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author}
                  class="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-600"
                  loading="lazy"
                />
              {:else}
                <div class="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.author.charAt(0)}
                </div>
              {/if}
              <div>
                <p class="font-semibold text-white dark:text-white">
                  {testimonial.author}
                </p>
                <p class="text-slate-400 text-sm">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>