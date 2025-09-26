<template>
  <section class="container-fluid px-4 py-4 rounded-3">
    <div class="row g-4 align-items-stretch">
      <div class="col-12 col-md-8">
        <form
          class="p-4"
          style="border-radius: 15px"
          @submit.prevent="submitForm"
        >
          <h2 class="text-grey mb-4">
            Se hai bisogno di aiuto, puoi utilizzare direttamente questo form:
          </h2>
          <div class="row mb-3 g-3">
            <div class="col-12 col-md-6">
              <input
                type="email"
                class="form-control rounded-3 p-3"
                style="background-color: #fde9e2; color: black"
                placeholder="Email"
                v-model="contact.email"
                required
              />
            </div>
            <div class="col-12 col-md-6">
              <input
                type="text"
                class="form-control rounded-3 p-3"
                style="background-color: #fde9e2; color: white"
                placeholder="Numero di telefono"
                v-model="contact.phone"
                required
              />
            </div>
          </div>

          <div class="mb-3">
            <input
              type="text"
              class="form-control rounded-3 p-3"
              style="background-color: #fde9e2; color: black"
              placeholder="Nome"
              v-model="contact.name"
              required
            />
          </div>

          <div class="mb-3">
            <textarea
              class="form-control rounded-3 p-3"
              style="background-color: #fde9e2; color: black"
              placeholder="Il tuo messaggio"
              v-model="contact.message"
              required
            ></textarea>
          </div>

          <div>
            <button
              type="submit"
              class="btn fw-bold px-4 py-3 rounded-3 border"
              style="
                background-color: #dda5a7;
                color: white;
                border-color: #dda5a7;
              "
            >
              Invia
            </button>
          </div>
        </form>
      </div>

      <div class="col-12 col-md-4">
        <aside class="position-relative rounded-3 overflow-hidden h-100">
          <img
            src="@/assets/collanahome.jpg"
            alt="newsletter"
            class="w-100 h-100 rounded-3 d-block"
            style="object-fit: cover; filter: brightness(60%)"
          />
          <div
            class="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-4"
            style="
              background-color: rgba(221, 165, 167, 0.6);
              border-radius: 15px;
            "
          >
            <div class="text-white" style="max-width: 90%">
              <h2 class="fs-5 mb-2">ISCRIVITI ALLA NOSTRA NEWSLETTER</h2>
              <p class="mb-4">
                Riceverai un codice sconto del valore di 5€ da utilizzare su una
                spesa minima di 70€.
              </p>
              <form
                class="d-flex flex-column gap-2 align-items-center"
                @submit.prevent="subscribeNewsletter"
              >
                <input
                  type="email"
                  class="form-control rounded-2"
                  placeholder="Inserisci la tua email"
                  style="max-width: 300px"
                  v-model="newsletterEmail"
                  required
                />
                <button
                  type="submit"
                  class="btn fw-bold px-4 py-3 rounded-3 border"
                  style="
                    background-color: #dda5a7;
                    color: white;
                    border-color: #dda5a7;
                  "
                >
                  Iscriviti
                </button>
              </form>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <!-- SEZIONE ORARI -->
  <section class="container-fluid my-4 px-4">
    <h2 class="mb-4">Orari di apertura del nostro negozio</h2>
    <div class="row">
      <div class="col-12">
        <div class="table-responsive">
          <table
            class="table table-hover table-bordered text-center align-middle table-pink"
          >
            <thead>
              <tr>
                <th class="py-3 px-4">Giorno</th>
                <th class="py-3 px-4">Orario di apertura</th>
                <th class="py-3 px-4">Orario di chiusura</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(orario, index) in openingHours" :key="index">
                <td class="py-3 px-4">{{ orario.day }}</td>
                <td class="py-3 px-4">{{ orario.open }}</td>
                <td class="py-3 px-4">{{ orario.close }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- FORM RECENSIONI -->
    <div class="row mt-5">
      <div class="col-12">
        <form
          class="p-4"
          style="border-radius: 15px"
          @submit.prevent="submitReview"
        >
          <h2 class="text-grey mb-4">Lascia una recensione</h2>
          <div class="mb-3">
            <input
              type="text"
              class="form-control rounded-3 p-3"
              style="background-color: #fde9e2; color: black"
              placeholder="Nome"
              v-model="newReview.name"
              required
            />
          </div>
          <div class="mb-3">
            <textarea
              class="form-control rounded-3 p-3"
              style="background-color: #fde9e2; color: black"
              placeholder="La tua recensione"
              v-model="newReview.message"
              required
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              class="btn fw-bold px-4 py-3 rounded-3 border"
              style="
                background-color: #dda5a7;
                color: white;
                border-color: #dda5a7;
              "
            >
              Invia recensione
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- LISTA RECENSIONI -->
    <div class="row mt-4">
      <div class="col-12">
        <h3 class="mb-3">Recensioni degli utenti</h3>
        <div v-if="reviews.length === 0" class="text-muted">
          Nessuna recensione per ora. Sii il primo a lasciare un commento!
        </div>
        <ul class="list-unstyled">
          <li
            v-for="(review, index) in reviews"
            :key="index"
            class="mb-3 p-3 rounded-3"
            style="background-color: #fde9e2; color: black"
          >
            <strong>{{ review.name }}</strong>
            <p class="mb-0">{{ review.message }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";

// Form contatto
const contact = reactive({
  email: "",
  phone: "",
  name: "",
  message: "",
});

const submitForm = () => {
  console.log("Form inviato:", contact);
};

// Newsletter
const newsletterEmail = ref("");
const subscribeNewsletter = () => {
  console.log("Newsletter:", newsletterEmail.value);
};

// Orari di apertura
const openingHours = [
  { day: "Lunedì", open: "15:00", close: "20:00" },
  { day: "Martedì", open: "10:00", close: "20:00" },
  { day: "Mercoledì", open: "10:00", close: "20:00" },
  { day: "Giovedì", open: "10:00", close: "20:00" },
  { day: "Venerdì", open: "10:00", close: "20:00" },
  { day: "Sabato", open: "10:00", close: "22:00" },
  { day: "Domenica", open: "9:00", close: "21:00" },
];

// RECENSIONI
const reviews = reactive([]);
const newReview = reactive({
  name: "",
  message: "",
});

const submitReview = () => {
  reviews.push({ name: newReview.name, message: newReview.message });
  newReview.name = "";
  newReview.message = "";
};
</script>

<style scoped>
.table-pink th,
.table-pink td {
  background-color: #dda5a7;
  color: white;
  border-radius: 8px;
}
</style>
