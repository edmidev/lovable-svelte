<script lang="ts">
  import type { TeamProps } from '$lib/types';
  import * as Icons from 'lucide-svelte';
  
  let { title, subtitle, members }: TeamProps = $props();
  
  const featured = $derived(members[0]);
</script>

<section id="equipo" class="section-padding bg-white dark:bg-slate-900">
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
    
    {#if featured}
      <div class="max-w-4xl mx-auto">
        <div class="bg-slate-50 dark:bg-slate-800 rounded-3xl overflow-hidden">
          <div class="grid md:grid-cols-2">
            <img 
              src={featured.avatar} 
              alt={featured.name}
              class="w-full h-80 md:h-full object-cover"
              loading="lazy"
            />
            <div class="p-8 md:p-12 flex flex-col justify-center">
              <span class="text-indigo-600 dark:text-indigo-400 font-semibold mb-2">
                {featured.role}
              </span>
              <h3 class="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                {featured.name}
              </h3>
              <p class="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Passionate about creating exceptional digital experiences. With over 8 years of experience leading teams and delivering projects that exceed expectations.
              </p>
              {#if featured.socials}
                <div class="flex gap-3">
                  {#if featured.socials.linkedin}
                    <a href={featured.socials.linkedin} target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors" aria-label="LinkedIn de {featured.name}">
                      <Icons.Linkedin class="w-5 h-5" />
                    </a>
                  {/if}
                  {#if featured.socials.twitter}
                    <a href={featured.socials.twitter} target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors" aria-label="Twitter de {featured.name}">
                      <Icons.Twitter class="w-5 h-5" />
                    </a>
                  {/if}
                  {#if featured.socials.github}
                    <a href={featured.socials.github} target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors" aria-label="GitHub de {featured.name}">
                      <Icons.Github class="w-5 h-5" />
                    </a>
                  {/if}
                  {#if featured.socials.dribbble}
                    <a href={featured.socials.dribbble} target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors" aria-label="Dribbble de {featured.name}">
                      <Icons.Dribbble class="w-5 h-5" />
                    </a>
                  {/if}
                </div>
              {/if}
            </div>
          </div>
        </div>
        
        <!-- Other members -->
        {#if members.length > 1}
          <div class="grid grid-cols-3 md:grid-cols-4 gap-4 mt-8">
            {#each members.slice(1) as member}
              <div class="text-center">
                <img 
                  src={member.avatar} 
                  alt={member.name}
                  class="w-20 h-20 rounded-full mx-auto object-cover mb-2"
                  loading="lazy"
                />
                <p class="text-sm font-medium text-slate-900 dark:text-slate-100">{member.name}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
              </div>
            {/each}
          </div>
        {/if}
      </div>
    {/if}
  </div>
</section>