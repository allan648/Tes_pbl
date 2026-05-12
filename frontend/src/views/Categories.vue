<template>
  <div class="pb-24">
    <!-- Hero Banner -->
    <section class="relative pt-32 pb-32 overflow-hidden bg-slate-900">
      <div class="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-600 blur-[128px] opacity-50 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-cyan-500 blur-[128px] opacity-50 pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 class="text-4xl md:text-5xl font-black text-white mb-4 font-display tracking-tight">
          Browse by <span class="text-indigo-400">Category</span>
        </h1>
        <p class="text-lg text-slate-300 max-w-2xl mx-auto font-light">
          Find the perfect vehicle type for your Bali adventure.
        </p>
      </div>
    </section>

    <!-- Categories Grid -->
    <div class="relative z-20 bg-[#F8FAFC] rounded-t-[3rem] -mt-24 pt-24 pb-24">
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Loading -->
        <div v-if="loadingCategories" class="flex justify-center py-20">
          <svg class="animate-spin w-10 h-10 text-indigo-500" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
        </div>

        <!-- Grid -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="openCategory(cat)"
            class="group relative bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(79,70,229,0.3)] transition-all duration-500 hover:-translate-y-2 text-left flex flex-col"
          >
            <!-- Image Header -->
            <div class="h-48 w-full overflow-hidden relative shrink-0 bg-slate-50 border-b border-slate-100/50">
               <img v-if="cat.image_url" :src="cat.image_url" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div v-else class="w-full h-full flex items-center justify-center bg-indigo-50/50">
                 <svg class="w-16 h-16 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 10V5a2 2 0 012-2z"/>
                 </svg>
               </div>
            </div>

            <!-- Info -->
            <div class="p-8 flex flex-col flex-grow relative">
              <!-- Glow blob -->
              <div class="absolute top-0 right-0 w-32 h-32 rounded-full bg-indigo-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <h3 class="text-2xl font-black text-slate-900 font-display mb-2 group-hover:text-indigo-600 transition-colors">{{ cat.name }}</h3>
              <p class="text-slate-500 font-light text-sm leading-relaxed mb-8">{{ cat.description || 'Explore our ' + cat.name + ' collection.' }}</p>

              <!-- Car count badge -->
              <div class="flex items-center justify-between mt-auto">
                <span class="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  {{ carCountByCategory(cat.name) }} vehicle{{ carCountByCategory(cat.name) !== 1 ? 's' : '' }}
                </span>
                <span class="text-indigo-600 font-bold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </span>
              </div>
            </div>
          </button>

          <!-- Empty state -->
          <div v-if="categories.length === 0" class="col-span-full text-center py-20">
            <div class="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 10V5a2 2 0 012-2z"/></svg>
            </div>
            <h3 class="text-xl font-bold text-slate-700">No Categories Yet</h3>
            <p class="text-slate-400 mt-1 text-sm">Categories can be added by an admin from the dashboard.</p>
          </div>
        </div>
      </section>
    </div>

    <!-- ── Category Cars Slide-Over Panel ── -->
    <transition name="fade">
      <div v-if="selectedCategory" class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
        <div class="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" @click="selectedCategory = null"></div>

        <div class="relative z-10 bg-white w-full sm:rounded-[2rem] shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[90vh] overflow-hidden">
          <!-- Panel Header -->
          <div class="relative bg-slate-900 px-8 py-8 shrink-0">
            <div class="absolute inset-0 bg-gradient-to-tr from-indigo-600/30 to-cyan-500/20"></div>
            <div class="relative z-10 flex items-center justify-between">
              <div>
                <p class="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-1">Category</p>
                <h2 class="text-3xl font-black text-white font-display">{{ selectedCategory.name }}</h2>
                <p class="text-slate-400 text-sm mt-1 font-light">{{ carsInCategory.length }} vehicle{{ carsInCategory.length !== 1 ? 's' : '' }} available</p>
              </div>
              <button @click="selectedCategory = null" class="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          <!-- Cars List -->
          <div class="overflow-y-auto flex-grow p-6 sm:p-8 bg-[#F8FAFC]">
            <!-- Loading -->
            <div v-if="loadingCars" class="flex justify-center py-16">
              <svg class="animate-spin w-8 h-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            </div>

            <!-- Empty -->
            <div v-else-if="carsInCategory.length === 0" class="text-center py-16">
              <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <svg class="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"/></svg>
              </div>
              <h4 class="font-bold text-slate-700">No cars in this category yet.</h4>
            </div>

            <!-- Cars Grid -->
            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <div
                v-for="car in carsInCategory"
                :key="car.id"
                class="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_16px_48px_-12px_rgba(79,70,229,0.25)] transition-all duration-500 hover:-translate-y-1 flex flex-col"
              >
                <!-- Image -->
                <div class="relative h-48 overflow-hidden bg-slate-50 p-2">
                  <div class="w-full h-full overflow-hidden rounded-[1.5rem]">
                    <img v-if="car.image_url" :src="car.image_url" :alt="car.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div v-else class="w-full h-full flex items-center justify-center text-slate-300 bg-slate-100">
                      <svg class="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                  </div>
                  <div class="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1.5 rounded-xl shadow border border-white/50">
                    {{ car.year }}
                  </div>
                </div>

                <!-- Content -->
                <div class="p-6 flex-grow flex flex-col">
                  <p class="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-1">{{ car.brand }}</p>
                  <h3 class="text-xl font-black text-slate-900 font-display leading-tight mb-2">{{ car.name }}</h3>
                  <p class="text-slate-400 text-xs flex-grow line-clamp-2 font-light leading-relaxed">{{ car.description || 'Premium vehicle tailored for comfort and style.' }}</p>

                  <div class="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between gap-3">
                    <div>
                      <span class="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Rental Rate</span>
                      <span class="text-lg font-black text-slate-900">Rp{{ formatPrice(car.price_per_day) }}<span class="text-slate-400 font-normal text-xs">/day</span></span>
                    </div>
                    <button
                      @click="openBookingModal(car)"
                      class="bg-slate-900 text-white hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/40 font-bold text-xs px-4 py-2.5 rounded-xl transition-all duration-300"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- ── Booking Modal ── -->
    <transition name="fade">
      <div v-if="showModal" class="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="showModal = false"></div>
        <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[95vh]">
          <!-- Header -->
          <div class="relative h-36 bg-slate-100 shrink-0">
            <img v-if="selectedCar?.image_url" :src="selectedCar.image_url" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
            <button @click="showModal = false" class="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            <div class="absolute bottom-4 left-6">
              <p class="text-white/70 text-xs uppercase tracking-wider">{{ selectedCar?.brand }}</p>
              <h2 class="text-2xl font-bold text-white font-display">{{ selectedCar?.name }}</h2>
            </div>
          </div>

          <div class="p-6 overflow-y-auto">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Pickup Date</label>
                <input type="date" v-model="bookingForm.startDate" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Return Date</label>
                <input type="date" v-model="bookingForm.endDate" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" />
              </div>
            </div>
            
            <div class="mt-4">
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Delivery/Pickup Address</label>
              <textarea v-model="bookingForm.address" rows="2" class="w-full bg-slate-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 text-sm transition-all" placeholder="Enter your full address in Bali..."></textarea>
            </div>

            <div class="mt-4">
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Payment Method</label>
              <div class="grid grid-cols-2 gap-3">
                <button 
                  type="button" 
                  @click="bookingForm.paymentMethod = 'cash_with_dp'"
                  class="flex flex-col items-center justify-center gap-1 px-4 py-3 rounded-xl border-2 transition-all font-bold text-sm"
                  :class="bookingForm.paymentMethod === 'cash_with_dp' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'"
                >
                  <span class="text-sm">Cash (DP 15%)</span>
                  <span class="text-[10px] opacity-60 font-medium">Pay DP now, rest on site</span>
                </button>
                <button 
                  type="button" 
                  @click="bookingForm.paymentMethod = 'full_transfer'"
                  class="flex flex-col items-center justify-center gap-1 px-4 py-3 rounded-xl border-2 transition-all font-bold text-sm"
                  :class="bookingForm.paymentMethod === 'full_transfer' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'"
                >
                  <span class="text-sm">Transfer (Full)</span>
                  <span class="text-[10px] opacity-60 font-medium">Pay 100% now</span>
                </button>
              </div>
            </div>

            <transition name="fade">
              <div v-if="totalDays > 0" class="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-2xl p-5 border border-indigo-100/50 mt-5">
                <div class="flex justify-between mb-2">
                  <span class="text-slate-600 font-medium text-sm">Rental Duration</span>
                  <span class="bg-white px-3 py-1 rounded-lg text-indigo-700 font-bold shadow-sm text-sm">{{ totalDays }} Days</span>
                </div>
                <div class="flex justify-between mb-4">
                  <span class="text-slate-600 font-medium text-sm">Estimated Total</span>
                  <span class="text-slate-900 font-bold text-sm">Rp{{ formatPrice(totalPrice) }}</span>
                </div>
                <div class="pt-3 border-t border-indigo-200/50 flex justify-between items-center">
                  <div>
                    <span class="block text-indigo-800 font-bold text-sm">
                      {{ bookingForm.paymentMethod === 'full_transfer' ? 'Total Payment' : 'Down Payment (15%)' }}
                    </span>
                    <span class="block text-indigo-600/70 text-xs mt-0.5">Pay online now</span>
                  </div>
                  <span class="font-black text-indigo-700 text-xl">
                    Rp{{ formatPrice(bookingForm.paymentMethod === 'full_transfer' ? totalPrice : dpAmount) }}
                  </span>
                </div>
                <div v-if="bookingForm.paymentMethod === 'cash_with_dp'" class="mt-4 pt-3 border-t border-indigo-100/30">
                  <p class="text-[10px] text-indigo-500 font-medium">Remaining balance of <strong>Rp{{ formatPrice(totalPrice - dpAmount) }}</strong> to be paid on site.</p>
                </div>
              </div>
            </transition>
          </div>

          <div class="p-5 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 rounded-b-[2rem]">
            <button @click="showModal = false" class="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-xl transition font-semibold text-sm">Cancel</button>
            <button @click="processDP" :disabled="isProcessing || totalDays <= 0" class="bg-indigo-600 hover:bg-indigo-500 text-white px-7 py-2.5 rounded-xl transition-all font-semibold text-sm shadow-lg shadow-indigo-500/30 disabled:opacity-50 flex items-center gap-2">
              <svg v-if="isProcessing" class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              {{ isProcessing ? 'Processing...' : 'Pay Now' }}
            </button>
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

