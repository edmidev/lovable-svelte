<script lang="ts">
  import type { BlogProps } from '$lib/types';
  import { Calendar, ArrowRight } from 'lucide-svelte';
  
  let { title, subtitle, posts }: BlogProps = $props();
  
  const featured = posts[0];
  const others = posts.slice(1);
</script>

<section id="blog" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
        {title}
      </h2>
      {#if subtitle}
        <p class="text-lg text-slate-600 max-w-2xl mx-auto dark:text-slate-300">
          {subtitle}
        </p>
      {/if}
    </div>
    
    <!-- Featured Post -->
    {#if featured}
      <div class="mb-12">
        <article class="bg-white rounded-2xl overflow-hidden shadow-lg group dark:bg-slate-800">
          <div class="grid md:grid-cols-2">
            <img 
              src={featured.image} 
              alt={featured.title}
              class="w-full h-72 md:h-full object-cover"
              loading="lazy"
            />
            <div class="p-8 flex flex-col justify-center">
              <span class="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 text-xs font-semibold rounded-full mb-4 w-fit dark:bg-indigo-900/30 dark:text-indigo-400">
                {featured.category}
              </span>
              <h3 class="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors dark:text-slate-100 dark:group-hover:text-indigo-400">
                {featured.title}
              </h3>
              <p class="text-slate-600 mb-4 dark:text-slate-300">
                {featured.excerpt}
              </p>
              <div class="flex items-center gap-4">
                <div class="flex items-center gap-2 text-slate-500 text-sm dark:text-slate-400">
                  <Calendar class="w-4 h-4" />
                  <time>{featured.date}</time>
                </div>
                <a 
                  href="#"
                  class="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all dark:text-indigo-400"
                >
                  Leer más
                  <ArrowRight class="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    {/if}
    
    <!-- Other Posts Grid -->
    {#if others.length > 0}
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each others as post}
          <article class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group dark:bg-slate-800">
            <div class="relative overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title}
                class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <span class="absolute top-4 left-4 px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full">
                {post.category}
              </span>
            </div>
            
            <div class="p-6">
              <div class="flex items-center gap-2 text-slate-500 text-sm mb-2 dark:text-slate-400">
                <Calendar class="w-4 h-4" />
                <time>{post.date}</time>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors dark:text-slate-100 dark:group-hover:text-indigo-400">
                {post.title}
              </h3>
              <p class="text-slate-600 text-sm line-clamp-2 dark:text-slate-300">
                {post.excerpt}
              </p>
            </div>
          </article>
        {/each}
      </div>
    {/if}
  </div>
</section>