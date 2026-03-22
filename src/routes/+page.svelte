<script lang="ts">
  import Header from '$lib/components/sections/Header.svelte';
  import Hero from '$lib/components/sections/Hero.svelte';
  import LogoBanner from '$lib/components/sections/LogoBanner.svelte';
  import Services from '$lib/components/sections/Services.svelte';
  import About from '$lib/components/sections/About.svelte';
  import Stats from '$lib/components/sections/Stats.svelte';
  import Portfolio from '$lib/components/sections/Portfolio.svelte';
  import Process from '$lib/components/sections/Process.svelte';
  import Testimonials from '$lib/components/sections/Testimonials.svelte';
  import Team from '$lib/components/sections/Team.svelte';
  import Pricing from '$lib/components/sections/Pricing.svelte';
  import FAQ from '$lib/components/sections/FAQ.svelte';
  import CTABanner from '$lib/components/sections/CTABanner.svelte';
  import Blog from '$lib/components/sections/Blog.svelte';
  import Contact from '$lib/components/sections/Contact.svelte';
  import Footer from '$lib/components/sections/Footer.svelte';
  import ScrollToTop from '$lib/components/ui/ScrollToTop.svelte';
  import { generateAllSchemas } from '$lib/utils/seo';
  import type { PageData } from './$types';
  
  let { data }: { data: PageData } = $props();
  
  const schemas = generateAllSchemas();
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <meta name="description" content={data.meta.description} />
  
  <!-- Open Graph -->
  <meta property="og:title" content={data.meta.ogTitle} />
  <meta property="og:description" content={data.meta.ogDescription} />
  <meta property="og:image" content={data.meta.ogImage} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://francisagency.com" />
  <meta property="og:site_name" content="Francis Agency" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={data.meta.twitterTitle} />
  <meta name="twitter:description" content={data.meta.twitterDescription} />
  <meta name="twitter:image" content={data.meta.twitterImage} />
  <meta name="twitter:site" content="@francisagency" />
  
  <!-- Additional SEO -->
  <meta name="keywords" content="desarrollo web, agencia digital, Buenos Aires, Argentina, apps mobile, UX UI design, React, Svelte, Node.js" />
  <meta name="author" content="Francis Agency" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://francisagency.com" />
  
  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  
  <!-- JSON-LD Structured Data -->
  {#each schemas as schema}
    {@html `<script type="application/ld+json">${JSON.stringify(schema)}</script>`}
  {/each}
</svelte:head>

<main id="main-content">
  <Header {...data.data.header} />
  <Hero {...data.data.hero} />
  <LogoBanner {...data.data.brands} />
  <Services {...data.data.services} />
  <About {...data.data.about} />
  <Stats {...data.data.stats} />
  <Portfolio {...data.data.portfolio} />
  <Process {...data.data.process} />
  <Testimonials {...data.data.testimonials} />
  <Team {...data.data.team} />
  <Pricing {...data.data.pricing} />
  <FAQ {...data.data.faq} />
  <CTABanner {...data.data.cta} />
  <Blog {...data.data.blog} />
  <Contact {...data.data.contact} />
  <Footer {...data.data.footer} />
</main>

<ScrollToTop />