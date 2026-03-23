<script lang="ts">
  // Standalone components (not compound pattern)
  import Header from '$lib/components/sections/Header.svelte';
  import LogoBanner from '$lib/components/sections/LogoBanner.svelte';
  
  // Compound components with variants (index imports)
  import Hero from '$lib/components/sections/Hero/index.svelte';
  import Services from '$lib/components/sections/Services/index.svelte';
  import About from '$lib/components/sections/About/index.svelte';
  import Stats from '$lib/components/sections/Stats/index.svelte';
  import Portfolio from '$lib/components/sections/Portfolio/index.svelte';
  import Process from '$lib/components/sections/Process/index.svelte';
  import Testimonials from '$lib/components/sections/Testimonials/index.svelte';
  import Team from '$lib/components/sections/Team/index.svelte';
  import Pricing from '$lib/components/sections/Pricing/index.svelte';
  import FAQ from '$lib/components/sections/FAQ/index.svelte';
  import CTABanner from '$lib/components/sections/CTABanner/index.svelte';
  import Blog from '$lib/components/sections/Blog/index.svelte';
  import Contact from '$lib/components/sections/Contact/index.svelte';
  import Footer from '$lib/components/sections/Footer/index.svelte';
  
  // UI and utilities
  import ScrollToTop from '$lib/components/ui/ScrollToTop.svelte';
  import { generateAllSchemas } from '$lib/utils/seo';
  import { defaultPageConfig } from '$lib/config/sections';
  import type { PageData } from './$types';
  
  let { data }: { data: PageData } = $props();
  
  const schemas = generateAllSchemas();
  const config = defaultPageConfig;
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
  <Hero variant={config.sections.hero.variant} {...data.data.hero} />
  <LogoBanner {...data.data.brands} />
  <Services variant={config.sections.services.variant} {...data.data.services} />
  <About variant={config.sections.about.variant} {...data.data.about} />
  <Stats variant={config.sections.stats.variant} {...data.data.stats} />
  <Portfolio variant={config.sections.portfolio.variant} {...data.data.portfolio} />
  <Process variant={config.sections.process.variant} {...data.data.process} />
  <Testimonials variant={config.sections.testimonials.variant} {...data.data.testimonials} />
  <Team variant={config.sections.team.variant} {...data.data.team} />
  <Pricing variant={config.sections.pricing.variant} {...data.data.pricing} />
  <FAQ variant={config.sections.faq.variant} {...data.data.faq} />
  <CTABanner variant={config.sections.ctaBanner.variant} {...data.data.cta} />
  <Blog variant={config.sections.blog.variant} {...data.data.blog} />
  <Contact variant={config.sections.contact.variant} {...data.data.contact} />
  <Footer variant={config.sections.footer.variant} {...data.data.footer} />
</main>

<ScrollToTop />