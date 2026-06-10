<template>
  <div class="pb-24">
    <!-- Hero Section -->
    <section class="relative pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden bg-slate-900">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
      <div class="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-600 blur-[128px] opacity-50 mix-blend-screen pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-cyan-500 blur-[128px] opacity-50 mix-blend-screen pointer-events-none"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 font-display tracking-tight leading-tight">
          Rent a Car in <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Bali</span> Easily
        </h1>
        <p class="text-base md:text-xl text-slate-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Experience the convenience and speed of car rental services with or without a driver. Your holiday in Bali is now more comfortable without the hassle.
        </p>
        <div class="flex justify-center gap-4">
          <button @click="router.push('/katalog')" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-[0_0_40px_rgba(79,70,229,0.4)] hover:shadow-[0_0_60px_rgba(79,70,229,0.6)] transform hover:-translate-y-1">
            View Cars
          </button>
        </div>
      </div>
    </section>

    <!-- Catalog Section Wrapper -->
    <div class="relative z-20 bg-[#F8FAFC] rounded-t-[3rem] -mt-24 pt-24 pb-24">
      <section id="catalog" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-end mb-12">
        <div class="relative">
          <!-- Subtle text glow behind the title -->
          <div class="absolute -inset-1 bg-indigo-500/20 blur-xl rounded-full"></div>
          <h2 class="text-4xl font-black text-slate-900 font-display relative">Popular <span class="text-indigo-600">Cars</span></h2>
          <p class="text-slate-500 mt-3 text-lg font-light relative">The best fleet selection to accompany your holiday on the Island of the Gods.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <!-- Elegant Premium Cards -->
        <div v-for="car in store.cars.slice(0, 3)" :key="car.id" class="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(79,70,229,0.3)] transition-all duration-500 transform hover:-translate-y-2 flex flex-col relative">
          
          <!-- Image Section -->
          <div class="relative h-64 overflow-hidden bg-slate-50 p-2">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2rem]"></div>
            
            <div class="w-full h-full overflow-hidden rounded-[2rem] relative">
              <img v-if="car.image_url" :src="car.image_url" :alt="car.name" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" />
              <div v-else class="w-full h-full flex items-center justify-center text-slate-300 bg-slate-100">
                <svg class="w-16 h-16 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              </div>
            </div>
            
            <!-- Floating Badge -->
            <div class="absolute top-6 left-6 z-20 flex flex-col gap-2">
              <div class="bg-white/90 backdrop-blur-xl text-slate-900 text-xs font-bold px-4 py-2 rounded-2xl shadow-lg border border-white/50 flex items-center gap-1.5 w-max">
                <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                {{ car.year }}
              </div>
              <div class="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-xl shadow-lg border border-white/10 uppercase tracking-widest w-max">
                {{ car.category || 'Premium Car' }}
              </div>
            </div>
          </div>
          
          <!-- Content Section -->
          <div class="p-8 pt-6 flex-grow flex flex-col relative bg-white">
            <div class="flex justify-between items-start mb-3">
              <div>
                <p class="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-1.5">{{ car.brand }}</p>
                <h3 class="text-3xl font-black text-slate-900 font-display leading-none">{{ car.name }}</h3>
              </div>
            </div>
            
            <p class="text-slate-500 text-sm mt-3 mb-8 line-clamp-2 leading-relaxed flex-grow font-light">{{ car.description || 'Premium vehicle tailored for comfort and style.' }}</p>
            
            <!-- Bottom Action Area -->
            <div class="pt-6 border-t border-slate-100/80 flex flex-col gap-5 mt-auto">
              <div class="flex items-end justify-between">
                <div>
                  <span class="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">Rental Rate</span>
                  <div class="flex items-baseline gap-1">
                    <span class="text-2xl font-black text-slate-900 font-display">Rp{{ formatPrice(car.price_per_day) }}</span>
                    <span class="text-slate-400 text-sm font-medium">/day</span>
                  </div>
                </div>
              </div>
              
              <div class="flex gap-3">
                <button @click="openDetailModal(car)" class="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-sm py-3 rounded-xl transition-colors border border-slate-200">
                  Details
                </button>
                <button @click="openBookingModal(car)" class="flex-1 bg-slate-900 text-white hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/40 font-bold text-sm py-3 rounded-xl transition-all duration-300">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>

      <!-- Cara Sewa (How It Works) -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-black text-slate-900 font-display">How to <span class="text-indigo-600">Rent</span></h2>
          <p class="text-slate-500 mt-3 text-lg font-light">A simple rental process in 3 easy steps.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          <!-- Connector Line (Desktop Only) -->
          <div class="hidden md:block absolute top-12 left-20 right-20 h-0.5 bg-slate-200 z-0"></div>
          
          <!-- Step 1 -->
          <div class="relative z-10 flex flex-col items-center text-center">
            <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-slate-100 mb-6 group">
              <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">1. Choose a Car</h3>
            <p class="text-slate-500 font-light px-4">Browse our catalog and find the car that best suits your trip.</p>
          </div>
          
          <!-- Step 2 -->
          <div class="relative z-10 flex flex-col items-center text-center">
            <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-slate-100 mb-6 group">
              <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              </div>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">2. Select Dates</h3>
            <p class="text-slate-500 font-light px-4">Choose the pickup and return schedule according to your holiday itinerary.</p>
          </div>
          
          <!-- Step 3 -->
          <div class="relative z-10 flex flex-col items-center text-center">
            <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-slate-100 mb-6 group">
              <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">3. Booking Complete</h3>
            <p class="text-slate-500 font-light px-4">Pay the Down Payment safely, and your dream car will be waiting for your arrival in Bali!</p>
          </div>
        </div>
      </section>

      <!-- Call To Action -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 mb-10">
        <div class="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-tr from-indigo-600/30 to-cyan-500/30 mix-blend-overlay"></div>
          <div class="absolute -top-32 -left-32 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-40"></div>
          <div class="absolute -bottom-32 -right-32 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-40"></div>
          
          <div class="relative z-10">
            <h2 class="text-3xl md:text-5xl font-black text-white font-display mb-6 tracking-tight">Start Renting a Car Now</h2>
            <p class="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto font-light">
              Don't let your holiday be delayed. Get the best offers today and ensure vehicle availability upon arriving in Bali.
            </p>
            <button @click="router.push('/katalog')" class="bg-white text-slate-900 hover:bg-indigo-50 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              View All Cars
            </button>
          </div>
        </div>
      </section>
    </div>

    <!-- Detail Modal -->
    <transition name="fade">
      <div v-if="showDetailModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" @click="showDetailModal = false"></div>
        
        <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[95vh] transform transition-all">
          <div class="relative h-64 sm:h-80 bg-slate-100">
            <img v-if="selectedCarDetail?.image_url" :src="selectedCarDetail.image_url" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
            <button @click="showDetailModal = false" class="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div class="absolute bottom-6 left-8 right-8">
              <div class="flex items-center gap-3 mb-2">
                <span class="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{{ selectedCarDetail?.category || 'Premium Car' }}</span>
                <span class="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">{{ selectedCarDetail?.year }}</span>
              </div>
              <h2 class="text-4xl font-black text-white font-display leading-tight mb-1">{{ selectedCarDetail?.name }}</h2>
              <p class="text-white/80 text-lg font-medium tracking-wide">{{ selectedCarDetail?.brand }}</p>
            </div>
          </div>
          
          <div class="p-8 overflow-y-auto flex-grow bg-white">
            <div class="mb-8">
              <h3 class="text-lg font-bold text-slate-900 mb-3">Vehicle Overview</h3>
              <p class="text-slate-600 leading-relaxed">{{ selectedCarDetail?.description || 'Premium vehicle tailored for comfort and style. Experience the thrill of driving with unmatched elegance and power.' }}</p>
            </div>
            
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div class="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <span class="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Status</span>
                <span class="block text-emerald-600 font-bold">Available</span>
              </div>
              <div class="bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
                <span class="block text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">Plate</span>
                <span class="block text-indigo-700 font-black uppercase tracking-widest">{{ selectedCarDetail?.plate_number || '-' }}</span>
              </div>
              <div class="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <span class="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Transmission</span>
                <span class="block text-slate-800 font-bold">{{ selectedCarDetail?.transmission || 'Automatic' }}</span>
              </div>
              <div class="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <span class="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Seats</span>
                <span class="block text-slate-800 font-bold">{{ selectedCarDetail?.seats || 4 }}</span>
              </div>
              <div class="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <span class="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Fuel</span>
                <span class="block text-slate-800 font-bold">{{ selectedCarDetail?.fuel || 'Gasoline' }}</span>
              </div>
            </div>
          </div>
          
          <div class="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between rounded-b-[2rem]">
            <div>
              <span class="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">Rental Rate</span>
              <div class="flex items-baseline gap-1">
                <span class="text-2xl font-black text-slate-900 font-display">Rp{{ formatPrice(selectedCarDetail?.price_per_day) }}</span>
                <span class="text-slate-500 text-sm font-medium">/day</span>
              </div>
            </div>
            <button @click="proceedToBookFromDetail" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl transition-all font-bold text-sm shadow-lg shadow-indigo-500/30 flex items-center gap-2 group">
              Book This Car
              <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Booking Modal -->
    <transition name="fade">
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" @click="showModal = false"></div>
        
        <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[95vh] transform transition-all">
          <!-- Modal Header -->
          <div class="relative h-40 bg-slate-100">
            <img v-if="selectedCar?.image_url" :src="selectedCar.image_url" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
            <button @click="showModal = false" class="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div class="absolute bottom-4 left-6">
              <p class="text-white/80 text-xs font-medium uppercase tracking-wider">{{ selectedCar?.brand }}</p>
              <h2 class="text-3xl font-bold text-white font-display">{{ selectedCar?.name }}</h2>
            </div>
          </div>
          
          <div class="p-6 sm:p-8 overflow-y-auto flex-grow bg-white">
            <div class="space-y-5">
              
              <!-- Step Progress -->
              <div class="flex items-center justify-between mb-8 relative">
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 z-0 rounded-full"></div>
                <div class="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-500 z-0 rounded-full transition-all duration-300" :style="{ width: ((bookingStep - 1) / 2) * 100 + '%' }"></div>
                
                <div class="relative z-10 flex flex-col items-center gap-2">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors shadow-sm" :class="bookingStep >= 1 ? 'bg-indigo-600 text-white border-2 border-indigo-200' : 'bg-white text-slate-400 border-2 border-slate-200'">1</div>
                  <span class="text-[10px] font-bold uppercase tracking-wider" :class="bookingStep >= 1 ? 'text-indigo-600' : 'text-slate-400'">Details</span>
                </div>
                <div class="relative z-10 flex flex-col items-center gap-2">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors shadow-sm" :class="bookingStep >= 2 ? 'bg-indigo-600 text-white border-2 border-indigo-200' : 'bg-white text-slate-400 border-2 border-slate-200'">2</div>
                  <span class="text-[10px] font-bold uppercase tracking-wider" :class="bookingStep >= 2 ? 'text-indigo-600' : 'text-slate-400'">Documents</span>
                </div>
                <div class="relative z-10 flex flex-col items-center gap-2">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors shadow-sm" :class="bookingStep >= 3 ? 'bg-indigo-600 text-white border-2 border-indigo-200' : 'bg-white text-slate-400 border-2 border-slate-200'">3</div>
                  <span class="text-[10px] font-bold uppercase tracking-wider" :class="bookingStep >= 3 ? 'text-indigo-600' : 'text-slate-400'">Payment</span>
                </div>
              </div>

              <!-- STEP 1: Details -->
              <div v-show="bookingStep === 1" class="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Pickup Date</label>
                    <input type="date" v-model="bookingForm.startDate" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Return Date</label>
                    <input type="date" v-model="bookingForm.endDate" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" />
                  </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Pickup/Return Time</label>
                    <input type="time" v-model="bookingForm.pickupTime" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Contact Phone</label>
                    <input type="tel" v-model="bookingForm.phoneNumber" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" placeholder="0812..." />
                  </div>
                </div>
                
                <div>
                  <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Delivery/Pickup Address</label>
                  <textarea v-model="bookingForm.address" rows="2" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" placeholder="Enter your full address in Bali..."></textarea>
                </div>
              </div>

              <!-- STEP 2: Documents -->
              <div v-show="bookingStep === 2" class="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div class="bg-indigo-50 rounded-xl p-4 border border-indigo-100 mb-2">
                  <p class="text-sm text-indigo-800 font-medium flex gap-2"><svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Identity verification is required before proceeding to payment.</p>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Upload KTP (ID Card)</label>
                  <label class="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors" :class="{'border-emerald-400 bg-emerald-50': bookingForm.ktpFile}">
                    <div class="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg v-if="!bookingForm.ktpFile" class="w-6 h-6 mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                      <svg v-else class="w-6 h-6 mb-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                      <p class="text-xs font-medium" :class="bookingForm.ktpFile ? 'text-emerald-600' : 'text-slate-500'">{{ bookingForm.ktpFile ? bookingForm.ktpFile.name : 'Click to upload KTP image' }}</p>
                    </div>
                    <input type="file" class="hidden" accept="image/*" @change="(e) => bookingForm.ktpFile = e.target.files[0]" />
                  </label>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Upload Driver's License (SIM)</label>
                  <label class="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors" :class="{'border-emerald-400 bg-emerald-50': bookingForm.simFile}">
                    <div class="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg v-if="!bookingForm.simFile" class="w-6 h-6 mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                      <svg v-else class="w-6 h-6 mb-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                      <p class="text-xs font-medium" :class="bookingForm.simFile ? 'text-emerald-600' : 'text-slate-500'">{{ bookingForm.simFile ? bookingForm.simFile.name : 'Click to upload SIM image' }}</p>
                    </div>
                    <input type="file" class="hidden" accept="image/*" @change="(e) => bookingForm.simFile = e.target.files[0]" />
                  </label>
                </div>
              </div>

              <!-- STEP 3: Payment -->
              <div v-show="bookingStep === 3" class="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <transition name="fade">
                  <div v-if="totalDays > 0" class="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-2xl p-5 border border-indigo-100/50 relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    
                    <div class="flex justify-between items-center mb-3">
                      <span class="text-slate-600 font-medium">Rental Duration</span>
                      <span class="bg-white px-3 py-1 rounded-lg text-indigo-700 font-bold shadow-sm text-sm">{{ totalDays }} Days</span>
                    </div>
                    
                    <div class="flex justify-between items-center mb-4">
                      <span class="text-slate-600 font-medium">Estimated Total</span>
                      <span class="text-slate-900 font-bold">Rp{{ formatPrice(totalPrice) }}</span>
                    </div>
                    
                    <div class="pt-4 border-t border-indigo-200/50 flex justify-between items-center">
                      <div>
                        <span class="block text-indigo-800 font-bold text-sm">Down Payment (30%)</span>
                        <span class="block text-indigo-600/70 text-xs mt-0.5">Must be paid now</span>
                      </div>
                      <span class="font-black text-indigo-700 text-2xl">Rp{{ formatPrice(dpAmount) }}</span>
                    </div>
                  </div>
                </transition>
              </div>

            </div>
          </div>
          
          <div class="p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-3 rounded-b-[2rem]">
            <button @click="showModal = false" class="px-6 py-3 text-slate-600 hover:bg-slate-200 rounded-xl transition font-semibold text-sm">Cancel</button>
            <div class="flex gap-2">
              <button v-if="bookingStep > 1" @click="bookingStep--" class="px-6 py-3 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition font-semibold text-sm">Back</button>
              <button v-if="bookingStep < 3" @click="nextStep" class="bg-slate-900 hover:bg-indigo-600 text-white px-8 py-3 rounded-xl transition-all font-semibold text-sm shadow-lg">Next Step</button>
              <button v-if="bookingStep === 3" @click="processDP" :disabled="isProcessing || totalDays <= 0" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl transition-all font-semibold text-sm shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2 group">
                <svg v-if="isProcessing" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>{{ isProcessing ? 'Processing...' : 'Pay Down Payment' }}</span>
                <svg v-if="!isProcessing" class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../store'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()

