<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Temporary mock data or fetch logic
const user = ref({ name: 'Coach' })
const nextMatch = ref({
    opponent: 'Tigers FC',
    date: 'Samedi 12 Fev, 15:00',
    location: 'Stade Municipal'
})

// Quick auth check (replace with real middleware later)
onMounted(() => {
    const token = localStorage.getItem('token')
    if (!token) {
        navigateTo('/login')
    }
})
</script>

<template>
  <div>
    <!-- Welcome Section -->
    <div class="mb-8">
      <h1 class="text-3xl font-extrabold text-[#25313C]">Bonjour, {{ user.name }} !</h1>
      <p class="text-gray-500 mt-2">Voici ce qu'il se passe aujourd'hui dans votre équipe.</p>
    </div>

    <!-- Widgets Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <!-- Next Match Widget -->
      <div class="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
        <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold text-[#25313C]">Prochain Match</h3>
            <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">J-3</span>
        </div>
        <div class="border-t pt-4">
            <div class="flex items-center justify-between">
                <div class="text-center">
                    <div class="font-bold text-xl text-[#25313C]">Nous</div>
                </div>
                <div class="text-sm font-bold text-gray-400">VS</div>
                <div class="text-center">
                    <div class="font-bold text-xl text-[#25313C]">{{ nextMatch.opponent }}</div>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm text-gray-500">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ nextMatch.date }}
            </div>
             <div class="mt-2 flex items-center text-sm text-gray-500">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {{ nextMatch.location }}
            </div>
            <button class="mt-4 w-full bg-[#F8DF1B] text-[#25313C] font-bold py-2 rounded-xl text-sm hover:bg-[#ffe62b] transition-colors">
                Gérer la compo
            </button>
        </div>
      </div>

      <!-- Stats Widget -->
      <div class="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
         <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold text-[#25313C]">État de forme</h3>
        </div>
        <div class="flex items-end space-x-2 h-24 mt-4">
            <div class="w-1/5 bg-green-400 rounded-t-lg h-full" title="Victoire 3-1"></div>
            <div class="w-1/5 bg-green-400 rounded-t-lg h-3/4" title="Victoire 1-0"></div>
            <div class="w-1/5 bg-gray-300 rounded-t-lg h-1/2" title="Nul 2-2"></div>
            <div class="w-1/5 bg-red-400 rounded-t-lg h-1/4" title="Défaite 0-1"></div>
            <div class="w-1/5 bg-green-400 rounded-t-lg h-full" title="Victoire 4-2"></div>
        </div>
        <div class="mt-4 text-sm text-gray-500 text-center">
            3 Victoires sur les 5 derniers matchs
        </div>
      </div>

      <!-- Quick Actions Widget -->
        <div class="rounded-2xl border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center text-gray-500 hover:border-[#F8DF1B] hover:text-[#25313C] transition-colors cursor-pointer group">
            <div class="h-12 w-12 rounded-full bg-gray-100 group-hover:bg-[#F8DF1B] flex items-center justify-center transition-colors mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
            </div>
            <span class="font-bold text-sm">Créer un événement</span>
        </div>

    </div>
  </div>
</template>
