<script lang="ts">
  import type { FooterProps } from '$lib/types';
  import * as Icons from 'lucide-svelte';
  import { Mail, Phone, MapPin } from 'lucide-svelte';
  
  let { logo, columns, socials, copyright, newsletterText }: FooterProps = $props();
</script>

<footer class="bg-slate-900 text-slate-300">
  <div class="container-max py-16">
    <div class="grid lg:grid-cols-6 gap-12">
      <!-- Brand -->
      <div class="lg:col-span-2">
        <a href="/" class="inline-block mb-6">
          <img src={logo.src} alt={logo.alt} class="h-12 brightness-0 invert" />
        </a>
        <p class="text-slate-400 mb-6">Transformamos ideas en experiencias digitales extraordinarias.</p>
        
        <!-- Contact info -->
        <div class="space-y-3 mb-6">
          <div class="flex items-center gap-3">
            <Mail class="w-5 h-5 text-indigo-400" />
            <span>hola@francisagency.com</span>
          </div>
          <div class="flex items-center gap-3">
            <Phone class="w-5 h-5 text-indigo-400" />
            <span>+54 11 5555-1234</span>
          </div>
          <div class="flex items-center gap-3">
            <MapPin class="w-5 h-5 text-indigo-400" />
            <span>Buenos Aires, Argentina</span>
          </div>
        </div>
        
        <!-- Social -->
        <div class="flex gap-3">
          {#each socials as social}
            <a href={social.url} target="_blank" rel="noopener noreferrer" class="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 transition-colors">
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
      
      <!-- Navigation -->
      {#each columns as column}
        <div>
          <h4 class="font-bold text-white mb-4">{column.title}</h4>
          <ul class="space-y-3">
            {#each column.links as link}
              <li><a href={link.href} class="text-slate-400 hover:text-white transition-colors">{link.label}</a></li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
  
  <div class="border-t border-slate-800">
    <div class="container-max py-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-sm text-slate-400">{copyright}</p>
      <div class="flex gap-6 text-sm text-slate-400">
        <a href="#" class="hover:text-white">Términos</a>
        <a href="#" class="hover:text-white">Privacidad</a>
        <a href="#" class="hover:text-white">Cookies</a>
      </div>
    </div>
  </div>
</footer>