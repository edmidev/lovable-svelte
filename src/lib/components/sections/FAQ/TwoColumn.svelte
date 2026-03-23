<script lang="ts">
  import type { FAQProps } from '$lib/types';
  import { ChevronDown } from 'lucide-svelte';
  
  let { title, faqs }: FAQProps = $props();
  
  let openId = $state<number | null>(null);
  
  function toggle(id: number) {
    openId = openId === id ? null : id;
  }
  
  const half = Math.ceil(faqs.length / 2);
  const leftFAQs = faqs.slice(0, half);
  const rightFAQs = faqs.slice(half);
</script>

<section id="faq" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
        {title}
      </h2>
    </div>
    
    <div class="grid md:grid-cols-2 gap-8">
      <div class="space-y-4">
        {#each leftFAQs as faq}
          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden dark:bg-slate-800 dark:border-slate-700">
            <button
              onclick={() => toggle(faq.id)}
              class="w-full flex items-center justify-between p-5 text-left"
              aria-expanded={openId === faq.id}
            >
              <span class="font-semibold text-slate-900 pr-4 text-sm dark:text-slate-100">
                {faq.question}
              </span>
              <ChevronDown 
                class="w-4 h-4 text-slate-500 flex-shrink-0 transition-transform {openId === faq.id ? 'rotate-180' : ''}"
              />
            </button>
            {#if openId === faq.id}
              <div class="px-5 pb-5">
                <p class="text-slate-600 text-sm leading-relaxed dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            {/if}
          </div>
        {/each}
      </div>
      
      <div class="space-y-4">
        {#each rightFAQs as faq}
          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden dark:bg-slate-800 dark:border-slate-700">
            <button
              onclick={() => toggle(faq.id)}
              class="w-full flex items-center justify-between p-5 text-left"
              aria-expanded={openId === faq.id}
            >
              <span class="font-semibold text-slate-900 pr-4 text-sm dark:text-slate-100">
                {faq.question}
              </span>
              <ChevronDown 
                class="w-4 h-4 text-slate-500 flex-shrink-0 transition-transform {openId === faq.id ? 'rotate-180' : ''}"
              />
            </button>
            {#if openId === faq.id}
              <div class="px-5 pb-5">
                <p class="text-slate-600 text-sm leading-relaxed dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>