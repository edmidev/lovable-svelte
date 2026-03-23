<script lang="ts">
  import type { PricingProps } from '$lib/types';
  import { Check } from 'lucide-svelte';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, subtitle, plans }: PricingProps = $props();
</script>

<section id="precios" class="section-padding bg-slate-50 dark:bg-slate-800/50">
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
    
    <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {#each plans as plan, i}
        <AnimateOnScroll animation="scale" delay={i * 100}>
          <div class="relative bg-white rounded-2xl p-8 shadow-lg {plan.isPopular ? 'ring-2 ring-indigo-600 scale-105 dark:ring-indigo-500' : ''} dark:bg-slate-800">
            {#if plan.isPopular}
              <div class="absolute -top-4 left-1/2 -translate-x-1/2">
                <span class="px-4 py-1 bg-indigo-600 text-white text-sm font-semibold rounded-full">
                  Más{plan.isPopular ? ' popular' : ''}
                </span>
              </div>
            {/if}
            
            <div class="text-center mb-8">
              <h3 class="text-2xl font-bold text-slate-900 mb-2 dark:text-slate-100">
                {plan.name}
              </h3>
              <p class="text-indigo-600 text-3xl font-bold mb-2 dark:text-indigo-400">
                {plan.price}
              </p>
              <p class="text-slate-600 dark:text-slate-300">
                {plan.description}
              </p>
            </div>
            
            <ul class="space-y-4 mb-8">
              {#each plan.features as feature}
                <li class="flex items-start gap-3">
                  <div class="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 dark:bg-emerald-900/30">
                    <Check class="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span class="text-slate-600 dark:text-slate-300">
                    {feature}
                  </span>
                </li>
              {/each}
            </ul>
            
            <a 
              href={plan.cta.href}
              class="block w-full text-center py-4 rounded-lg font-semibold transition-colors {plan.isPopular 
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700' 
                : 'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600'}"
            >
              {plan.cta.label}
            </a>
          </div>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>