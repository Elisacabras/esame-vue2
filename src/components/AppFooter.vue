<template>
  <footer class="text-black py-5 pt-3 mt-5" style="background-color: #fde9e2">
    <div class="container">
      <div class="row justify-content-around gx-4 gy-4">
        <!-- Logo -->
        <div
          class="col-12 col-md-auto d-flex flex-column align-items-center gap-2 mt-5 mb-4 text-center text-md-start"
        >
          <img
            src="@/assets/logo2.png"
            width="90"
            alt="logo2-amabile"
            class="mb-4"
          />
        </div>

        <!-- About us -->
        <div
          class="col-12 col-md-auto d-flex flex-column gap-2 mt-4 mb-4 text-center text-md-start"
        >
          <p class="fw-bold mb-1">About us</p>
          <RouterLink to="/chisiamo" class="text-black text-decoration-none">
            Chi Siamo
          </RouterLink>
        </div>

        <!-- Assistenza -->
        <div
          class="col-12 col-md-auto d-flex flex-column gap-2 mt-4 mb-4 text-center text-md-start"
        >
          <p class="fw-bold mb-1">Assistenza</p>
          <RouterLink to="/contatti" class="text-black text-decoration-none">
            Contatti
          </RouterLink>
          <a href="#" class="text-black text-decoration-none">Resi</a>
          <a href="#" class="text-black text-decoration-none">FAQ</a>
          <a href="#" class="text-black text-decoration-none">
            Guida alle taglie
          </a>
          <a href="#" class="text-black text-decoration-none">
            Spedizioni e Pagamenti
          </a>
        </div>

        <!-- Area legale -->
        <div
          class="col-12 col-md-auto d-flex flex-column gap-2 mt-4 mb-4 text-center text-md-start"
        >
          <p class="fw-bold mb-1">Area legale</p>
          <a href="#" class="text-black text-decoration-none">Cookie policy</a>
          <a href="#" class="text-black text-decoration-none">Privacy policy</a>
          <a href="#" class="text-black text-decoration-none">
            Termini e condizioni
          </a>
          <a href="#" class="text-black text-decoration-none">
            Gestione cookie
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>

<style scoped>
/* Aggiungi qui eventuali stili personalizzati */
</style>