const showModal = ref(false)
const showDetailModal = ref(false)
const selectedCar = ref(null)
const selectedCarDetail = ref(null)
const isProcessing = ref(false)
const activeCategory = ref('All')
const bookingStep = ref(1)

const filteredCars = computed(() => {
  if (activeCategory.value === 'All') return store.cars
  return store.cars.filter(car => (car.category || 'Premium Car') === activeCategory.value)
})

const openDetailModal = (car) => {
  selectedCarDetail.value = car
  showDetailModal.value = true
}

const proceedToBookFromDetail = () => {
  showDetailModal.value = false
  openBookingModal(selectedCarDetail.value)
}

const bookingForm = ref({
  startDate: '',
  endDate: '',
  pickupTime: '10:00',
  phoneNumber: '',
  address: '',
  ktpFile: null,
  simFile: null,
  paymentMethod: 'cash_with_dp'
})

onMounted(() => {
  store.fetchCars()
})

const scrollToCatalog = () => {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const openBookingModal = (car) => {
  if (!store.user) {
    router.push('/login')
    return
  }
  selectedCar.value = car
  bookingStep.value = 1
  bookingForm.value = { 
    startDate: '', endDate: '', pickupTime: '10:00', phoneNumber: store.profile?.phone_number || '',
    address: '', ktpFile: null, simFile: null, paymentMethod: 'cash_with_dp' 
  }
  showModal.value = true
}

const nextStep = () => {
  if (bookingStep.value === 1) {
    if (!bookingForm.value.startDate || !bookingForm.value.endDate) {
      store.showToast('Please select pickup and return dates.', 'error')
      return
    }
    if (!bookingForm.value.phoneNumber || !bookingForm.value.address) {
      store.showToast('Please provide your phone number and address.', 'error')
      return
    }
    bookingStep.value = 2
  } else if (bookingStep.value === 2) {
    if (!bookingForm.value.ktpFile || !bookingForm.value.simFile) {
      store.showToast('Please upload both KTP and SIM for verification.', 'error')
      return
    }
    bookingStep.value = 3
  }
}

const totalDays = computed(() => {
  if (!bookingForm.value.startDate || !bookingForm.value.endDate) return 0
  const start = new Date(bookingForm.value.startDate)
  const end = new Date(bookingForm.value.endDate)
  const diffTime = end - start
  if (diffTime < 0) return 0
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return days > 0 ? days : 0
})

const totalPrice = computed(() => {
  return totalDays.value * (selectedCar.value?.price_per_day || 0)
})

const dpAmount = computed(() => {
  return totalPrice.value * 0.3
})

const processDP = async () => {
  if (totalDays.value <= 0) return
  isProcessing.value = true
  
  try {
    // 1. Upload Documents to Supabase Storage (assuming bucket 'rental_documents')
    let ktpUrl = null
    let simUrl = null

    if (bookingForm.value.ktpFile) {
      const ext = bookingForm.value.ktpFile.name.split('.').pop()
      const ktpName = `ktp_${store.user.id}_${Date.now()}.${ext}`
      const { error: ktpErr } = await supabase.storage.from('rental_documents').upload(ktpName, bookingForm.value.ktpFile)
      if (ktpErr) throw new Error('KTP Upload Failed: ' + ktpErr.message)
      ktpUrl = supabase.storage.from('rental_documents').getPublicUrl(ktpName).data.publicUrl
    }

    if (bookingForm.value.simFile) {
      const ext = bookingForm.value.simFile.name.split('.').pop()
      const simName = `sim_${store.user.id}_${Date.now()}.${ext}`
      const { error: simErr } = await supabase.storage.from('rental_documents').upload(simName, bookingForm.value.simFile)
      if (simErr) throw new Error('SIM Upload Failed: ' + simErr.message)
      simUrl = supabase.storage.from('rental_documents').getPublicUrl(simName).data.publicUrl
    }

    // Notice: We are now using the correct rentals table instead of the old transactions simulation in Home.vue
    const payload = {
      user_id: store.user.id,
      car_id: selectedCar.value.id,
      start_date: bookingForm.value.startDate,
      end_date: bookingForm.value.endDate,
      pickup_time: bookingForm.value.pickupTime,
      phone_number: bookingForm.value.phoneNumber,
      ktp_url: ktpUrl,
      sim_url: simUrl,
      address: bookingForm.value.address,
      total_price: totalPrice.value,
      dp_amount: dpAmount.value,
      user_name: store.user.user_metadata?.full_name || store.user.email,
      user_email: store.user.email,
      car_name: selectedCar.value.name,
      payment_method: bookingForm.value.paymentMethod
    }

    const response = await fetch('http://localhost:3000/api/rentals/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    
    const result = await response.json()
    if (!result.success) throw new Error(result.message)

    const rentalId = result.rental_id
    showModal.value = false
    
    // Trigger Midtrans payment
    window.snap.pay(result.token, {
      onSuccess: async function(snapResult){
        try {
          await fetch('http://localhost:3000/api/rentals/update-status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              rental_id: rentalId, 
              status: 'dp_paid', 
              midtrans_transaction_id: snapResult.transaction_id || snapResult.order_id
            })
          })
        } catch(e) { console.error('Status update error:', e) }
        store.showToast('Payment successful! Your booking is confirmed.', 'success')
        router.push('/my-orders')
      },
      onPending: function(snapResult){
        store.showToast('Waiting for your payment to be confirmed...', 'info')
        router.push('/my-orders')
      },
      onError: function(snapResult){
        store.showToast('Payment failed! Please try again.', 'error')
      },
      onClose: function(){
        store.showToast('Payment popup closed. Your booking is saved but payment not complete.', 'info')
        router.push('/my-orders')
      }
    })
  } catch (error) {
    console.error(error)
    store.showToast('An error occurred: ' + error.message, 'error')
  } finally {
    isProcessing.value = false
  }
}
</script>
