<script lang="ts">
  import type { ContactProps } from '$lib/types';
  import { Send } from 'lucide-svelte';
  
  let { title, info, services }: ContactProps = $props();
  
  let formData = $state({
    name: '',
    email: '',
    message: ''
  });
  
  let submitted = $state(false);
  
  async function handleSubmit(e: Event) {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 1000));
    submitted = true;
    formData = { name: '', email: '', message: '' };
    setTimeout(() => submitted = false, 5000);
  }
</script>

<section id="contacto" class="section-padding bg-slate-50 dark:bg-slate-800/50">
  <div class="container-max">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">{title}</h2>
    </div>
    
    <div class="grid lg:grid-cols-5 gap-8">
      <!-- Form -->
      <div class="lg:col-span-2 bg-white rounded-2xl p-8 shadow-lg dark:bg-slate-800">
        <form onsubmit={handleSubmit} class="space-y-5">
          <div>
            <label for="name" class="block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300">Nombre</label>
            <input type="text" id="name" bind:value={formData.name} required class="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white" />
          </div>
          <div>
            <label for="email" class="block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300">Email</label>
            <input type="email" id="email" bind:value={formData.email} required class="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white" />
          </div>
          <div>
            <label for="message" class="block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300">Mensaje</label>
            <textarea id="message" bind:value={formData.message} required rows={4} class="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white resize-none"></textarea>
          </div>
          <button type="submit" class="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700">
            <Send class="w-4 h-4" />
            Enviar
          </button>
          {#if submitted}
            <p class="text-emerald-600 text-center text-sm">¡Mensaje enviado!</p>
          {/if}
        </form>
      </div>
      
      <!-- Map -->
      <div class="lg:col-span-3 rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-auto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.070440774889!2d-58.3816!3d-34.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzE3LjAiUyA1OMKwMjMnNTQuNCJX!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style="border:0;"
          allowfullscreen={true}
          loading="lazy"
          title="Ubicación"
        ></iframe>
      </div>
    </div>
  </div>
</section>