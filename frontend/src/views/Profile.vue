<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">

    <!-- Page Header -->
    <div class="mb-10">
      <p class="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-1">Account Settings</p>
      <h1 class="text-4xl font-extrabold text-slate-900 font-display">My Profile</h1>
      <p class="text-slate-500 mt-2 text-lg">Manage your account and track your rental orders in real-time.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

      <!-- LEFT — Avatar Card -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 flex flex-col items-center text-center sticky top-28">
          <div class="relative mb-5">
            <div class="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-black text-4xl shadow-xl shadow-indigo-500/30">
              {{ store.profile?.full_name?.charAt(0)?.toUpperCase() || 'U' }}
            </div>
            <div class="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            </div>
          </div>

          <h2 class="text-xl font-black text-slate-900">{{ store.profile?.full_name || 'User' }}</h2>
          <p class="text-slate-500 text-sm mt-1">{{ store.user?.email }}</p>

          <span class="mt-3 inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">
            <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            {{ store.profile?.role || 'Customer' }}
          </span>

          <div class="w-full mt-8 pt-6 border-t border-slate-100 space-y-3 text-left text-sm">
            <div class="flex items-center gap-3 text-slate-600">
              <svg class="w-4 h-4 text-indigo-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span class="font-medium">{{ store.profile?.phone_number || 'Not set' }}</span>
            </div>
            <div class="flex items-center gap-3 text-slate-600">
              <svg class="w-4 h-4 text-indigo-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span class="font-medium">{{ rentalHistory.length }} rental{{ rentalHistory.length !== 1 ? 's' : '' }}</span>
            </div>
            <!-- Live indicator -->
            <div class="flex items-center gap-3 text-emerald-600">
              <span class="relative flex h-4 w-4 shrink-0 items-center justify-center">
                <span class="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span class="font-bold text-xs">Live tracking active</span>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT — Main Content -->
      <div class="lg:col-span-2 space-y-8">

        <!-- Edit Profile Card -->
        <div class="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
          <div class="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <div>
              <h3 class="text-lg font-bold text-slate-900">Personal Information</h3>
              <p class="text-slate-500 text-sm mt-0.5">Update your name and phone number.</p>
            </div>
            <button v-if="!isEditing" @click="startEditing" class="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
              Edit
            </button>
          </div>
          <div class="p-8">
            <form @submit.prevent="saveProfile" class="space-y-6">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input v-model="form.full_name" type="text" :disabled="!isEditing" class="w-full px-4 py-3 rounded-xl border text-slate-900 text-sm transition-all" :class="isEditing ? 'bg-white border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none' : 'bg-slate-50 border-slate-200 cursor-default'" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone (WhatsApp)</label>
                  <input v-model="form.phone_number" type="text" :disabled="!isEditing" class="w-full px-4 py-3 rounded-xl border text-slate-900 text-sm transition-all" :class="isEditing ? 'bg-white border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none' : 'bg-slate-50 border-slate-200 cursor-default'" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                <input :value="store.user?.email" type="email" disabled class="w-full px-4 py-3 rounded-xl border bg-slate-50 border-slate-200 text-slate-400 text-sm cursor-default" />
                <p class="text-xs text-slate-400 mt-1.5">Email address cannot be changed.</p>
              </div>
              <transition name="fade">
                <div v-if="isEditing" class="flex gap-3 pt-2">
                  <button type="submit" :disabled="isSaving" class="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md shadow-indigo-500/30 disabled:opacity-60">
                    <svg v-if="isSaving" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                    {{ isSaving ? 'Saving...' : 'Save Changes' }}
                  </button>
                  <button type="button" @click="cancelEditing" class="px-6 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-semibold text-sm transition-colors">Cancel</button>
                </div>
              </transition>
            </form>
          </div>
        </div>

        <!-- Change Password Card -->
        <div class="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
          <div class="px-8 py-6 border-b border-slate-100 bg-slate-50/50">
            <h3 class="text-lg font-bold text-slate-900">Change Password</h3>
            <p class="text-slate-500 text-sm mt-0.5">Make sure to use a strong, unique password.</p>
          </div>
          <div class="p-8">
            <form @submit.prevent="changePassword" class="space-y-5">
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">New Password</label>
                <input v-model="passwordForm.newPassword" type="password" placeholder="••••••••" class="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none transition-all" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Confirm New Password</label>
                <input v-model="passwordForm.confirmPassword" type="password" placeholder="••••••••" class="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none transition-all" />
              </div>
              <button type="submit" :disabled="isChangingPassword" class="flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md disabled:opacity-60">
                <svg v-if="isChangingPassword" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                {{ isChangingPassword ? 'Updating...' : 'Update Password' }}
              </button>
            </form>
          </div>
        </div>

        <!-- ── My Orders (Real-time) ── -->
        <div class="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
          <div class="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <div>
              <h3 class="text-lg font-bold text-slate-900">My Orders</h3>
              <p class="text-slate-500 text-sm mt-0.5">Real-time rental status tracking.</p>
            </div>
            <!-- Live badge -->
            <div class="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span class="text-xs font-bold text-emerald-700">Live</span>
            </div>
          </div>

          <!-- Loading -->
          <div v-if="loadingHistory" class="p-12 text-center">
            <svg class="animate-spin w-8 h-8 text-indigo-500 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
          </div>

          <!-- Empty state -->
          <div v-else-if="rentalHistory.length === 0" class="p-12 text-center">
            <div class="text-5xl mb-4">🚗</div>
            <h4 class="text-lg font-bold text-slate-800">No Orders Yet</h4>
            <p class="text-slate-500 mt-1 text-sm">You haven't booked any cars yet. Start exploring our fleet!</p>
            <button @click="router.push('/katalog')" class="mt-4 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-500 transition-colors">Browse Cars</button>
          </div>

          <!-- Order Cards -->
          <div v-else class="p-6 space-y-5">
            <div
              v-for="rental in rentalHistory"
              :key="rental.id"
              class="border border-slate-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
            >
              <!-- Order Header -->
              <div class="flex items-center gap-4 p-5 bg-slate-50/50">
                <div class="w-16 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                  <img v-if="rental.car?.image_url" :src="rental.car.image_url" class="w-full h-full object-cover" :alt="rental.car?.name" />
                  <div v-else class="w-full h-full flex items-center justify-center">
                    <svg class="w-7 h-7 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"/></svg>
                  </div>
                </div>
                <div class="flex-grow min-w-0">
                  <p class="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{{ rental.car?.brand }}</p>
                  <h4 class="font-bold text-slate-900 truncate">{{ rental.car?.name }}</h4>
                  <p class="text-xs text-slate-500 mt-0.5">{{ formatDate(rental.start_date) }} → {{ formatDate(rental.end_date) }}</p>
                </div>
                <div class="text-right shrink-0">
                  <p class="font-black text-slate-900 text-sm">Rp{{ formatPrice(rental.total_price) }}</p>
                  <p class="text-[10px] text-indigo-600 font-bold">DP: Rp{{ formatPrice(rental.dp_amount) }}</p>
                </div>
              </div>

              <!-- Status Timeline -->
              <div class="px-5 pb-5 pt-4">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Order Progress</p>
                <div class="relative">
                  <!-- Connector line -->
                  <div class="absolute top-3.5 left-3.5 h-full w-px bg-slate-200 -z-0"></div>

                  <div class="space-y-4">
                    <div v-for="step in getStatusSteps(rental.status)" :key="step.key" class="flex items-start gap-4 relative">
                      <!-- Icon -->
                      <div class="w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 transition-all duration-500"
                        :class="step.done ? step.doneColor : 'bg-slate-100'">
                        <template v-if="step.active && !step.done">
                          <!-- Spinner for active (in-progress) step -->
                          <svg class="animate-spin w-3.5 h-3.5 text-indigo-500" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                        </template>
                        <template v-else-if="step.done">
                          <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                        </template>
                        <template v-else>
                          <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                        </template>
                      </div>

                      <!-- Label -->
                      <div class="pt-0.5">
                        <p class="text-sm font-bold" :class="step.done ? 'text-slate-900' : step.active ? 'text-indigo-600' : 'text-slate-400'">
                          {{ step.label }}
                          <span v-if="step.active && !step.done" class="ml-2 text-xs font-normal text-indigo-500 animate-pulse">In progress...</span>
                        </p>
                        <p class="text-xs text-slate-400 mt-0.5">{{ step.desc }}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Rejection / Refund notice -->
                <div v-if="rental.status === 'refunded' || rental.status === 'rejected'" class="mt-4 bg-rose-50 border border-rose-100 rounded-xl p-3 flex items-center gap-3">
                  <span class="text-xl">😔</span>
                  <div>
                    <p class="text-xs font-bold text-rose-700">Booking {{ rental.status === 'refunded' ? 'Rejected & Refunded' : 'Rejected' }}</p>
                    <p class="text-xs text-rose-600 mt-0.5">DP of Rp{{ formatPrice(rental.dp_amount) }} will be refunded within 3–5 business days.</p>
                  </div>
                </div>

                <!-- Remaining balance notice -->
                <div v-if="rental.status === 'active'" class="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-center gap-3">
                  <span class="text-xl">💰</span>
                  <div>
                    <p class="text-xs font-bold text-amber-700">Remaining Balance</p>
                    <p class="text-xs text-amber-600 mt-0.5">Please prepare Rp{{ formatPrice(rental.total_price - rental.dp_amount) }} for full payment upon pickup/delivery.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAppStore } from '../store'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()