// ── Categories ──────────────────────────────────────────
const categories = ref([])
const allCars = ref([])
const loadingCategories = ref(true)
const loadingCars = ref(false)
const selectedCategory = ref(null)
const carsInCategory = ref([])

onMounted(async () => {
  const [catRes, carRes] = await Promise.all([
    supabase.from('car_categories').select('*').order('name'),
    supabase.from('cars').select('*').eq('status', 'available')
  ])
  if (catRes.data) categories.value = catRes.data
  if (carRes.data) allCars.value = carRes.data
  loadingCategories.value = false
})

const carCountByCategory = (catName) =>
  allCars.value.filter(c => c.category === catName).length

const openCategory = (cat) => {
  selectedCategory.value = cat
  carsInCategory.value = allCars.value.filter(c => c.category === cat.name)
}

// ── Booking ──────────────────────────────────────────────
const showModal = ref(false)
const selectedCar = ref(null)
const isProcessing = ref(false)
const bookingForm = ref({ startDate: '', endDate: '', address: '', paymentMethod: 'cash_with_dp' })

const totalDays = computed(() => {
  if (!bookingForm.value.startDate || !bookingForm.value.endDate) return 0
  const diff = new Date(bookingForm.value.endDate) - new Date(bookingForm.value.startDate)
  if (diff <= 0) return 0
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
})
const totalPrice = computed(() => totalDays.value * (selectedCar.value?.price_per_day || 0))
const dpAmount = computed(() => totalPrice.value * 0.15)

const openBookingModal = (car) => {
  if (!store.user) { router.push('/login'); return }
  selectedCar.value = car
  bookingForm.value = { startDate: '', endDate: '', address: '', paymentMethod: 'cash_with_dp' }
  showModal.value = true
}

const processDP = async () => {
  if (totalDays.value <= 0) return
  if (!bookingForm.value.address.trim()) {
    store.showToast('Please enter your delivery/pickup address.', 'error')
    return
  }
  isProcessing.value = true
  try {
    const payload = {
      user_id: store.user.id,
      car_id: selectedCar.value.id,
      start_date: bookingForm.value.startDate,
      end_date: bookingForm.value.endDate,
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
    
    // Both methods now use Midtrans (one for DP, one for Full)
    window.snap.pay(result.token, {
      onSuccess: async function(snapResult){
        try {
          await fetch('http://localhost:3000/api/rentals/update-status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              rental_id: rentalId, 
              status: 'dp_paid', // Keep status dp_paid for internal tracking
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
    store.showToast('An error occurred: ' + error.message, 'error')
  } finally {
    isProcessing.value = false
  }
}

const formatPrice = (price) => new Intl.NumberFormat('id-ID').format(price)
</script>
