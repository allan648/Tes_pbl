<template>
  <div class="min-h-screen flex bg-white">
    <!-- Left Panel - Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
      <div class="absolute top-0 left-0 -ml-20 -mt-20 w-64 h-64 rounded-full bg-indigo-50 blur-3xl"></div>
      <div class="absolute bottom-0 right-0 -mr-20 -mb-20 w-64 h-64 rounded-full bg-cyan-50 blur-3xl"></div>

      <div class="w-full max-w-md relative z-10">
        <div class="text-center lg:text-left mb-10">
          <h2 class="text-3xl font-extrabold text-slate-900 font-display mb-2">Create Account</h2>
          <p class="text-slate-500">Join us to start renting premium vehicles.</p>
        </div>
        
        <form class="space-y-5" @submit.prevent="handleRegister">
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
            <input v-model="fullName" type="text" required class="block w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all shadow-sm" placeholder="John Doe">
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Phone Number (WhatsApp)</label>
            <input v-model="phoneNumber" type="text" required class="block w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all shadow-sm" placeholder="081234567890">
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
            <input v-model="email" type="email" required class="block w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all shadow-sm" placeholder="you@example.com">
          </div>
          
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <input v-model="password" type="password" required class="block w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all shadow-sm" placeholder="••••••••">
          </div>

          <transition name="fade">
            <div v-if="errorMsg" class="p-4 bg-red-50 rounded-xl flex items-start gap-3 border border-red-100">
              <svg class="w-5 h-5 text-red-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <p class="text-sm text-red-700 font-medium">{{ errorMsg }}</p>
            </div>
          </transition>

          <button type="submit" :disabled="loading" class="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-500/30 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform active:scale-[0.98]">
            <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            {{ loading ? 'Creating Account...' : 'Sign Up' }}
          </button>
        </form>
        
        <p class="mt-8 text-center text-sm text-slate-500">
          Already have an account? 
          <router-link to="/login" class="font-bold text-indigo-600 hover:text-indigo-500 transition-colors">Sign in here</router-link>
        </p>
      </div>
    </div>

    <!-- Right Panel - Illustration/Image -->
    <div class="hidden lg:flex w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1500&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
      <div class="absolute inset-0 bg-gradient-to-bl from-cyan-600/50 to-slate-900/80 mix-blend-multiply"></div>
      
      <div class="relative z-10 p-12 text-white max-w-lg">
        <h1 class="text-4xl font-black font-display leading-tight mb-4">Your Premium Experience Awaits.</h1>
        <p class="text-cyan-100 text-lg font-light leading-relaxed">Register now to explore top-tier vehicles and seamless booking right at your fingertips.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from '../store'
import { useRouter } from 'vue-router'

const fullName = ref('')
const phoneNumber = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')
const store = useAppStore()
const router = useRouter()

const handleRegister = async () => {
  loading.value = true
  errorMsg.value = ''
  
  if (password.value.length < 6) {
    errorMsg.value = 'Password must be at least 6 characters'
    loading.value = false
    return
  }

  const { error } = await store.register(email.value, password.value, fullName.value, phoneNumber.value)
  
  if (error) {
    errorMsg.value = error.message
    store.showToast(error.message, 'error')
  } else {
    store.showToast('Account created successfully!', 'success')
    router.push('/')
  }
  loading.value = false
}
</script>
