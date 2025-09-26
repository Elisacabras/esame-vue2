<template>
  <div>
    <!-- Pannello carrello -->
    <div
      v-if="cart.isCartOpen"
      class="position-fixed top-0 end-0 bg-white shadow p-3"
      style="width: 300px; height: 100vh; z-index: 1050; overflow-y: auto"
    >
      <h5 class="mb-3">Il tuo carrello</h5>

      <div v-if="cart.cartItems.length === 0" class="text-muted">
        Nessun articolo nel carrello
      </div>

      <ul class="list-unstyled">
        <li
          v-for="(item, index) in cart.cartItems"
          :key="index"
          class="border-bottom py-2 d-flex justify-content-between align-items-center"
        >
          <div>
            <div class="fw-semibold">{{ item.nome }}</div>
            <div class="small text-muted">{{ item.prezzo }}</div>
          </div>
          <button
            class="btn btn-sm"
            style="background-color: #dda5a7; color: white"
            @click="removeFromCart(index)"
          >
            ✕
          </button>
        </li>
      </ul>

      <button
        class="btn w-100 mt-3"
        style="background-color: #dda5a7; color: white"
        @click="toggleCart"
      >
        Chiudi
      </button>
    </div>

    <!-- Sezione categorie -->
    <section class="container-fluid px-4 my-4 rounded-3">
      <div class="row g-3">
        <div
          class="col-sm-6 col-md-3"
          v-for="(item, index) in categorie"
          :key="index"
        >
          <div
            class="position-relative overflow-hidden rounded-3 shadow-sm gioiello"
            style="cursor: pointer"
          >
            <img
              :src="item.img"
              :alt="item.nome"
              class="img-fluid rounded-3 shadow-sm"
            />
            <div
              class="overlay position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center text-white text-center"
              style="
                background: rgba(221, 165, 167, 0.8);
                opacity: 0;
                border-radius: 1rem;
                transition: opacity 0.3s ease;
              "
            >
              <p class="mb-0 fw-bold">{{ item.nome }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottone carrello spostato qui sotto le categorie -->
    <section>
      <div class="d-flex justify-content-end mb-4 gap-2 me-4">
        <button
          class="btn rounded-pill position-relative px-4 py-2"
          @click="toggleCart"
          style="background-color: #dda5a7; color: white; border: none"
        >
          🛒
          <span
            v-if="cart.cartCount > 0"
            class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          >
            {{ cart.cartCount }}
          </span>
        </button>
      </div>
    </section>

    <!-- Sezione prodotti -->
    <section class="container-fluid px-4 my-4 rounded-3">
      <div class="row g-4 mb-3">
        <div
          class="col-6 col-md-3"
          v-for="(product, index) in prodotti"
          :key="index"
          :data-type="product.type"
        >
          <div
            class="card h-100 border border-2"
            style="border-color: #dda5a7 !important; box-shadow: none"
          >
            <img :src="product.img" class="card-img-top" :alt="product.alt" />
            <div class="card-body text-center">
              <h5 class="card-title">{{ product.nome }}</h5>
              <p class="fw-semibold">{{ product.prezzo }}</p>
              <button
                class="btn w-100"
                style="background-color: #dda5a7; color: white"
                @click="addToCart(product)"
              >
                Acquista ora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { cartStore } from "@/store/cart";

export default {
  name: "CardGioielli",
  props: {
    categorie: {
      type: Array,
      required: true,
    },
    prodotti: {
      type: Array,
      required: true,
    },
  },
  computed: {
    cart() {
      return cartStore;
    },
  },
  methods: {
    addToCart(product) {
      cartStore.addToCart(product);
    },
    removeFromCart(index) {
      cartStore.removeFromCart(index);
    },
    toggleCart() {
      cartStore.toggleCart();
    },
  },
};
</script>

<style scoped>
.gioiello:hover .overlay {
  opacity: 1 !important;
}
</style>
