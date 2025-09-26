<template>
  <header>
    <nav class="navbar navbar-expand-md bg-white">
      <div class="container-fluid">
        <RouterLink class="navbar-brand ms-5" to="/">
          <img
            src="@/assets/amabilelogo.png"
            alt="Logo Amabile"
            style="width: 170px"
          />
        </RouterLink>

        <button
          class="navbar-toggler me-5"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <div
          class="collapse navbar-collapse justify-content-end me-5"
          id="navbarNav"
        >
          <ul class="navbar-nav gap-3">
            <li class="nav-item">
              <router-link class="nav-link fw-bold text-dark" to="/">
                HOME
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold text-dark" to="/chisiamo">
                CHI SIAMO
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold text-dark" to="/orecchini">
                ORECCHINI
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold text-dark" to="/collane">
                COLLANE
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold text-dark" to="/anelli">
                ANELLI
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold text-dark" to="/contatti">
                CONTATTI
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>
<script setup>
import { RouterLink } from "vue-router";
</script>

<style scoped>
/* Eventuali stili custom per la navbar */
</style>