// ─── Profile Edit ───────────────────────────────────────
const isEditing = ref(false)
const isSaving = ref(false)
const form = ref({ full_name: '', phone_number: '' })

const startEditing = () => {
  form.value.full_name = store.profile?.full_name || ''
  form.value.phone_number = store.profile?.phone_number || ''
  isEditing.value = true
}
const cancelEditing = () => { isEditing.value = false }

const saveProfile = async () => {
  isSaving.value = true
  const { error } = await supabase.from('profiles').update({
    full_name: form.value.full_name,
    phone_number: form.value.phone_number
  }).eq('id', store.user.id)
  if (error) {
    store.showToast('Failed to update profile: ' + error.message, 'error')
  } else {
    await store.fetchUser()
    store.showToast('Profile updated successfully!', 'success')
    isEditing.value = false
  }
  isSaving.value = false
}

// ─── Password Change ─────────────────────────────────────
const isChangingPassword = ref(false)
const passwordForm = ref({ newPassword: '', confirmPassword: '' })

const changePassword = async () => {
  if (passwordForm.value.newPassword.length < 6) {
    store.showToast('Password must be at least 6 characters.', 'error'); return
  }
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    store.showToast('Passwords do not match.', 'error'); return
  }
  isChangingPassword.value = true
  const { error } = await supabase.auth.updateUser({ password: passwordForm.value.newPassword })
  if (error) {
    store.showToast('Failed to update password: ' + error.message, 'error')
  } else {
    store.showToast('Password updated successfully!', 'success')
    passwordForm.value = { newPassword: '', confirmPassword: '' }
  }
  isChangingPassword.value = false
}

