// src/store/cart.js
import { reactive } from "vue";

export const cartStore = reactive({
  cartCount: 0,
  cartItems: [],
  isCartOpen: false,

  addToCart(product) {
    this.cartCount++;
    this.cartItems.push(product);
  },

  removeFromCart(index) {
    this.cartItems.splice(index, 1);
    this.cartCount--;
  },

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  },
});
