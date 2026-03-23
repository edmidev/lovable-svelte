<script lang="ts">
  import type { TeamProps } from '$lib/types';
  import * as Icons from 'lucide-svelte';
  import AnimateOnScroll from '$lib/animations/AnimateOnScroll.svelte';
  
  let { title, subtitle, members }: TeamProps = $props();
</script>

<section id="equipo" class="section-padding bg-white dark:bg-slate-900">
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
    
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {#each members as member, i}
        <AnimateOnScroll animation="fly-up" delay={i * 100}>
          <div class="group text-center">
            <div class="relative mb-6">
              <img 
                src={member.avatar} 
                alt={member.name}
                class="w-48 h-48 rounded-2xl mx-auto object-cover shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300"
                loading="lazy"
              />
              <!-- Social icons overlay -->
              {#if member.socials}
                <div class="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {#if member.socials.linkedin}
                    <a 
                      href={member.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-600 hover:text-white transition-colors dark:bg-slate-800 dark:hover:bg-indigo-600"
                      aria-label="LinkedIn de {member.name}"
                    >
                      <Icons.Linkedin class="w-5 h-5" />
                    </a>
                  {/if}
                  {#if member.socials.twitter}
                    <a 
                      href={member.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-600 hover:text-white transition-colors dark:bg-slate-800 dark:hover:bg-indigo-600"
                      aria-label="Twitter de {member.name}"
                    >
                      <Icons.Twitter class="w-5 h-5" />
                    </a>
                  {/if}
                  {#if member.socials.github}
                    <a 
                      href={member.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-600 hover:text-white transition-colors dark:bg-slate-800 dark:hover:bg-indigo-600"
                      aria-label="GitHub de {member.name}"
                    >
                      <Icons.Github class="w-5 h-5" />
                    </a>
                  {/if}
                  {#if member.socials.dribbble}
                    <a 
                      href={member.socials.dribbble}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-600 hover:text-white transition-colors dark:bg-slate-800 dark:hover:bg-indigo-600"
                      aria-label="Dribbble de {member.name}"
                    >
                      <Icons.Dribbble class="w-5 h-5" />
                    </a>
                  {/if}
                </div>
              {/if}
            </div>
            
            <h3 class="text-xl font-bold text-slate-900 mb-1 dark:text-slate-100">
              {member.name}
            </h3>
            <p class="text-slate-600 dark:text-slate-300">
              {member.role}
            </p>
          </div>
        </AnimateOnScroll>
      {/each}
    </div>
  </div>
</section>