<template>
  <div class="pb-24">
    <!-- Hero Section -->
    <section class="relative pt-32 pb-48 overflow-hidden bg-slate-900">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
      <div class="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-600 blur-[128px] opacity-50 mix-blend-screen pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-cyan-500 blur-[128px] opacity-50 mix-blend-screen pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <p class="text-indigo-400 font-bold text-sm uppercase tracking-[0.3em] mb-4">Our Story</p>
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 font-display tracking-tight leading-tight">
          About <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">AutoRent</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
          Bali's premier car rental service, built on a passion for seamless travel and exceptional customer experiences.
        </p>
      </div>
    </section>

    <!-- Content Wrapper -->
    <div class="relative z-20 bg-[#F8FAFC] rounded-t-[3rem] -mt-24">

      <!-- Mission Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p class="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3">Our Mission</p>
            <h2 class="text-4xl font-black text-slate-900 font-display mb-6 leading-tight">
              Freedom to Explore, <span class="text-indigo-600">Without Limits.</span>
            </h2>
            <p class="text-slate-500 text-lg leading-relaxed mb-6 font-light">
              At AutoRent, we believe that exploring Bali should be effortless. Since our founding, we have been committed to providing premium vehicles with transparent pricing and zero hidden fees — so you can focus entirely on your journey.
            </p>
            <p class="text-slate-500 text-lg leading-relaxed font-light">
              Whether you're looking for a sleek city car, a comfortable family SUV, or a luxury vehicle to arrive in style, our carefully maintained fleet is ready for every adventure the Island of the Gods has to offer.
            </p>
          </div>
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 rounded-[3rem] blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop"
              alt="Bali landscape"
              class="relative w-full h-80 object-cover rounded-[2.5rem] shadow-2xl shadow-slate-900/20"
            />
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="bg-slate-900 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div v-for="stat in stats" :key="stat.label" class="group">
              <div class="text-4xl md:text-5xl font-black text-white font-display mb-2 group-hover:text-indigo-400 transition-colors duration-300">
                {{ stat.value }}
              </div>
              <div class="text-slate-400 text-sm font-semibold uppercase tracking-wider">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Values Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div class="text-center mb-16">
          <p class="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3">What We Stand For</p>
          <h2 class="text-4xl font-black text-slate-900 font-display">Our <span class="text-indigo-600">Core Values</span></h2>
          <p class="text-slate-500 mt-3 text-lg font-light">The principles that guide every car we rent and every customer we serve.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="value in values"
            :key="value.title"
            class="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(79,70,229,0.2)] transition-all duration-500 hover:-translate-y-1 group"
          >
            <div class="w-14 h-14 bg-indigo-50 group-hover:bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
              <component :is="'div'" v-html="value.icon" class="text-indigo-600 group-hover:text-white transition-colors duration-300"></component>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">{{ value.title }}</h3>
            <p class="text-slate-500 font-light leading-relaxed">{{ value.description }}</p>
          </div>
        </div>
      </section>

      <!-- Team Section -->
      <section class="bg-white py-24 border-t border-slate-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <p class="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3">The People Behind AutoRent</p>
            <h2 class="text-4xl font-black text-slate-900 font-display">Meet Our <span class="text-indigo-600">Team</span></h2>
            <p class="text-slate-500 mt-3 text-lg font-light">A passionate group dedicated to making your Bali experience unforgettable.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              v-for="member in team"
              :key="member.name"
              class="group text-center"
            >
              <div class="relative mb-5 mx-auto w-32 h-32">
                <div class="absolute inset-0 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-300 scale-110"></div>
                <img
                  :src="member.avatar"
                  :alt="member.name"
                  class="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 class="text-lg font-bold text-slate-900">{{ member.name }}</h3>
              <p class="text-indigo-600 text-sm font-semibold mt-1">{{ member.role }}</p>
              <p class="text-slate-500 text-sm mt-2 font-light leading-relaxed">{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div class="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-tr from-indigo-600/30 to-cyan-500/30 mix-blend-overlay"></div>
          <div class="absolute -top-32 -left-32 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-40"></div>
          <div class="absolute -bottom-32 -right-32 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-40"></div>

          <div class="relative z-10">
            <h2 class="text-3xl md:text-5xl font-black text-white font-display mb-6 tracking-tight">Ready to Hit the Road?</h2>
            <p class="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto font-light">
              Browse our premium fleet and book your perfect ride for your Bali adventure today.
            </p>
            <button @click="router.push('/katalog')" class="bg-white text-slate-900 hover:bg-indigo-50 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              View Our Fleet
            </button>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const stats = [
  { value: '500+', label: 'Happy Customers' },
  { value: '50+', label: 'Vehicles in Fleet' },
  { value: '5★', label: 'Average Rating' },
  { value: '24/7', label: 'Customer Support' },
]

const values = [
  {
    title: 'Transparency',
    description: 'No hidden fees, no surprises. What you see is exactly what you pay — always.',
    icon: `<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
  },
  {
    title: 'Quality First',
    description: 'Every vehicle in our fleet undergoes rigorous inspections and regular maintenance for your safety.',
    icon: `<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>`
  },
  {
    title: 'Customer Care',
    description: 'Our dedicated team is always ready to assist you before, during, and after your rental.',
    icon: `<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>`
  }
]

const team = [
  {
    name: 'Budi Santoso',
    role: 'Founder & CEO',
    bio: 'A Bali native with 10+ years in hospitality, passionate about seamless travel.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop&facepad=2'
  },
  {
    name: 'Ayu Pratiwi',
    role: 'Head of Operations',
    bio: 'Ensures every rental experience exceeds customer expectations end-to-end.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop&facepad=2'
  },
  {
    name: 'Wayan Darmawan',
    role: 'Fleet Manager',
    bio: 'Keeps our vehicles in peak condition so every drive is smooth and safe.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop&facepad=2'
  },
  {
    name: 'Sari Dewi',
    role: 'Customer Success',
    bio: 'Your go-to person for any questions, bookings, and on-trip support.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop&facepad=2'
  }
]
</script>