// ─── Rental History + Realtime ───────────────────────────
const rentalHistory = ref([])
const loadingHistory = ref(true)
let realtimeChannel = null

const fetchRentals = async () => {
  const { data, error } = await supabase
    .from('rentals')
    .select('*, car:cars(name, brand, image_url)')
    .eq('user_id', store.user.id)
    .order('created_at', { ascending: false })
  if (!error) rentalHistory.value = data || []
  loadingHistory.value = false
}

onMounted(async () => {
  if (!store.user) { router.push('/login'); return }
  form.value.full_name = store.profile?.full_name || ''
  form.value.phone_number = store.profile?.phone_number || ''

  await fetchRentals()

  // ── Supabase Realtime: subscribe to rental changes for this user
  realtimeChannel = supabase
    .channel('my-rentals-' + store.user.id)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'rentals',
        filter: `user_id=eq.${store.user.id}`
      },
      (payload) => {
        // Update the specific rental in the list without refetching
        const idx = rentalHistory.value.findIndex(r => r.id === payload.new.id)
        if (idx !== -1) {
          rentalHistory.value[idx] = { ...rentalHistory.value[idx], ...payload.new }
          store.showToast(`Order status updated: ${statusLabel(payload.new.status)}`, 'success')
        }
      }
    )
    .subscribe()
})

onUnmounted(() => {
  if (realtimeChannel) supabase.removeChannel(realtimeChannel)
})

// ─── Status Timeline Steps ────────────────────────────────
const STATUS_FLOW = ['pending_dp', 'dp_paid', 'active', 'completed']

const getStatusSteps = (currentStatus) => {
  const isRejected = currentStatus === 'refunded' || currentStatus === 'rejected'

  const steps = [
    {
      key: 'pending_dp',
      label: 'Booking Created',
      desc: 'Your booking has been submitted successfully.',
      doneColor: 'bg-indigo-500',
    },
    {
      key: 'dp_paid',
      label: 'Down Payment Confirmed',
      desc: '15% DP received. Waiting for admin approval.',
      doneColor: 'bg-indigo-500',
    },
    {
      key: 'active',
      label: 'Rental Approved & Active',
      desc: 'Admin confirmed your booking. Car is on the way!',
      doneColor: 'bg-blue-500',
    },
    {
      key: 'completed',
      label: 'Rental Completed',
      desc: 'Thank you for using Gas N Go! 🎉',
      doneColor: 'bg-emerald-500',
    },
  ]

  if (isRejected) {
    // Mark only the first two as done, rest are failed
    return steps.map((s, i) => ({
      ...s,
      done: i <= 1,
      active: false,
      doneColor: i <= 1 ? 'bg-rose-400' : 'bg-slate-100',
    }))
  }

  const currentIdx = STATUS_FLOW.indexOf(currentStatus)
  return steps.map((s, i) => ({
    ...s,
    done: i < currentIdx || currentStatus === 'completed',
    active: i === currentIdx && currentStatus !== 'completed',
  }))
}

const statusLabel = (status) => {
  const labels = {
    pending_dp: 'Awaiting Payment',
    dp_paid: 'DP Paid',
    active: 'Active',
    completed: 'Completed',
    rejected: 'Rejected',
    refunded: 'Refunded',
  }
  return labels[status] || status
}

// ─── Helpers ─────────────────────────────────────────────
const formatPrice = (price) => new Intl.NumberFormat('id-ID').format(price)

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
</script>
