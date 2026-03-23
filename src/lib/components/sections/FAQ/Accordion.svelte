<script lang="ts">
  import type { FAQProps } from '$lib/types';
  import { ChevronDown } from 'lucide-svelte';
  
  let { title, faqs }: FAQProps = $props();
  
  let openId = $state<number | null>(null);
  
  function toggle(id: number) {
    openId = openId === id ? null : id;
  }
</script>

<section id="faq" class="section-padding bg-white dark:bg-slate-900">
  <div class="container-max max-w-3xl">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
        {title}
      </h2>
    </div>
    
    <div class="space-y-4">
      {#each faqs as faq}
        <div class="border border-slate-200 rounded-xl overflow-hidden dark:bg-slate-800 dark:border-slate-700">
          <button
            onclick={() => toggle(faq.id)}
            class="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-slate-50 transition-colors dark:bg-slate-800 dark:hover:bg-slate-700"
            aria-expanded={openId === faq.id}
          >
            <span class="font-semibold text-slate-900 pr-4 dark:text-slate-100">
              {faq.question}
            </span>
            <ChevronDown 
              class="w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 {openId === faq.id ? 'rotate-180' : ''}"
            />
          </button>
          
          {#if openId === faq.id}
            <div class="px-6 pb-6 bg-white dark:bg-slate-800">
              <p class="text-slate-600 leading-relaxed dark:text-slate-300">
                {faq.answer}
              </p>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>