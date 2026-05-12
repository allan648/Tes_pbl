import { defineStore } from 'pinia'
import { supabase } from '../supabase'

export const useAppStore = defineStore('app', {
  state: () => ({
    user: null,
    profile: null,
    cars: [],
    toast: { show: false, message: '', type: 'success' }
  }),
  actions: {
    showToast(message, type = 'success') {
      this.toast.message = message
      this.toast.type = type
      this.toast.show = true
      setTimeout(() => {
        this.toast.show = false
      }, 4000)
    },
    async fetchUser() {
      const { data: { user } } = await supabase.auth.getUser()
      this.user = user
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        this.profile = profile
      } else {
        this.profile = null
      }
    },
    async fetchCars() {
      const { data, error } = await supabase.from('cars').select('*').eq('status', 'available')
      if (!error) this.cars = data
    },
    async register(email, password, fullName, phoneNumber) {
      try {
        const response = await fetch('http://localhost:3000/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password,
            full_name: fullName,
            phone_number: phoneNumber
          })
        });
        
        const result = await response.json();
        
        if (!result.success) {
          return { error: new Error(result.message) };
        }
        
        // Auto login after successful registration
        return await this.login(email, password);
      } catch (err) {
        return { error: err };
      }
    },
    async login(email, password) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (!error) await this.fetchUser()
      return { error }
    },
    async logout() {
      await supabase.auth.signOut()
      this.user = null
      this.profile = null
    }
  }
})
