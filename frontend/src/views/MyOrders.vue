<template>
  <div class="pb-24">
    <!-- Hero Banner -->
    <section class="relative pt-32 pb-32 overflow-hidden bg-slate-900">
      <div class="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-600 blur-[128px] opacity-50 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-cyan-500 blur-[128px] opacity-50 pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p class="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">My Account</p>
            <h1 class="text-4xl md:text-5xl font-black text-white font-display tracking-tight">
              My <span class="text-indigo-400">Orders</span>
            </h1>
            <p class="text-slate-300 mt-3 font-light max-w-md">Track all your rental bookings in real-time.</p>
          </div>

          <!-- Live Badge -->
          <div class="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-2xl">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span class="text-white font-bold text-sm">Live Tracking</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Content -->
    <div class="relative z-20 bg-[#F8FAFC] rounded-t-[3rem] -mt-24 pt-16 pb-24">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Stats Row -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div v-for="s in stats" :key="s.label" class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center">
            <p class="text-2xl font-black" :class="s.color">{{ s.value }}</p>
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">{{ s.label }}</p>
          </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="flex flex-col items-center justify-center py-24">
          <svg class="animate-spin w-10 h-10 text-indigo-500 mb-4" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <p class="text-slate-500 font-medium">Loading your orders...</p>
        </div>

        <!-- Empty -->
        <div v-else-if="rentals.length === 0" class="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-16 text-center">
          <div class="text-6xl mb-4">🚗</div>
          <h3 class="text-xl font-bold text-slate-800">No Orders Yet</h3>
          <p class="text-slate-500 mt-2 text-sm">You haven't made any bookings. Start exploring our fleet!</p>
          <button @click="router.push('/katalog')" class="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-indigo-500/30">
            Browse Cars
          </button>
        </div>

        <!-- Orders List -->
        <div v-else class="space-y-6">
          <transition-group name="fade" tag="div" class="space-y-6">
            <div
              v-for="rental in rentals"
              :key="rental.id"
              class="bg-white rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow"
            >
              <!-- Card Header -->
              <div class="flex items-center gap-5 p-6 border-b border-slate-100 bg-slate-50/50">
                <!-- Car Image -->
                <div class="w-20 h-16 rounded-2xl bg-slate-100 overflow-hidden shrink-0">
                  <img v-if="rental.car?.image_url" :src="rental.car.image_url" :alt="rental.car?.name" class="w-full h-full object-cover" />
                  <div v-else class="w-full h-full flex items-center justify-center text-slate-300">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"/></svg>
                  </div>
                </div>

                <!-- Info -->
                <div class="flex-grow min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <p class="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{{ rental.car?.brand }}</p>
                    <span class="text-[9px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md uppercase tracking-tight">{{ rental.car?.plate_number || 'N/A' }}</span>
                  </div>
                  <h3 class="font-black text-slate-900 text-lg leading-tight">{{ rental.car?.name }}</h3>
                  <div class="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                    <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    {{ formatDate(rental.start_date) }} → {{ formatDate(rental.end_date) }}
                  </div>
                </div>

                <!-- Status Badge -->
                <div class="shrink-0 text-right">
                  <span :class="statusClass(rental.status)" class="px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 border">
                    <span class="w-1.5 h-1.5 rounded-full" :class="dotClass(rental.status)"></span>
                    {{ statusLabel(rental.status) }}
                  </span>
                  <p class="text-xs text-slate-400 mt-1.5">Order #{{ rental.id.slice(0,8).toUpperCase() }}</p>
                </div>
              </div>

              <!-- Progress Timeline -->
              <div class="p-6">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-5">Order Progress</p>

                <div class="relative">
                  <!-- Background connector -->
                  <div class="absolute top-4 left-4 right-4 h-0.5 bg-slate-100 z-0"></div>
                  <!-- Active connector fill -->
                  <div class="absolute top-4 left-4 h-0.5 bg-indigo-500 z-0 transition-all duration-700"
                    :style="{ width: progressWidth(rental.status) }"></div>

                  <!-- Steps -->
                  <div class="relative z-10 flex justify-between">
                    <div v-for="(step, idx) in getSteps(rental)" :key="idx" class="flex flex-col items-center gap-2 flex-1">
                      <!-- Circle -->
                      <div class="w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500"
                        :class="step.done
                          ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-500/30'
                          : step.active
                            ? 'bg-white border-indigo-500'
                            : 'bg-white border-slate-200'">
                        <template v-if="step.done">
                          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                        </template>
                        <template v-else-if="step.active">
                          <svg class="animate-spin w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                        </template>
                        <template v-else>
                          <span class="w-2 h-2 rounded-full bg-slate-200"></span>
                        </template>
                      </div>

                      <!-- Label -->
                      <div class="text-center px-1">
                        <p class="text-xs font-bold leading-tight"
                          :class="step.done || step.active ? 'text-slate-800' : 'text-slate-400'">
                          {{ step.label }}
                        </p>
                        <p v-if="step.active" class="text-[9px] text-indigo-500 font-bold animate-pulse mt-0.5">Now</p>
                    </div>
                  </div>
                </div>
              </div>

                <!-- Complete Payment Button (New) -->
                <div v-if="rental.status === 'pending_dp'" class="mt-6">
                  <button @click="retryPayment(rental)" :disabled="isProcessing" class="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2">
                    <svg v-if="isProcessing" class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                    💳 Complete Payment
                  </button>
                </div>

                <!-- Rejection Notice -->
                <div v-if="rental.status === 'refunded' || rental.status === 'rejected'"
                  class="mt-6 bg-rose-50 border border-rose-100 rounded-2xl p-4 flex items-start gap-3">
                  <span class="text-2xl shrink-0">😔</span>
                  <div>
                    <p class="font-bold text-rose-700 text-sm">Your booking was rejected</p>
                    <p class="text-rose-600 text-xs mt-1">Down Payment of <strong>Rp{{ formatPrice(rental.rental_payments?.[0]?.dp_amount) }}</strong> will be refunded within 3–5 business days. Check your email for details.</p>
                  </div>
                </div>

                <!-- Active Reminder -->
                <div v-if="rental.status === 'active' && (rental.total_price - rental.dp_amount) > 0"
                  class="mt-6 bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-start gap-3">
                  <span class="text-2xl shrink-0">💰</span>
                  <div>
                    <p class="font-bold text-amber-700 text-sm">Prepare your remaining balance</p>
                    <p class="text-amber-600 text-xs mt-1">Please prepare <strong>Rp{{ formatPrice((rental.rental_payments?.[0]?.total_price || 0) - (rental.rental_payments?.[0]?.dp_amount || 0)) }}</strong> for payment upon car pickup/delivery.</p>
                  </div>
                </div>

                <!-- Completed Message -->
                <div v-if="rental.status === 'completed'"
                  class="mt-6 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-3">
                  <span class="text-2xl shrink-0">🎉</span>
                  <div>
                    <p class="font-bold text-emerald-700 text-sm">Rental completed!</p>
                    <p class="text-emerald-600 text-xs mt-1">Thank you for choosing Gas N Go. We hope to see you again soon!</p>
                  </div>
                </div>

                <!-- Financials Summary -->
                <div class="mt-5 grid grid-cols-3 gap-3">
                  <div class="bg-slate-50 rounded-xl p-3 text-center">
                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total</p>
                    <p class="text-sm font-black text-slate-900 mt-0.5">Rp{{ formatPrice(rental.rental_payments?.[0]?.total_price) }}</p>
                  </div>
                  <div class="bg-indigo-50 rounded-xl p-3 text-center">
                    <p class="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">{{ rental.rental_payments?.[0]?.payment_method === 'full_transfer' ? 'Paid Full' : 'DP Paid' }}</p>
                    <p class="text-sm font-black text-indigo-700 mt-0.5">Rp{{ formatPrice(rental.rental_payments?.[0]?.dp_amount) }}</p>
                  </div>
                  <div class="bg-slate-50 rounded-xl p-3 text-center">
                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Remaining</p>
                    <p class="text-sm font-black text-slate-900 mt-0.5">Rp{{ formatPrice((rental.rental_payments?.[0]?.total_price || 0) - (rental.rental_payments?.[0]?.dp_amount || 0)) }}</p>
                  </div>
                </div>
              </div>
            </div>
          </transition-group>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAppStore } from '../store'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()

