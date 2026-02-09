<script setup lang="ts">
import { ref, computed } from 'vue'

const step = ref(1)
const mode = ref<'create' | 'join'>('create')

// Form Data
const form = ref({
  name: '',
  email: '',
  password: '',
  teamName: '',
  teamCity: '',
  teamColor: '#000000',
  teamId: null as number | null
})

// Fetch teams for "Join" mode
const config = useRuntimeConfig()
// Ensure API base is correct. 
// If running dev, nuxt proxies /api properties usually, but here we might need full URL if not proxied
const { data: teams } = await useFetch('http://localhost:3001/api/v1/teams')

async function register() {
  try {
    const payload = {
        name: form.value.name,
        email: form.value.email,
        password: form.value.password,
        mode: mode.value,
        teamName: mode.value === 'create' ? form.value.teamName : undefined,
        teamCity: mode.value === 'create' ? form.value.teamCity : undefined,
        teamColor: mode.value === 'create' ? form.value.teamColor : undefined,
        teamId: mode.value === 'join' ? form.value.teamId : undefined,
    }

    const res = await $fetch('http://localhost:3001/api/v1/auth/register', {
        method: 'POST',
        body: payload
    })

    alert('Registration successful! Please login.')
    return navigateTo('/login')
  } catch (err: any) {
    alert('Registration failed: ' + (err.data?.message || err.message))
  }
}

function nextStep() {
    if (step.value === 1) {
        if (!form.value.name || !form.value.email || !form.value.password) {
            alert('Please fill all fields')
            return
        }
        step.value = 2
    } else if (step.value === 2) {
        // Mode selection, just go next
        step.value = 3
    }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create complete account
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Step {{ step }} of 3
        </p>
      </div>

      <!-- Step 1: User Info -->
      <div v-if="step === 1" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700">Full Name</label>
          <input v-model="form.name" type="text" required class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="John Doe">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Email address</label>
          <input v-model="form.email" type="email" required class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="john@example.com">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Password</label>
          <input v-model="form.password" type="password" required class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="******">
        </div>
        <button @click="nextStep" class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          Next
        </button>
      </div>

      <!-- Step 2: Choose Mode -->
      <div v-if="step === 2" class="space-y-6">
        <div class="flex flex-col gap-4">
            <button @click="mode = 'create'; nextStep()" class="w-full py-4 border-2 rounded-lg hover:bg-indigo-50 hover:border-indigo-500 transition-colors" :class="mode === 'create' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'">
                <span class="block text-lg font-medium text-gray-900">Create a Team</span>
                <span class="block text-sm text-gray-500">I want to start a new club</span>
            </button>
            <button @click="mode = 'join'; nextStep()" class="w-full py-4 border-2 rounded-lg hover:bg-indigo-50 hover:border-indigo-500 transition-colors" :class="mode === 'join' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'">
                <span class="block text-lg font-medium text-gray-900">Join a Team</span>
                <span class="block text-sm text-gray-500">I have a code or want to find my club</span>
            </button>
        </div>
        <button @click="step = 1" class="text-sm text-gray-500 hover:text-gray-700">Back</button>
      </div>

      <!-- Step 3: Team Details -->
      <div v-if="step === 3" class="space-y-6">
        <div v-if="mode === 'create'" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700">Team Name</label>
                <input v-model="form.teamName" type="text" class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700">City</label>
                <input v-model="form.teamCity" type="text" class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700">Team Color</label>
                <input v-model="form.teamColor" type="color" class="h-10 w-full rounded-md border border-gray-300 cursor-pointer">
            </div>
        </div>

        <div v-if="mode === 'join'" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700">Select Team</label>
                <select v-model="form.teamId" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                    <option :value="null">Select a team...</option>
                    <option v-for="team in teams" :key="team.id" :value="team.id">
                        {{ team.name }} ({{ team.city || 'No City' }})
                    </option>
                </select>
            </div>
        </div>

        <div class="flex justify-between items-center">
            <button @click="step = 2" class="text-sm text-gray-500 hover:text-gray-700">Back</button>
            <button @click="register" class="inline-flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Complete Registration
            </button>
        </div>
      </div>

    </div>
  </div>
</template>
