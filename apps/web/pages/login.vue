<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  email: '',
  password: ''
})

const error = ref('')
const loading = ref(false)

async function login() {
  error.value = ''
  loading.value = true
  
  try {
    const res = await $fetch('http://localhost:3001/api/v1/auth/login', {
        method: 'POST',
        body: form.value
    })

    localStorage.setItem('token', (res as any).token)
    // Optional: Save user info if needed
    // localStorage.setItem('user', JSON.stringify((res as any).user))
    
    return navigateTo('/')
  } catch (err: any) {
    error.value = err.data?.message || 'Une erreur est survenue lors de la connexion.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-[#F6F6F6] py-12 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50">
      
      <!-- Header -->
      <div class="text-center">
        <h1 class="text-4xl font-extrabold text-[#25313C] tracking-tight mb-2">
          TimeOut
        </h1>
        <p class="text-sm text-gray-500">
          Connectez-vous à votre espace manager
        </p>
      </div>

      <!-- Error Alert -->
      <div v-if="error" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center transition-all duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
        {{ error }}
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="login">
        <div class="space-y-5">
          <div>
            <label for="email-address" class="block text-sm font-medium text-[#25313C] mb-1">Adresse Email</label>
            <input 
              v-model="form.email" 
              id="email-address" 
              name="email" 
              type="email" 
              autocomplete="email" 
              required 
              class="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-[#25313C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F8DF1B] focus:border-transparent transition-all duration-200 sm:text-sm"
              placeholder="votre@email.com"
            >
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-[#25313C] mb-1">Mot de passe</label>
            <input 
              v-model="form.password" 
              id="password" 
              name="password" 
              type="password" 
              autocomplete="current-password" 
              required 
              class="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-[#25313C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F8DF1B] focus:border-transparent transition-all duration-200 sm:text-sm"
              placeholder="••••••••"
            >
          </div>
        </div>

        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input id="remember-me" name="remember-me" type="checkbox" class="h-4 w-4 text-[#F8DF1B] focus:ring-[#F8DF1B] border-gray-300 rounded">
            <label for="remember-me" class="ml-2 block text-sm text-gray-500">
              Se souvenir de moi
            </label>
          </div>

          <div class="text-sm">
            <a href="#" class="font-medium text-[#25313C] hover:text-black transition-colors">
              Mot de passe oublié ?
            </a>
          </div>
        </div>

        <div>
          <button 
            type="submit" 
            :disabled="loading"
            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-[#25313C] bg-[#F8DF1B] hover:bg-[#ffe62b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F8DF1B] shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
          >
            <span v-if="loading" class="absolute left-0 inset-y-0 flex items-center pl-3">
              <!-- Simple spinner -->
              <svg class="animate-spin h-5 w-5 text-[#25313C]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
            {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
          </button>
        </div>

        <div class="text-sm text-center pt-2">
            <p class="text-gray-500">
                Pas encore de compte ? 
                <NuxtLink to="/register" class="font-bold text-[#25313C] hover:underline decoration-[#F8DF1B] decoration-2 underline-offset-2 transition-all">
                    Créer un compte
                </NuxtLink>
            </p>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
/* Optional: Add custom animations or overrides if tailwind isn't enough */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.font-sans {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
</style>