const rentals = ref([])
const loading = ref(true)
const isProcessing = ref(false)
let realtimeChannel = null

// ── Fetch Orders ──────────────────────────────────────────
const fetchOrders = async () => {
  const { data, error } = await supabase
    .from('rentals')
    .select('*, car:cars(name, brand, plate_number, image_url), rental_payments(*)')
    .eq('user_id', store.user.id)
    .order('created_at', { ascending: false })

  if (!error && data) rentals.value = data
  loading.value = false
}

// ── Realtime Subscription ─────────────────────────────────
onMounted(async () => {
  if (!store.user) { router.push('/login'); return }

  await fetchOrders()

  realtimeChannel = supabase
    .channel('orders-page-' + store.user.id)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'rentals',
        filter: `user_id=eq.${store.user.id}`
      },
      (payload) => {
        const idx = rentals.value.findIndex(r => r.id === payload.new.id)
        if (idx !== -1) {
          rentals.value[idx] = { ...rentals.value[idx], ...payload.new }
          store.showToast(`🔔 Order status: ${statusLabel(payload.new.status)}`, 'success')
        }
      }
    )
    .subscribe()
})

// ── Retry Payment ─────────────────────────────────────────
const retryPayment = async (rental) => {
  isProcessing.value = true
  try {
    const response = await fetch('http://localhost:3000/api/rentals/retry-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rental_id: rental.id })
    })
    const result = await response.json()
    if (!result.success) throw new Error(result.message)

    window.snap.pay(result.token, {
      onSuccess: async function(snapResult){
        try {
          await fetch('http://localhost:3000/api/rentals/update-status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              rental_id: rental.id, 
              status: 'dp_paid',
              midtrans_transaction_id: snapResult.transaction_id || snapResult.order_id
            })
          })
        } catch(e) { console.error('Status update error:', e) }
        store.showToast('Payment successful!', 'success')
        fetchOrders()
      },
      onPending: function(){
        store.showToast('Waiting for payment...', 'info')
      },
      onError: function(){
        store.showToast('Payment failed!', 'error')
      }
    })
  } catch (error) {
    store.showToast('Error: ' + error.message, 'error')
  } finally {
    isProcessing.value = false
  }
}

