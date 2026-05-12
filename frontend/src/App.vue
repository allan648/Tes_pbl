<template>
  <div class="min-h-screen flex flex-col bg-[#F8FAFC]">
    <header class="fixed top-0 w-full z-50 transition-all duration-500 pt-6 px-4 pointer-events-none">
      <div class="max-w-7xl mx-auto pointer-events-auto">
        <div class="flex justify-between items-center transition-all duration-500 rounded-full border"
             :class="scrolled ? 'bg-white/80 backdrop-blur-xl border-white/50 shadow-2xl shadow-indigo-900/10 py-3 px-6' : 'bg-white/60 backdrop-blur-md border-white/30 shadow-lg shadow-slate-900/5 py-4 px-8'">
          
          <!-- Logo -->
          <router-link to="/" class="flex items-center gap-2.5 group">
            <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              ⛽
            </div>
            <span class="text-2xl font-black text-slate-900 tracking-tight font-display">Gas N <span class="text-indigo-600">Go</span></span>
          </router-link>
          
          <!-- Navigation -->
          <div class="flex items-center gap-4">
            <!-- Desktop Nav -->
            <nav class="hidden md:flex gap-8 items-center">
              <router-link to="/katalog" class="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Cars</router-link>
              <router-link to="/categories" class="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Categories</router-link>
              <router-link to="/about" class="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">About Us</router-link>
              
              <template v-if="store.user">
                <router-link v-if="store.profile?.role === 'admin'" to="/admin" class="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors relative group">
                  Admin Dashboard
                  <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                </router-link>
                
                <div class="relative group">
                  <button class="flex items-center gap-2.5 text-sm font-bold text-slate-700 bg-white/50 hover:bg-white px-2 py-1.5 pr-4 rounded-full shadow-sm border border-slate-200/50 hover:border-slate-300 transition-all">
                    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-indigo-700 font-black uppercase shadow-inner">
                      {{ store.profile?.full_name?.charAt(0) || 'U' }}
                    </div>
                    <span>{{ store.profile?.full_name?.split(' ')[0] || 'User' }}</span>
                    <svg class="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  
                  <!-- Dropdown -->
                  <div class="absolute right-0 mt-3 w-56 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right group-hover:translate-y-0 translate-y-2">
                    <div class="p-3">
                      <div class="px-4 py-3 mb-2 bg-slate-50 rounded-xl">
                        <p class="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-0.5">{{ store.profile?.role === 'admin' ? 'Admin' : 'Customer' }}</p>
                        <p class="text-sm font-bold text-slate-900 truncate">{{ store.profile?.email || store.user.email }}</p>
                      </div>
                      <router-link to="/profile" class="w-full text-left flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 rounded-xl transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                        My Profile
                      </router-link>
                      <router-link to="/my-orders" class="w-full text-left flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 rounded-xl transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                        My Orders
                      </router-link>
                      <div class="my-1.5 border-t border-slate-100"></div>
                      <button @click="logout" class="w-full text-left flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </template>
              
              <template v-else>
                <router-link to="/login" class="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Sign In</router-link>
                <router-link to="/register" class="bg-slate-900 hover:bg-indigo-600 text-white text-sm font-bold px-6 py-3 rounded-full transition-all duration-300 shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.3)] transform hover:-translate-y-0.5 flex items-center gap-2">
                  Get Started
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </router-link>
              </template>
            </nav>

            <!-- Mobile Menu Button -->
            <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden p-2 rounded-xl bg-white/50 border border-slate-200 text-slate-600 hover:bg-white transition-all">
              <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu Overlay -->
      <transition 
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-[-10px]"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-[-10px]"
      >
        <div v-if="mobileMenuOpen" class="md:hidden absolute top-full left-4 right-4 mt-4 pointer-events-auto">
          <div class="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
            <div class="p-6 space-y-4">
              <router-link @click="mobileMenuOpen = false" to="/katalog" class="block text-lg font-bold text-slate-700 hover:text-indigo-600 transition-colors">Cars</router-link>
              <router-link @click="mobileMenuOpen = false" to="/categories" class="block text-lg font-bold text-slate-700 hover:text-indigo-600 transition-colors">Categories</router-link>
              <router-link @click="mobileMenuOpen = false" to="/about" class="block text-lg font-bold text-slate-700 hover:text-indigo-600 transition-colors">About Us</router-link>
              
              <div class="pt-4 border-t border-slate-100">
                <template v-if="store.user">
                  <div class="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-2xl">
                    <div class="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-indigo-700 font-black text-xl">
                      {{ store.profile?.full_name?.charAt(0) || 'U' }}
                    </div>
                    <div>
                      <p class="text-sm font-bold text-slate-900">{{ store.profile?.full_name || 'User' }}</p>
                      <p class="text-xs text-slate-500 truncate max-w-[150px]">{{ store.profile?.email || store.user.email }}</p>
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-2 gap-3">
                    <router-link @click="mobileMenuOpen = false" to="/profile" class="flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-bold text-slate-700 transition-all">
                      <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                      Profile
                    </router-link>
                    <router-link @click="mobileMenuOpen = false" to="/my-orders" class="flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-bold text-slate-700 transition-all">
                      <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                      Orders
                    </router-link>
                  </div>
                  
                  <button @click="logout(); mobileMenuOpen = false" class="w-full mt-4 flex items-center justify-center gap-2 px-4 py-4 bg-red-50 hover:bg-red-100 rounded-xl text-sm font-bold text-red-600 transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    Sign Out
                  </button>
                </template>
                
                <template v-else>
                  <div class="flex flex-col gap-3">
                    <router-link @click="mobileMenuOpen = false" to="/login" class="w-full text-center py-4 text-slate-600 font-bold hover:text-indigo-600 transition-colors">Sign In</router-link>
                    <router-link @click="mobileMenuOpen = false" to="/register" class="w-full text-center py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200">Get Started</router-link>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </header>
    
    <!-- Main Content -->
    <main class="flex-grow pt-20">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <footer class="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
          <div class="md:col-span-2">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">⛽</div>
              <span class="text-2xl font-bold text-white font-display">Gas N Go<span class="text-indigo-500">.</span></span>
            </div>
            <p class="text-slate-400 max-w-sm leading-relaxed mb-6">Premium car rental service in Bali. Experience the ease of traveling around the Island of the Gods with our best fleet.</p>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 text-slate-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 text-slate-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 class="text-white font-bold mb-6 tracking-wider uppercase text-sm">Contact Us</h4>
            <ul class="space-y-4 text-sm">
              <li class="flex items-center gap-3">
                <svg class="w-5 h-5 text-indigo-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <a href="https://wa.me/6281234567890" target="_blank" class="hover:text-white transition-colors">WhatsApp: +62 812 3456 7890</a>
              </li>
              <li class="flex items-center gap-3">
                <svg class="w-5 h-5 text-indigo-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <a href="mailto:hello@gasngo.com" class="hover:text-white transition-colors">hello@gasngo.com</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 class="text-white font-bold mb-6 tracking-wider uppercase text-sm">Location</h4>
            <ul class="space-y-4 text-sm">
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span class="leading-relaxed">Jl. Raya Kuta No. 123,<br>Badung Regency,<br>Bali 80361, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; 2026 Gas N Go. All Rights Reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Global Toast Notification -->
    <transition name="slide-up">
      <div v-if="store.toast.show" class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl font-medium text-sm text-white transform transition-all duration-300" :class="store.toast.type === 'error' ? 'bg-red-600 shadow-red-600/30' : store.toast.type === 'success' ? 'bg-emerald-600 shadow-emerald-600/30' : 'bg-indigo-600 shadow-indigo-600/30'">
        <svg v-if="store.toast.type === 'success'" class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <svg v-else-if="store.toast.type === 'error'" class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <svg v-else class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <p>{{ store.toast.message }}</p>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue'
import { useAppStore } from './store'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()
const scrolled = ref(false)
const mobileMenuOpen = ref(false)

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(async () => {
  store.fetchUser()
  window.addEventListener('scroll', handleScroll)

  // Load Midtrans Script dynamically using backend config
  try {
    const res = await fetch('http://localhost:3000/api/config/midtrans');
    const data = await res.json();
    if (data.clientKey) {
      const script = document.createElement('script');
      script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
      script.setAttribute('data-client-key', data.clientKey);
      document.head.appendChild(script);
    }
  } catch (error) {
    console.error('Failed to load Midtrans config:', error);
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const logout = async () => {
  await store.logout()
  router.push('/login')
}
</script>
