<script lang="ts">
  import type { FooterProps } from '$lib/types';
  import * as Icons from 'lucide-svelte';
  
  let { logo, columns, socials, copyright, newsletterText }: FooterProps = $props();
  
  let newsletterEmail = $state('');
  let subscribed = $state(false);
  
  function handleNewsletter(e: Event) {
    e.preventDefault();
    if (newsletterEmail) {
      subscribed = true;
      newsletterEmail = '';
      setTimeout(() => subscribed = false, 3000);
    }
  }
</script>

<footer class="bg-slate-900 text-slate-300">
  <div class="container-max py-16">
    <div class="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
      <!-- Logo & Newsletter -->
      <div class="lg:col-span-2">
        <a href="/" class="inline-block mb-6">
          <img src={logo.src} alt={logo.alt} class="h-10 brightness-0 invert" />
        </a>
        
        {#if newsletterText}
          <p class="mb-4">{newsletterText}</p>
          <form onsubmit={handleNewsletter} class="flex gap-2">
            <input
              type="email"
              bind:value={newsletterEmail}
              required
              placeholder="tu@email.com"
              class="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
            <button
              type="submit"
              class="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {subscribed ? '✓' : 'Suscribir'}
            </button>
          </form>
          {#if subscribed}
            <p class="text-emerald-400 text-sm mt-2">¡Suscrito exitosamente!</p>
          {/if}
        {/if}
      </div>
      
      <!-- Navigation Columns -->
      {#each columns as column}
        <div>
          <h4 class="font-bold text-white mb-4">
            {column.title}
          </h4>
          <ul class="space-y-3">
            {#each column.links as link}
              <li>
                <a 
                  href={link.href}
                  class="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
  
  <!-- Bottom bar -->
  <div class="border-t border-slate-800">
    <div class="container-max py-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-sm text-slate-400">
          {copyright}
        </p>
        
        <!-- Social links -->
        <div class="flex items-center gap-4">
          {#each socials as social}
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
              aria-label={social.name}
            >
              {#if social.icon === 'linkedin'}
                <Icons.Linkedin class="w-5 h-5" />
              {:else if social.icon === 'twitter'}
                <Icons.Twitter class="w-5 h-5" />
              {:else if social.icon === 'instagram'}
                <Icons.Instagram class="w-5 h-5" />
              {:else if social.icon === 'github'}
                <Icons.Github class="w-5 h-5" />
              {:else}
                <Icons.Globe class="w-5 h-5" />
              {/if}
            </a>
          {/each}
        </div>
      </div>
    </div>
  </div>
</footer>