onUnmounted(() => {
  if (realtimeChannel) supabase.removeChannel(realtimeChannel)
})

// ── Stats ─────────────────────────────────────────────────
const stats = computed(() => [
  {
    label: 'Total Orders',
    value: rentals.value.length,
    color: 'text-slate-800'
  },
  {
    label: 'Active',
    value: rentals.value.filter(r => r.status === 'active').length,
    color: 'text-blue-600'
  },
  {
    label: 'Completed',
    value: rentals.value.filter(r => r.status === 'completed').length,
    color: 'text-emerald-600'
  },
  {
    label: 'Pending',
    value: rentals.value.filter(r => ['pending_dp', 'dp_paid'].includes(r.status)).length,
    color: 'text-amber-500'
  },
])

// ── Status Steps (horizontal timeline) ───────────────────
const STEPS = [
  { key: 'pending_dp', label: 'Booked' },
  { key: 'dp_paid',    label: 'DP Paid' },
  { key: 'active',     label: 'Active' },
  { key: 'completed',  label: 'Done' },
]
const FLOW = STEPS.map(s => s.key)

const getSteps = (rental) => {
  const status = rental.status
  const isFullPayment = rental.payment_method === 'full_transfer'
  const isRejected = ['rejected', 'refunded'].includes(status)
  const currentIdx = FLOW.indexOf(status)
  
  return STEPS.map((s, i) => {
    let label = s.label
    if (s.key === 'dp_paid' && isFullPayment) {
      label = 'Paid Full'
    }
    
    return {
      ...s,
      label,
      done: isRejected ? i <= 1 : (status === 'completed' ? true : i < currentIdx),
      active: !isRejected && i === currentIdx && status !== 'completed',
    }
  })
}

const progressWidth = (status) => {
  if (['rejected', 'refunded'].includes(status)) return '33%'
  const idx = FLOW.indexOf(status)
  if (status === 'completed') return 'calc(100% - 32px)'
  const pct = (idx / (FLOW.length - 1)) * 100
  return `${pct}%`
}

// ── Helpers ───────────────────────────────────────────────
const formatPrice = (p) => new Intl.NumberFormat('id-ID').format(p)
const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

const statusLabel = (s) => ({
  pending_dp: 'Awaiting Payment',
  dp_paid:    'DP Paid — Awaiting Approval',
  active:     'Active',
  completed:  'Completed',
  rejected:   'Rejected',
  refunded:   'Refunded',
}[s] || s)

const statusClass = (s) => ({
  pending_dp: 'bg-amber-50 text-amber-700 border-amber-200',
  dp_paid:    'bg-indigo-50 text-indigo-700 border-indigo-200',
  active:     'bg-blue-50 text-blue-700 border-blue-200',
  completed:  'bg-emerald-50 text-emerald-700 border-emerald-200',
  rejected:   'bg-rose-50 text-rose-700 border-rose-200',
  refunded:   'bg-rose-50 text-rose-700 border-rose-200',
}[s] || 'bg-slate-50 text-slate-700 border-slate-200')

const dotClass = (s) => ({
  pending_dp: 'bg-amber-500',
  dp_paid:    'bg-indigo-500',
  active:     'bg-blue-500',
  completed:  'bg-emerald-500',
  rejected:   'bg-rose-500',
  refunded:   'bg-rose-500',
}[s] || 'bg-slate-400')
</script>
