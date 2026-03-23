<script lang="ts">
  import type { BlogProps } from '$lib/types';
  import { Calendar, ArrowRight } from 'lucide-svelte';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, subtitle, posts }: BlogProps = $props();
</script>

<section id="blog" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-16">
      <AnimateOnScroll animation="fade">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
          {title}
        </h2>
      </AnimateOnScroll>
      {#if subtitle}
        <AnimateOnScroll animation="fly-up" delay={100}>
          <p class="text-lg text-slate-600 max-w-2xl mx-auto dark:text-slate-300">
            {subtitle}
          </p>
        </AnimateOnScroll>
      {/if}
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each posts as post, i}
        <AnimateOnScroll animation="fly-up" delay={i * 100}>
          <article class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group dark:bg-slate-800 dark:hover:bg-slate-750">
            <div class="relative overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title}
                class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <span class="absolute top-4 left-4 px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full">
                {post.category}
              </span>
            </div>
            
            <div class="p-6">
              <div class="flex items-center gap-2 text-slate-500 text-sm mb-3 dark:text-slate-400">
                <Calendar class="w-4 h-4" />
                <time>{post.date}</time>
              </div>
              
              <h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors dark:text-slate-100 dark:group-hover:text-indigo-400">
                {post.title}
              </h3>
              
              <p class="text-slate-600 mb-4 line-clamp-2 dark:text-slate-300">
                {post.excerpt}
              </p>
              
              <a 
                href="#"
                class="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all dark:text-indigo-400"
              >
                Leer más
                <ArrowRight class="w-4 h-4" />
              </a>
            </div>
          </article>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>