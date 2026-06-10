<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
    <!-- Header -->
    <div class="mb-10 flex flex-col md:flex-row justify-between md:items-end gap-6">
      <div>
        <p class="text-sm font-semibold text-indigo-600 tracking-wider uppercase mb-1">Admin Portal</p>
        <h1 class="text-4xl font-extrabold text-slate-900 font-display">Dashboard Overview</h1>
        <p class="text-slate-500 mt-2 text-lg">Manage your fleet and monitor transactions.</p>
      </div>
      
      <!-- Stats Summary -->
      <div class="flex gap-4">
        <div class="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div>
            <p class="text-sm font-medium text-slate-500">Total Revenue</p>
            <p class="text-xl font-bold text-slate-900">Rp{{ formatPrice(totalRevenue) }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabs Navigation -->
    <div class="flex gap-4 mb-6 border-b border-slate-200 overflow-x-auto">
      <button 
        @click="activeTab = 'transactions'" 
        class="px-4 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap"
        :class="activeTab === 'transactions' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'">
        🧾 Rentals
      </button>
      <button 
        @click="activeTab = 'cars'" 
        class="px-4 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap"
        :class="activeTab === 'cars' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'">
        🚗 Manage Fleet
      </button>
      <button 
        @click="activeTab = 'categories'" 
        class="px-4 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap"
        :class="activeTab === 'categories' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'">
        🏷️ Categories
      </button>
    </div>

    <!-- TRANSACTIONS TAB -->
    <div v-if="activeTab === 'transactions'" class="space-y-4">
      <!-- Status Filter Pills -->
      <div class="flex gap-2 flex-wrap">
        <button v-for="f in statusFilters" :key="f.value"
          @click="statusFilter = f.value"
          class="px-4 py-1.5 rounded-full text-xs font-bold border transition-all"
          :class="statusFilter === f.value ? f.activeClass : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'">
          {{ f.label }} <span class="ml-1 opacity-70">({{ rentalCountByStatus(f.value) }})</span>
        </button>
      </div>

      <div class="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
        <div class="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 class="text-xl font-bold text-slate-800 font-display">Rental Transactions</h2>
          <button @click="fetchRentals" class="text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            Refresh
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-white border-b border-slate-100">
                <th class="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Customer</th>
                <th class="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Vehicle</th>
                <th class="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Status & Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-for="rental in filteredRentals" :key="rental.id" class="hover:bg-slate-50/80 transition-colors">
                <td class="py-4 px-6">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-indigo-700 font-bold text-sm shrink-0">
                      {{ rental.user?.full_name?.charAt(0) || 'U' }}
                    </div>
                    <div>
                      <div class="font-bold text-slate-900 text-sm">{{ rental.user?.full_name || 'User' }}</div>
                      <div class="text-xs text-slate-500 mt-0.5">{{ rental.user?.phone_number || '-' }}</div>
                    </div>
                  </div>
                </td>

                <td class="py-4 px-6">
                  <div class="font-semibold text-slate-800 text-sm">{{ rental.car?.name }}</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide">{{ rental.car?.brand }}</div>
                </td>

                <td class="py-4 px-6">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span :class="statusClass(rental.status)" class="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 border whitespace-nowrap">
                      <span class="w-1.5 h-1.5 rounded-full" :class="dotClass(rental.status)"></span>
                      {{ getStatusLabel(rental) }}
                    </span>
                    <!-- Payment Method Badge -->
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest border"
                      :class="rental.rental_payments?.[0]?.payment_method === 'cash_with_dp' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'">
                      {{ rental.rental_payments?.[0]?.payment_method === 'cash_with_dp' ? 'Cash (DP)' : 'Transfer (Full)' }}
                    </span>
                    <!-- Detail button -->
                    <button @click="openRentalDetail(rental)"
                      class="px-2.5 py-1 bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 font-bold text-xs rounded-lg transition-colors border border-slate-200 whitespace-nowrap">
                      📋 Detail
                    </button>
                    <!-- Approve button -->
                    <button v-if="rental.status === 'dp_paid'" 
                      @click="handleApproveRental(rental.id)" 
                      class="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-xs rounded-lg transition-colors border border-emerald-200 whitespace-nowrap">
                      ✓ Approve
                    </button>
                    <!-- Complete button: active → completed -->
                    <button v-if="rental.status === 'active'" @click="handleCompleteRental(rental.id)"
                      class="px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs rounded-lg transition-colors border border-blue-200 whitespace-nowrap">
                      ✓ Complete
                    </button>
                    <!-- Reject button -->
                    <button v-if="rental.status === 'dp_paid'" 
                      @click="handleRejectRental(rental.id)" 
                      class="px-2.5 py-1 bg-red-50 text-red-600 hover:bg-red-100 font-bold text-xs rounded-lg transition-colors border border-red-100 whitespace-nowrap">
                      ✕ Reject
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredRentals.length === 0">
                <td colspan="3" class="py-16 px-8 text-center">
                  <div class="text-5xl mb-4">📋</div>
                  <h3 class="text-lg font-bold text-slate-900">No Rentals Found</h3>
                  <p class="text-slate-500 mt-1 text-sm">No rentals match the selected filter.</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ── Rental Detail Modal ── -->
    <transition name="fade">
      <div v-if="showRentalDetail" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="showRentalDetail = false"></div>
        <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative z-10 overflow-hidden">
          <!-- Header -->
          <div class="bg-slate-900 px-8 py-6 relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-tr from-indigo-600/30 to-cyan-500/20"></div>
            <div class="relative z-10 flex items-center justify-between">
              <div>
                <p class="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-1">Rental Detail</p>
                <h2 class="text-2xl font-black text-white font-display">{{ selectedRental?.car?.brand }} {{ selectedRental?.car?.name }}</h2>
                <p class="text-slate-400 text-sm mt-1">Order: {{ selectedRental?.midtrans_order_id || '-' }}</p>
              </div>
              <button @click="showRentalDetail = false" class="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          <!-- Body -->
          <div class="p-8 space-y-5">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-slate-500">Payment Method</span>
              <span class="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border"
                :class="selectedRental?.rental_payments?.[0]?.payment_method === 'cash_with_dp' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'">
                {{ selectedRental?.rental_payments?.[0]?.payment_method === 'cash_with_dp' ? 'Cash (DP Paid Online)' : 'Transfer (Paid Full Online)' }}
              </span>
            </div>

            <!-- Status -->
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-slate-500">Status</span>
              <span :class="statusClass(selectedRental?.status)" class="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 border">
                <span class="w-1.5 h-1.5 rounded-full" :class="dotClass(selectedRental?.status)"></span>
                {{ getStatusLabel(selectedRental) }}
              </span>
            </div>

            <!-- Customer -->
            <div class="bg-slate-50 rounded-2xl p-5 space-y-3">
              <p class="text-xs font-bold text-slate-400 uppercase tracking-wider">Customer</p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-indigo-700 font-bold">
                  {{ selectedRental?.user?.full_name?.charAt(0) || 'U' }}
                </div>
                <div>
                  <p class="font-bold text-slate-900">{{ selectedRental?.user?.full_name }}</p>
                  <p class="text-sm text-slate-500">{{ selectedRental?.user?.phone_number || '-' }}</p>
                </div>
              </div>
            </div>

            <!-- Delivery Address & Contact -->
            <div class="bg-indigo-50 rounded-2xl p-5 space-y-3">
              <div>
                <p class="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">📍 Delivery / Pickup Address</p>
                <p class="text-slate-800 font-medium text-sm leading-relaxed">{{ selectedRental?.rental_details?.[0]?.address || selectedRental?.address || 'No address provided' }}</p>
              </div>
              <div class="flex gap-4 border-t border-indigo-100 pt-3">
                <div>
                  <p class="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-0.5">📞 Contact Phone</p>
                  <p class="text-slate-800 font-medium text-sm">{{ selectedRental?.rental_details?.[0]?.phone_number || selectedRental?.user?.phone_number || '-' }}</p>
                </div>
                <div>
                  <p class="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-0.5">⏰ Pickup Time</p>
                  <p class="text-slate-800 font-medium text-sm">{{ selectedRental?.rental_details?.[0]?.pickup_time || '-' }}</p>
                </div>
              </div>
            </div>

            <!-- Documents -->
            <div v-if="selectedRental?.rental_details?.[0]?.ktp_url || selectedRental?.rental_details?.[0]?.sim_url" class="bg-slate-50 rounded-2xl p-5">
              <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Verification Documents</p>
              <div class="grid grid-cols-2 gap-4">
                <div v-if="selectedRental?.rental_details?.[0]?.ktp_url">
                  <p class="text-[10px] font-bold text-slate-500 mb-1">KTP (ID Card)</p>
                  <a :href="selectedRental.rental_details[0].ktp_url" target="_blank" class="block rounded-lg overflow-hidden border border-slate-200 hover:border-indigo-500 transition-colors relative group">
                    <img :src="selectedRental.rental_details[0].ktp_url" class="w-full h-24 object-cover" />
                    <div class="absolute inset-0 bg-indigo-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span class="text-white text-xs font-bold bg-indigo-600 px-2 py-1 rounded">View Full</span>
                    </div>
                  </a>
                </div>
                <div v-if="selectedRental?.rental_details?.[0]?.sim_url">
                  <p class="text-[10px] font-bold text-slate-500 mb-1">SIM (Driver's License)</p>
                  <a :href="selectedRental.rental_details[0].sim_url" target="_blank" class="block rounded-lg overflow-hidden border border-slate-200 hover:border-indigo-500 transition-colors relative group">
                    <img :src="selectedRental.rental_details[0].sim_url" class="w-full h-24 object-cover" />
                    <div class="absolute inset-0 bg-indigo-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span class="text-white text-xs font-bold bg-indigo-600 px-2 py-1 rounded">View Full</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <!-- Period & Financials -->
            <div class="grid grid-cols-2 gap-3">
              <div class="bg-slate-50 rounded-2xl p-4">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">📅 Pickup</p>
                <p class="font-bold text-slate-900 text-sm">{{ formatDate(selectedRental?.start_date) }}</p>
              </div>
              <div class="bg-slate-50 rounded-2xl p-4">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">📅 Return</p>
                <p class="font-bold text-slate-900 text-sm">{{ formatDate(selectedRental?.end_date) }}</p>
              </div>
              <div class="bg-slate-50 rounded-2xl p-4">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">💰 Total Price</p>
                <p class="font-bold text-slate-900 text-sm">Rp{{ formatPrice(selectedRental?.rental_payments?.[0]?.total_price) }}</p>
              </div>
              <div class="bg-indigo-50 rounded-2xl p-4">
                <p class="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">✅ {{ selectedRental?.rental_payments?.[0]?.payment_method === 'full_transfer' ? 'Paid Full' : 'DP Paid' }}</p>
                <p class="font-bold text-indigo-700 text-sm">Rp{{ formatPrice(selectedRental?.rental_payments?.[0]?.dp_amount) }}</p>
              </div>
            </div>

            <!-- Remaining -->
            <div v-if="((selectedRental?.rental_payments?.[0]?.total_price || 0) - (selectedRental?.rental_payments?.[0]?.dp_amount || 0)) > 0" class="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex justify-between items-center">
              <span class="text-sm font-semibold text-amber-700">Remaining Balance</span>
              <span class="font-black text-amber-800">Rp{{ formatPrice((selectedRental?.rental_payments?.[0]?.total_price || 0) - (selectedRental?.rental_payments?.[0]?.dp_amount || 0)) }}</span>
            </div>
          </div>

          <!-- Footer Actions -->
          <div class="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-between items-center gap-3">
            <button @click="showRentalDetail = false" class="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">Close</button>
            <div class="flex gap-2">
              <button v-if="selectedRental?.status === 'dp_paid'" @click="handleApproveRental(selectedRental.id); showRentalDetail = false"
                class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-colors shadow-sm">
                ✓ Approve
              </button>
              <button v-if="selectedRental?.status === 'active'" @click="handleCompleteRental(selectedRental.id); showRentalDetail = false"
                class="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-colors shadow-sm">
                ✓ Complete
              </button>
              <button v-if="selectedRental?.status === 'dp_paid'" @click="handleRejectRental(selectedRental.id); showRentalDetail = false"
                class="px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-sm rounded-xl transition-colors border border-red-100">
                ✕ Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- CARS TAB -->
    <div v-if="activeTab === 'cars'" class="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
      <div class="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h2 class="text-xl font-bold text-slate-800 font-display">Vehicle Roster</h2>
        <button @click="openAddCar" class="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Add New Vehicle
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
        <div v-for="car in cars" :key="car.id" class="border border-slate-100 rounded-2xl p-4 flex gap-4 items-center hover:shadow-lg transition-shadow">
          <div class="w-20 h-20 rounded-xl bg-slate-100 overflow-hidden shrink-0">
            <img v-if="car.image_url" :src="car.image_url" class="w-full h-full object-cover" />
            <svg v-else class="w-full h-full p-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"></path></svg>
          </div>
          <div>
            <p class="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">{{ car.brand }} • {{ car.year }}</p>
            <h3 class="font-bold text-slate-900 leading-tight mb-0.5">{{ car.name }}</h3>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{{ car.plate_number || 'NO PLATE' }}</p>
            <p class="text-sm text-slate-500">Rp{{ formatPrice(car.price_per_day) }}/day</p>
          </div>
          <div class="ml-auto flex gap-2">
            <button @click="openEditCar(car)" class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit Car">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
            </button>
            <button @click="handleDeleteCar(car.id)" class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Car">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
          </div>
        </div>
        <div v-if="cars.length === 0" class="col-span-full py-10 text-center text-slate-500">
          No vehicles in the roster. Add one to get started.
        </div>
      </div>
    </div>

    <!-- CATEGORIES TAB -->
    <div v-if="activeTab === 'categories'" class="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
      <div class="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h2 class="text-xl font-bold text-slate-800 font-display">Car Categories</h2>
          <p class="text-slate-500 text-sm mt-0.5">Categories are used when adding or editing vehicles.</p>
        </div>
        <button @click="openAddCategory" class="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Add Category
        </button>
      </div>

      <div class="p-8">
        <div v-if="categories.length === 0" class="text-center py-10 text-slate-400">
          No categories yet. Add one to get started.
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="cat in categories" :key="cat.id" class="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 hover:shadow-md transition-shadow">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center overflow-hidden shrink-0">
                <img v-if="cat.image_url" :src="cat.image_url" class="w-full h-full object-cover" />
                <svg v-else class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 10V5a2 2 0 012-2z"/></svg>
              </div>
              <div>
                <p class="font-bold text-slate-900 text-sm">{{ cat.name }}</p>
                <p v-if="cat.description" class="text-xs text-slate-400 mt-0.5">{{ cat.description }}</p>
              </div>
            </div>
            <div class="flex gap-1 shrink-0 ml-3">
              <button @click="openEditCategory(cat)" class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
              </button>
              <button @click="handleDeleteCategory(cat.id)" class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Category Modal -->
    <transition name="fade">
      <div v-if="showCategoryModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="showCategoryModal = false"></div>
        <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative z-10 overflow-hidden">
          <div class="px-8 py-6 border-b border-slate-100 bg-slate-50">
            <h2 class="text-xl font-bold text-slate-900">{{ editingCategoryId ? 'Edit Category' : 'Add New Category' }}</h2>
          </div>
          <div class="p-8 space-y-5">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Category Name</label>
              <input v-model="categoryForm.name" type="text" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" placeholder="e.g. Luxury Car" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Description <span class="text-slate-400 font-normal">(optional)</span></label>
              <input v-model="categoryForm.description" type="text" class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" placeholder="Short description" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Category Image <span class="text-slate-400 font-normal">(optional)</span></label>
              <div class="relative flex items-center justify-center w-full">
                <label class="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div class="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg class="w-6 h-6 mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                    <p class="text-xs text-slate-400">{{ categoryImageFile ? categoryImageFile.name : 'Upload image' }}</p>
                  </div>
                  <input type="file" class="hidden" accept="image/*" @change="(e) => categoryImageFile = e.target.files[0]" />
                </label>
              </div>
            </div>
          </div>
          <div class="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <button @click="showCategoryModal = false" class="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">Cancel</button>
            <button @click="handleSaveCategory" :disabled="isSavingCategory" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-2.5 rounded-xl transition-all font-semibold text-sm shadow-md shadow-indigo-500/30 disabled:opacity-50 flex items-center gap-2">
              <svg v-if="isSavingCategory" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              {{ isSavingCategory ? 'Saving...' : 'Save Category' }}
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Create Car Modal -->
    <transition name="fade">
      <div v-if="showCarModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="showCarModal = false"></div>
        <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-xl relative z-10 overflow-hidden flex flex-col max-h-[95vh]">
          <div class="px-8 py-6 border-b border-slate-100 bg-slate-50">
            <h2 class="text-2xl font-bold text-slate-900 font-display">{{ isEditing ? 'Edit Vehicle' : 'Add New Vehicle' }}</h2>
            <p class="text-sm text-slate-500 mt-1">Fill out the vehicle details to list it in the catalog.</p>
          </div>
          
          <div class="p-8 overflow-y-auto">
            <form @submit.prevent="handleSaveCar" class="space-y-5">
              <div class="grid grid-cols-3 gap-5">
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Brand</label>
                  <input v-model="carForm.brand" type="text" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm" placeholder="Toyota">
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Model Name</label>
                  <input v-model="carForm.name" type="text" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm" placeholder="Avanza Veloz">
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Plate Number</label>
                  <input v-model="carForm.plate_number" type="text" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm uppercase" placeholder="DK 1234 AB">
                </div>
              </div>

              <div class="grid grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Year</label>
                  <input v-model="carForm.year" type="number" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm" placeholder="2024">
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Price Per Day (Rp)</label>
                  <input v-model="carForm.price_per_day" type="number" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm" placeholder="400000">
                </div>
              </div>

              <div class="grid grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                  <select v-model="carForm.category" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm">
                    <option value="" disabled>Select a category</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
                  </select>
                  <p v-if="categories.length === 0" class="text-xs text-amber-500 mt-1">No categories yet. Add them in the Categories tab first.</p>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Transmission</label>
                  <select v-model="carForm.transmission" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm">
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Seats</label>
                  <input v-model="carForm.seats" type="number" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm" placeholder="4">
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Fuel Type</label>
                  <select v-model="carForm.fuel" required class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm">
                    <option value="Gasoline">Gasoline</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Car Image</label>
                <div class="relative flex items-center justify-center w-full">
                  <label class="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                    <div class="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg class="w-8 h-8 mb-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                      <p class="mb-2 text-sm text-slate-500"><span class="font-semibold">Click to upload</span> or drag and drop</p>
                      <p class="text-xs text-slate-400">{{ imageFile ? imageFile.name : 'PNG, JPG or WEBP (Max. 5MB)' }}</p>
                    </div>
                    <input type="file" class="hidden" accept="image/*" @change="handleFileChange" />
                  </label>
                </div>
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <textarea v-model="carForm.description" rows="3" class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm" placeholder="Brief details about the car's condition and features..."></textarea>
              </div>
            </form>
          </div>
          
          <div class="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <button @click="showCarModal = false" class="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">Cancel</button>
            <button @click="handleSaveCar" :disabled="isSubmitting" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-2.5 rounded-xl transition-all font-semibold text-sm shadow-md shadow-indigo-500/30 disabled:opacity-50 flex items-center gap-2">
              <svg v-if="isSubmitting" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              {{ isSubmitting ? 'Saving...' : 'Save Vehicle' }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../supabase'
import { useAppStore } from '../store'

const store = useAppStore()

const activeTab = ref('transactions')
const rentals = ref([])
const cars = ref([])
const categories = ref([])

// Car Modal State
const showCarModal = ref(false)
const isSubmitting = ref(false)
const isEditing = ref(false)
const editingCarId = ref(null)
const imageFile = ref(null)
const carForm = ref({
  name: '',
  brand: '',
  plate_number: '',
  year: new Date().getFullYear(),
  price_per_day: '',
  category: '',
  transmission: 'Automatic',
  seats: 4,
  fuel: 'Gasoline',
  description: ''
})

// Category Modal State
const showCategoryModal = ref(false)
const isSavingCategory = ref(false)
const editingCategoryId = ref(null)
const categoryForm = ref({ name: '', description: '' })
const categoryImageFile = ref(null)

onMounted(async () => {
  fetchRentals()
  fetchCars()
  fetchCategories()
})

const showRentalDetail = ref(false)
const selectedRental = ref(null)

const openRentalDetail = (rental) => {
  selectedRental.value = rental
  showRentalDetail.value = true
}

const fetchRentals = async () => {
  const { data, error } = await supabase
    .from('rentals')
    .select('*, user:profiles(full_name, phone_number), car:cars(name, brand, plate_number), rental_details(address, phone_number, pickup_time, ktp_url, sim_url), rental_payments(*)')
    .order('created_at', { ascending: false })
  
  if (!error && data) rentals.value = data
}

// Status filter state
const statusFilter = ref('all')
const statusFilters = [
  { value: 'all', label: 'All', activeClass: 'bg-slate-900 text-white border-slate-900' },
  { value: 'pending_dp', label: 'Pending Payment', activeClass: 'bg-amber-500 text-white border-amber-500' },
  { value: 'dp_paid', label: 'DP Paid', activeClass: 'bg-indigo-600 text-white border-indigo-600' },
  { value: 'active', label: 'Active', activeClass: 'bg-blue-600 text-white border-blue-600' },
  { value: 'completed', label: 'Completed', activeClass: 'bg-emerald-600 text-white border-emerald-600' },
  { value: 'refunded', label: 'Refunded', activeClass: 'bg-rose-600 text-white border-rose-600' },
]

const filteredRentals = computed(() => {
  if (statusFilter.value === 'all') return rentals.value
  return rentals.value.filter(r => r.status === statusFilter.value)
})

const rentalCountByStatus = (filterVal) => {
  if (filterVal === 'all') return rentals.value.length
  return rentals.value.filter(r => r.status === filterVal).length
}

const handleApproveRental = async (rentalId) => {
  if (!confirm('Approve this rental? The customer will be notified.')) return;
  try {
    const response = await fetch('http://localhost:3000/api/rentals/approve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rental_id: rentalId })
    });
    const result = await response.json();
    if (result.success) {
      store.showToast('Rental approved! Status changed to Active.', 'success');
      fetchRentals();
    } else {
      store.showToast('Failed to approve: ' + result.message, 'error');
    }
  } catch (error) {
    store.showToast('An error occurred.', 'error');
  }
}

const handleCompleteRental = async (rentalId) => {
  if (!confirm('Mark this rental as Completed?')) return;
  try {
    const response = await fetch('http://localhost:3000/api/rentals/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rental_id: rentalId })
    });
    const result = await response.json();
    if (result.success) {
      store.showToast('Rental marked as Completed!', 'success');
      fetchRentals();
    } else {
      store.showToast('Failed to complete: ' + result.message, 'error');
    }
  } catch (error) {
    store.showToast('An error occurred.', 'error');
  }
}

const handleRejectRental = async (rentalId) => {
  if (!confirm('Are you sure you want to reject this rental? The Down Payment will be refunded.')) return;
  
  try {
    const response = await fetch('http://localhost:3000/api/rentals/reject', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rental_id: rentalId })
    });
    
    const result = await response.json();
    if (result.success) {
      store.showToast('Rental rejected and DP refunded successfully.', 'success');
      fetchRentals();
    } else {
      store.showToast('Failed to reject: ' + result.message, 'error');
    }
  } catch (error) {
    store.showToast('An error occurred.', 'error');
  }
}

