// stores/counter.js
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  // State
  state: () => ({
    count: 0,
    name: 'Counter Store'
  }),
  
  // Getters (computed properties)
  getters: {
    doubleCount: (state) => state.count * 2,
    
    countPlusTen() {
      return this.count + 10
    }
  },
  
  // Actions (methods)
  actions: {
    increment() {
      this.count++
    },
    
    decrement() {
      this.count--
    },
    
    incrementBy(amount) {
      this.count += amount
    },
    
    reset() {
      this.count = 0
    }
  }
})