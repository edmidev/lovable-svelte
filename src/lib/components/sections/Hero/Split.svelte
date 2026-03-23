<script lang="ts">
  import type { HeroProps } from '$lib/types';
  
  let { headline, subheadline, primaryCta, secondaryCta, badge }: HeroProps = $props();
</script>

<section class="min-h-screen flex items-center pt-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-900">
  <div class="container-max">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <!-- Content -->
      <div>
        {#if badge}
          <span class="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 text-sm font-semibold rounded-full mb-6">
            {badge}
          </span>
        {/if}
        
        <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-6">
          {headline}
        </h1>
        
        <p class="text-lg text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
          {subheadline}
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4">
          <a 
            href={primaryCta.href}
            class="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
          >
            {primaryCta.label}
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          
          {#if secondaryCta}
            <a 
              href={secondaryCta.href}
              class="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-300 font-semibold rounded-lg hover:border-indigo-600 hover:text-indigo-600 transition-colors"
            >
              {secondaryCta.label}
            </a>
          {/if}
        </div>
      </div>
      
      <!-- Image -->
      <div class="relative">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=500&fit=crop" 
          alt="Hero illustration"
          class="rounded-2xl shadow-2xl"
        />
        <div class="absolute -bottom-6 -left-6 w-24 h-24 bg-indigo-600 rounded-xl -z-10"></div>
        <div class="absolute -top-6 -right-6 w-16 h-16 bg-emerald-500 rounded-xl -z-10"></div>
      </div>
    </div>
  </div>
</section>