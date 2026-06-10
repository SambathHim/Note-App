import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [], // { id, name, price, quantity, image }
    isCheckingOut: false
  }),
  
  getters: {
    // Total items count
    itemCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },
    
    // Total price
    totalPrice: (state) => {
      return state.items.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
    },
    
    // Check if item exists in cart
    hasItem: (state) => {
      return (productId) => state.items.some(item => item.id === productId)
    },
    
    // Get item quantity
    getItemQuantity: (state) => {
      return (productId) => {
        const item = state.items.find(item => item.id === productId)
        return item ? item.quantity : 0
      }
    },
    
    // Check if cart is empty
    isEmpty: (state) => state.items.length === 0
  },
  
  actions: {
    // Add item to cart
    addItem(product) {
      const existingItem = this.items.find(item => item.id === product.id)
      
      if (existingItem) {
        // Item exists, increase quantity
        existingItem.quantity++
      } else {
        // New item, add to cart
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        })
      }
    },
    
    // Remove item from cart
    removeItem(productId) {
      this.items = this.items.filter(item => item.id !== productId)
    },
    
    // Update quantity
    updateQuantity(productId, quantity) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        if (quantity <= 0) {
          this.removeItem(productId)
        } else {
          item.quantity = quantity
        }
      }
    },
    
    // Increase quantity
    incrementQuantity(productId) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        item.quantity++
      }
    },
    
    // Decrease quantity
    decrementQuantity(productId) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        if (item.quantity > 1) {
          item.quantity--
        } else {
          this.removeItem(productId)
        }
      }
    },
    
    // Clear cart
    clearCart() {
      this.items = []
    },
    
    // Checkout simulation
    async checkout() {
      this.isCheckingOut = true
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      this.items = []
      this.isCheckingOut = false
      
      return { success: true }
    }
  }
})