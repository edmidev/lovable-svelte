<script lang="ts">
  import type { PricingProps } from '$lib/types';
  import { Check } from 'lucide-svelte';
  
  let { title, subtitle, plans }: PricingProps = $props();
  
  let isYearly = $state(false);
  
  function getPrice(price: string) {
    // Extract number and convert
    const num = parseInt(price.replace(/[^0-9]/g, ''));
    if (isYearly) {
      const discounted = Math.round(num * 0.8); // 20% off
      return `$${discounted}/mes`;
    }
    return price;
  }
</script>

<section id="precios" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
        {title}
      </h2>
      {#if subtitle}
        <p class="text-lg text-slate-600 max-w-2xl mx-auto mb-8 dark:text-slate-300">
          {subtitle}
        </p>
      {/if}
      
      <!-- Toggle -->
      <div class="flex items-center justify-center gap-4">
        <span class="text-slate-600 dark:text-slate-300 {isYearly ? '' : 'font-semibold text-slate-900 dark:text-white'}">
          Mensual
        </span>
        <button
          onclick={() => isYearly = !isYearly}
          class="relative w-14 h-7 rounded-full transition-colors {isYearly ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'}"
          aria-label="Cambiar entre precio mensual y anual"
        >
          <span class="absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform {isYearly ? 'left-8' : 'left-1'}"></span>
        </button>
        <span class="text-slate-600 dark:text-slate-300 {isYearly ? 'font-semibold text-slate-900 dark:text-white' : ''}">
          Anual
        </span>
        {#if isYearly}
          <span class="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-full">
            20% OFF
          </span>
        {/if}
      </div>
    </div>
    
    <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {#each plans as plan}
        <div class="relative bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg {plan.isPopular ? 'ring-2 ring-indigo-600 dark:ring-indigo-500' : ''}">
          {#if plan.isPopular}
            <div class="absolute -top-4 left-1/2 -translate-x-1/2">
              <span class="px-4 py-1 bg-indigo-600 text-white text-sm font-semibold rounded-full">
                Recomendado
              </span>
            </div>
          {/if}
          
          <div class="text-center mb-6">
            <h3 class="text-xl font-bold text-slate-900 mb-1 dark:text-slate-100">
              {plan.name}
            </h3>
            <p class="text-3xl font-bold text-indigo-600 mb-1 dark:text-indigo-400">
              {getPrice(plan.price)}
            </p>
            {#if isYearly}
              <p class="text-sm text-slate-500 dark:text-slate-400">facturado anualmente</p>
            {/if}
            <p class="text-slate-600 dark:text-slate-300 text-sm mt-2">
              {plan.description}
            </p>
          </div>
          
          <ul class="space-y-3 mb-6">
            {#each plan.features.slice(0, 4) as feature}
              <li class="flex items-center gap-2 text-sm">
                <Check class="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span class="text-slate-600 dark:text-slate-300">{feature}</span>
              </li>
            {/each}
          </ul>
          
          <a 
            href={plan.cta.href}
            class="block w-full text-center py-3 rounded-lg font-semibold transition-colors {plan.isPopular 
              ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
              : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600'}"
          >
            {plan.cta.label}
          </a>
        </div>
      {/each}
    </div>
  </div>
</section>