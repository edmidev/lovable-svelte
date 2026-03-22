<script lang="ts">
  import type { HeaderProps } from '$lib/types';  
  import { Menu, X } from 'lucide-svelte';
  import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';
  
  let { logo, navItems, ctaButton }: HeaderProps = $props();
  
  let scrolled = $state(false);
  let mobileMenuOpen = $state(false);
  
  $effect(() => {
    const handleScroll = () => {
      scrolled = window.scrollY > 100;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });
  
  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }
  
  function closeMobileMenu() {
    mobileMenuOpen = false;
  }
</script>

<header 
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled 
    ? 'bg-white/95 backdrop-blur-sm shadow-md py-3 dark:bg-slate-900/95 dark:shadow-lg' 
    : 'bg-transparent py-5'}"
>
  <div class="container-max">
    <nav class="flex items-center justify-between">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2">
        <img src={logo.src} alt={logo.alt} class="h-10 dark:brightness-0 dark:invert" />
      </a>
      
      <!-- Desktop Nav -->
      <div class="hidden lg:flex items-center gap-8">
        {#each navItems as item}
          <a 
            href={item.href}
            class="text-slate-600 hover:text-indigo-600 font-medium transition-colors dark:text-slate-300 dark:hover:text-indigo-400"
          >
            {item.label}
          </a>
        {/each}
        <a 
          href={ctaButton.href}
          class="inline-flex items-center justify-center px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-700"
        >
          {ctaButton.label}
        </a>
        <ThemeToggle />
      </div>
      
      <!-- Mobile Menu Button -->
      <button 
        class="lg:hidden p-2 text-slate-600 hover:text-indigo-600 dark:text-slate-300"
        onclick={toggleMobileMenu}
        aria-label="Toggle menu"
        aria-expanded={mobileMenuOpen}
      >
        {#if mobileMenuOpen}
          <X class="w-6 h-6" />
        {:else}
          <Menu class="w-6 h-6" />
        {/if}
      </button>
    </nav>
    
    <!-- Mobile Menu -->
    {#if mobileMenuOpen}
      <div class="lg:hidden mt-4 pb-4 border-t border-slate-200 dark:border-slate-700 dark:bg-slate-900">
        <div class="flex flex-col gap-4 pt-4">
          {#each navItems as item}
            <a 
              href={item.href}
              class="text-slate-600 hover:text-indigo-600 font-medium py-2 dark:text-slate-300 dark:hover:text-indigo-400"
              onclick={closeMobileMenu}
            >
              {item.label}
            </a>
          {/each}
          <a 
            href={ctaButton.href}
            class="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg"
            onclick={closeMobileMenu}
          >
            {ctaButton.label}
          </a>
          <div class="pt-4 border-t border-slate-200 dark:border-slate-700">
            <ThemeToggle />
          </div>
        </div>
      </div>
    {/if}
  </div>
</header>