const fetchCars = async () => {
  const { data, error } = await supabase
    .from('cars')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (!error && data) cars.value = data
}

const fetchCategories = async () => {
  const { data, error } = await supabase
    .from('car_categories')
    .select('*')
    .order('name', { ascending: true })
  if (!error && data) {
    categories.value = data
    // Set default category for carForm if not set
    if (!carForm.value.category && data.length > 0) {
      carForm.value.category = data[0].name
    }
  }
}

const openAddCategory = () => {
  editingCategoryId.value = null
  categoryForm.value = { name: '', description: '' }
  categoryImageFile.value = null
  showCategoryModal.value = true
}

const openEditCategory = (cat) => {
  editingCategoryId.value = cat.id
  categoryForm.value = { name: cat.name, description: cat.description || '' }
  categoryImageFile.value = null
  showCategoryModal.value = true
}

const handleSaveCategory = async () => {
  if (!categoryForm.value.name.trim()) {
    store.showToast('Category name is required.', 'error')
    return
  }
  isSavingCategory.value = true
  let finalImageUrl = undefined

  if (categoryImageFile.value) {
    const fileExt = categoryImageFile.value.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`
    
    const { error: uploadError } = await supabase.storage
      .from('categories')
      .upload(fileName, categoryImageFile.value)
      
    if (uploadError) {
      store.showToast('Failed to upload image: ' + uploadError.message, 'error')
      isSavingCategory.value = false
      return
    }

    const { data: publicUrlData } = supabase.storage
      .from('categories')
      .getPublicUrl(fileName)
      
    finalImageUrl = publicUrlData.publicUrl
  }

  const payload = {
    name: categoryForm.value.name.trim(),
    description: categoryForm.value.description.trim()
  }
  if (finalImageUrl) payload.image_url = finalImageUrl

  let resultError
  if (editingCategoryId.value) {
    const { error } = await supabase.from('car_categories').update(payload).eq('id', editingCategoryId.value)
    resultError = error
  } else {
    const { error } = await supabase.from('car_categories').insert(payload)
    resultError = error
  }
  isSavingCategory.value = false
  if (resultError) {
    store.showToast('Failed to save category: ' + resultError.message, 'error')
  } else {
    store.showToast(editingCategoryId.value ? 'Category updated!' : 'Category added!', 'success')
    showCategoryModal.value = false
    fetchCategories()
  }
}

const handleDeleteCategory = async (id) => {
  if (confirm('Delete this category? Cars using it will not be affected.')) {
    const { error } = await supabase.from('car_categories').delete().eq('id', id)
    if (error) {
      store.showToast('Failed to delete: ' + error.message, 'error')
    } else {
      store.showToast('Category deleted.', 'success')
      fetchCategories()
    }
  }
}

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    imageFile.value = file
  }
}

const openAddCar = () => {
  isEditing.value = false
  editingCarId.value = null
  carForm.value = {
    name: '', brand: '', plate_number: '', year: new Date().getFullYear(),
    price_per_day: '', category: categories.value[0]?.name || '', description: '',
    transmission: 'Automatic', seats: 4, fuel: 'Gasoline'
  }
  imageFile.value = null
  showCarModal.value = true
}

const openEditCar = (car) => {
  isEditing.value = true
  editingCarId.value = car.id
  carForm.value = {
    name: car.name,
    brand: car.brand,
    plate_number: car.plate_number || '',
    year: car.year,
    price_per_day: car.price_per_day,
    category: car.category || 'Premium Car',
    transmission: car.transmission || 'Automatic',
    seats: car.seats || 4,
    fuel: car.fuel || 'Gasoline',
    description: car.description || ''
  }
  imageFile.value = null
  showCarModal.value = true
}

const handleDeleteCar = async (carId) => {
  if (confirm('Are you sure you want to delete this car? Related data may also be deleted.')) {
    const { error } = await supabase.from('cars').delete().eq('id', carId)
    if (error) {
      store.showToast('Failed to delete car: ' + error.message, 'error')
    } else {
      store.showToast('Car successfully deleted.', 'success')
      fetchCars()
    }
  }
}

const handleSaveCar = async () => {
  if (!carForm.value.name || !carForm.value.brand || !carForm.value.price_per_day) {
    store.showToast('Please fill out all required fields.', 'error')
    return
  }

  isSubmitting.value = true
  let finalImageUrl = undefined

  if (imageFile.value) {
    const fileExt = imageFile.value.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`
    
    // Upload image to Supabase Storage bucket named 'cars'
    const { error: uploadError } = await supabase.storage
      .from('cars')
      .upload(fileName, imageFile.value)
      
    if (uploadError) {
      store.showToast('Failed to upload image: ' + uploadError.message, 'error')
      isSubmitting.value = false
      return
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from('cars')
      .getPublicUrl(fileName)
      
    finalImageUrl = publicUrlData.publicUrl
  }

  const payload = {
    name: carForm.value.name,
    brand: carForm.value.brand,
    plate_number: carForm.value.plate_number?.toUpperCase(),
    year: parseInt(carForm.value.year),
    price_per_day: parseFloat(carForm.value.price_per_day),
    category: carForm.value.category,
    transmission: carForm.value.transmission,
    seats: parseInt(carForm.value.seats),
    fuel: carForm.value.fuel,
    description: carForm.value.description,
  }
  
  if (finalImageUrl) payload.image_url = finalImageUrl

  let resultError;

  if (isEditing.value) {
    const { error } = await supabase.from('cars').update(payload).eq('id', editingCarId.value)
    resultError = error
  } else {
    payload.status = 'available'
    const { error } = await supabase.from('cars').insert(payload)
    resultError = error
  }

  isSubmitting.value = false

  if (resultError) {
    store.showToast('Failed to save car: ' + resultError.message, 'error')
  } else {
    showCarModal.value = false
    store.showToast(isEditing.value ? 'Car successfully updated!' : 'Car successfully added!', 'success')
    fetchCars()
  }
}

const totalRevenue = computed(() => {
  return rentals.value
    .filter(r => ['dp_paid','active','completed'].includes(r.status))
    .reduce((acc, curr) => acc + Number(curr.dp_amount || 0), 0)
})

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const formatDate = (dateString) => {
  const options = { day: 'numeric', month: 'short', year: 'numeric' }
  return new Date(dateString).toLocaleDateString('id-ID', options)
}

const getStatusLabel = (rental) => {
  if (!rental) return '-'
  if (rental.status === 'dp_paid') {
    return rental.payment_method === 'full_transfer' ? 'Paid Full' : 'DP Paid'
  }
  const labels = {
    'pending_dp': 'Awaiting Payment',
    'dp_paid': 'DP Paid',
    'active': 'Active',
    'completed': 'Completed',
    'rejected': 'Rejected',
    'refunded': 'Refunded',
    'cancelled': 'Cancelled',
  }
  return labels[rental.status] || rental.status.replace(/_/g, ' ')
}

const statusClass = (status) => {
  switch(status) {
    case 'dp_paid':    return 'bg-indigo-50 text-indigo-700 border-indigo-200'
    case 'active':     return 'bg-blue-50 text-blue-700 border-blue-200'
    case 'completed':  return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    case 'pending_dp': return 'bg-amber-50 text-amber-700 border-amber-200'
    case 'refunded':   return 'bg-rose-50 text-rose-700 border-rose-200'
    case 'rejected':   return 'bg-rose-50 text-rose-700 border-rose-200'
    case 'cancelled':  return 'bg-slate-50 text-slate-500 border-slate-200'
    default:           return 'bg-slate-50 text-slate-700 border-slate-200'
  }
}

const dotClass = (status) => {
  switch(status) {
    case 'dp_paid':    return 'bg-indigo-500'
    case 'active':     return 'bg-blue-500'
    case 'completed':  return 'bg-emerald-500'
    case 'pending_dp': return 'bg-amber-500'
    case 'refunded':   return 'bg-rose-500'
    case 'rejected':   return 'bg-rose-500'
    case 'cancelled':  return 'bg-slate-400'
    default:           return 'bg-slate-400'
  }
}
</script>
