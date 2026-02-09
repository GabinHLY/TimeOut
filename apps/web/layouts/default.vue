<script setup lang="ts">
import { ref } from 'vue'

const isSidebarOpen = ref(true)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

async function logout() {
  localStorage.removeItem('token')
  return navigateTo('/login')
}
</script>

<template>
  <div class="min-h-screen bg-[#F6F6F6] font-sans flex">
    
    <!-- Sidebar -->
    <aside 
      class="bg-[#25313C] text-white transition-all duration-300 ease-in-out flex flex-col fixed inset-y-0 left-0 z-50 lg:relative"
      :class="isSidebarOpen ? 'w-64' : 'w-20'"
    >
      <!-- Logo Area -->
      <div class="h-20 flex items-center justify-center border-b border-gray-700/50">
        <h1 v-if="isSidebarOpen" class="text-2xl font-bold tracking-tight text-white">TimeOut</h1>
        <span v-else class="text-xl font-bold">TO</span>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 py-6 px-3 space-y-2">
        <NuxtLink 
          to="/" 
          class="flex items-center px-4 py-3 rounded-xl transition-all group hover:bg-white/10"
          active-class="bg-[#F8DF1B] text-[#25313C] font-bold"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span v-if="isSidebarOpen" class="ml-3">Dashboard</span>
        </NuxtLink>

        <NuxtLink 
          to="/teams" 
          class="flex items-center px-4 py-3 rounded-xl transition-all group hover:bg-white/10 text-gray-300 hover:text-white"
          active-class="bg-[#F8DF1B] text-[#25313C] font-bold"
        >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          <span v-if="isSidebarOpen" class="ml-3">Équipes</span>
        </NuxtLink>
        
        <!-- Matches Link (placeholder) -->
         <NuxtLink 
          to="/matches" 
          class="flex items-center px-4 py-3 rounded-xl transition-all group hover:bg-white/10 text-gray-300 hover:text-white"
          active-class="bg-[#F8DF1B] text-[#25313C] font-bold"
        >
           <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          <span v-if="isSidebarOpen" class="ml-3">Matchs</span>
        </NuxtLink>

      </nav>

      <!-- User Profile / Footer -->
      <div class="p-4 border-t border-gray-700/50">
        <button @click="logout" class="flex items-center w-full px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span v-if="isSidebarOpen" class="ml-3">Déconnexion</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Wrapper -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        <!-- Header -->
        <header class="bg-white/80 backdrop-blur-md shadow-sm h-20 flex items-center justify-between px-8 z-40 sticky top-0">
            <div class="flex items-center">
                 <button @click="toggleSidebar" class="p-2 rounded-lg hover:bg-gray-100 text-gray-600 focus:outline-none">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <h2 class="ml-4 text-xl font-bold text-[#25313C]">Tableau de bord</h2>
            </div>
            
            <div class="flex items-center space-x-4">
               <!-- Notifications or other header actions can go here -->
               <div class="h-10 w-10 rounded-full bg-[#F8DF1B] flex items-center justify-center font-bold text-[#25313C]">
                   G
               </div>
            </div>
        </header>

        <!-- Main Content Area -->
        <main class="flex-1 overflow-y-auto p-8">
            <slot />
        </main>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.font-sans {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
</style>
