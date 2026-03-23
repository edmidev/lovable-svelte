<script lang="ts">
  import type { ProcessProps } from '$lib/types';
  import * as Icons from 'lucide-svelte';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, subtitle, steps }: ProcessProps = $props();
</script>

<section id="proceso" class="section-padding bg-white dark:bg-slate-900">
  <div class="container-max">
    <div class="text-center mb-16">
      <AnimateOnScroll animation="fade">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          {title}
        </h2>
      </AnimateOnScroll>
      {#if subtitle}
        <AnimateOnScroll animation="fly-up" delay={100}>
          <p class="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </AnimateOnScroll>
      {/if}
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {#each steps as step, i}
        {@const Icon = Icons[step.icon as keyof typeof Icons] || Icons.Circle}
        <AnimateOnScroll animation="fly-up" delay={i * 150}>
          <div class="relative">
            {#if i < steps.length - 1}
              <div class="hidden lg:block absolute top-12 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-0.5 bg-slate-200 dark:bg-slate-700"></div>
            {/if}
            
            <div class="relative z-10">
              <div class="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span class="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{step.number}</span>
              </div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 text-center mb-3">
                {step.title}
              </h3>
              <p class="text-slate-600 dark:text-slate-300 text-center leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>