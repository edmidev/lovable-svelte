<script lang="ts">
  import type { ContactProps } from '$lib/types';
  import { Mail, Phone, MapPin, Send } from 'lucide-svelte';
  
  let { title, info, services }: ContactProps = $props();
  
  let formData = $state({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });
  
  let isSubmitting = $state(false);
  let submitted = $state(false);
  
  async function handleSubmit(e: Event) {
    e.preventDefault();
    isSubmitting = true;
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    isSubmitting = false;
    submitted = true;
    formData = { name: '', email: '', company: '', service: '', message: '' };
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      submitted = false;
    }, 5000);
  }
</script>

<section id="contacto" class="section-padding bg-white dark:bg-slate-900">
  <div class="container-max">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 dark:text-slate-100">
        {title}
      </h2>
    </div>
    
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-20">
      <!-- Contact Form -->
      <div class="bg-slate-50 rounded-2xl p-8 lg:p-10 dark:bg-slate-800">
        <form onsubmit={handleSubmit} class="space-y-6">
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label for="name" class="block text-sm font-medium text-slate-700 mb-2 dark:text-slate-300">
                Nombre completo *
              </label>
              <input
                type="text"
                id="name"
                bind:value={formData.name}
                required
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400"
                placeholder="Tu nombre"
              />
            </div>
            
            <div>
              <label for="email" class="block text-sm font-medium text-slate-700 mb-2 dark:text-slate-300">
                Email *
              </label>
              <input
                type="email"
                id="email"
                bind:value={formData.email}
                required
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label for="company" class="block text-sm font-medium text-slate-700 mb-2 dark:text-slate-300">
                Empresa
              </label>
              <input
                type="text"
                id="company"
                bind:value={formData.company}
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400"
                placeholder="Nombre de tu empresa"
              />
            </div>
            
            {#if services}
              <div>
                <label for="service" class="block text-sm font-medium text-slate-700 mb-2 dark:text-slate-300">
                  Servicio de interés
                </label>
                <select
                  id="service"
                  bind:value={formData.service}
                  class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                >
                  <option value="">Seleccionar...</option>
                  {#each services as service}
                    <option value={service}>{service}</option>
                  {/each}
                </select>
              </div>
            {/if}
          </div>
          
          <div>
            <label for="message" class="block text-sm font-medium text-slate-700 mb-2 dark:text-slate-300">
              Mensaje *
            </label>
            <textarea
              id="message"
              bind:value={formData.message}
              required
              rows={5}
              class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow resize-none dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400"
              placeholder="Cuéntanos sobre tu proyecto..."
            ></textarea>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            class="w-full flex items-center justify-center gap-2 px-6 py-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {#if isSubmitting}
              <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enviando...
            {:else}
              <Send class="w-5 h-5" />
              Enviar mensaje
            {/if}
          </button>
          
          {#if submitted}
            <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <p class="text-emerald-700 font-medium text-center">
                ¡Gracias por tu mensaje! Te contactaremos pronto.
              </p>
            </div>
          {/if}
        </form>
      </div>
      
      <!-- Contact Info -->
      <div class="space-y-8">
        <div>
          <h3 class="text-xl font-bold text-slate-900 mb-6 dark:text-slate-100">
            Información de contacto
          </h3>
          
          <div class="space-y-6">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 dark:bg-indigo-900/30">
                <Mail class="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p class="font-medium text-slate-900 dark:text-slate-100">Email</p>
                <a href="mailto:{info.email}" class="text-slate-600 hover:text-indigo-600 transition-colors dark:text-slate-300 dark:hover:text-indigo-400">
                  {info.email}
                </a>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 dark:bg-indigo-900/30">
                <Phone class="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p class="font-medium text-slate-900 dark:text-slate-100">Teléfono</p>
                <a href="tel:{info.phone}" class="text-slate-600 hover:text-indigo-600 transition-colors dark:text-slate-300 dark:hover:text-indigo-400">
                  {info.phone}
                </a>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 dark:bg-indigo-900/30">
                <MapPin class="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p class="font-medium text-slate-900 dark:text-slate-100">Dirección</p>
                <p class="text-slate-600 dark:text-slate-300">
                  {info.address}<br />
                  {info.city}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Map placeholder -->
        <div class="rounded-2xl overflow-hidden shadow-lg h-64 bg-slate-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.070440774889!2d-58.3816!3d-34.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzE3LjAiUyA1OMKwMjMnNTQuNCJX!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            class="border-0"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Ubicación de Francis Agency"
          ></iframe>
        </div>
        
        <!-- Office hours -->
        <div class="bg-indigo-50 rounded-2xl p-6 dark:bg-indigo-900/20">
          <h4 class="font-bold text-slate-900 mb-3 dark:text-slate-100">Horario de atención</h4>
          <div class="space-y-2 text-slate-600 dark:text-slate-300">
            <p>Lunes - Viernes: 9:00 AM - 6:00 PM</p>
            <p>Sábados: 10:00 AM - 2:00 PM</p>
            <p>Domingos: Cerrado</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>