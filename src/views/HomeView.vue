<template>
  <div class="home">
    <!-- Sezioni principali della home -->
    <section class="mt-2">
      <div
        class="d-flex justify-content-center align-items-center overflow-hidden position-relative w-100"
      >
        <video
          autoplay
          muted
          loop
          class="w-100"
          style="height: auto; display: block"
        >
          <source src="@/assets/videohome.mp4" type="video/mp4" />
          Il tuo browser non supporta il video.
        </video>
      </div>
    </section>

    <section class="container-fluid py-5 px-2">
      <h2 id="new" class="text-center mb-4">NUOVA COLLEZIONE</h2>
      <div class="row g-3">
        <!-- Immagine grande sinistra -->
        <div class="col-lg-4 d-flex flex-column gap-3">
          <article class="flex-fill">
            <img
              src="@/assets/collanahome.jpg"
              alt="collana-lilypad"
              class="img-fluid rounded shadow w-100 h-100 object-fit-cover"
              style="aspect-ratio: 1/1"
            />
          </article>
        </div>

        <!-- 4 immagini centrali -->
        <div class="col-lg-4">
          <div class="row g-3">
            <div class="col-6">
              <article>
                <img
                  src="@/assets/orecchino3.png"
                  alt="charmi-lilypad"
                  class="img-fluid rounded shadow w-100 h-100 object-fit-cover"
                  style="aspect-ratio: 1/1"
                />
              </article>
            </div>
            <div class="col-6">
              <article>
                <img
                  src="@/assets/anello1.png"
                  alt="anello-lilypad"
                  class="img-fluid rounded shadow w-100 h-100 object-fit-cover"
                  style="aspect-ratio: 1/1"
                />
              </article>
            </div>
            <div class="col-6">
              <article>
                <img
                  src="@/assets/collana3.png"
                  alt="chocker-lilypad"
                  class="img-fluid rounded shadow w-100 h-100 object-fit-cover"
                  style="aspect-ratio: 1/1"
                />
              </article>
            </div>
            <div class="col-6">
              <article>
                <img
                  src="@/assets/orecchinolili.png"
                  alt="orecchino-lilypad"
                  class="img-fluid rounded shadow w-100 h-100 object-fit-cover"
                  style="aspect-ratio: 1/1"
                />
              </article>
            </div>
          </div>
        </div>

        <!-- Testo laterale -->
        <div class="col-lg-4 d-flex">
          <aside
            class="text-white rounded p-4 d-flex flex-column justify-content-center text-justify w-100 shadow"
            style="background-color: #dda5a7"
          >
            <h2 id="lilypad">LILYPAD</h2>
            <p>{{ testoLilypad }}</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- Sezione "La storia di Amabile" -->
    <section class="bg-white py-5">
      <h2 id="new1" class="text-center mb-3 text-secondary">
        LA STORIA DI AMABILE
      </h2>
      <div class="container-fluid px-4">
        <div class="row g-4 align-items-stretch">
          <div class="col-12 col-md-6">
            <div
              class="text-white p-4 h-100 d-flex flex-column justify-content-center rounded"
              style="background-color: #dda5a7"
            >
              <h2 id="lilypad2" class="mb-3">LA STORIA DI AMABILE</h2>
              <p class="text-justify">{{ testostoria }}</p>
              <router-link
                to="/chisiamo"
                class="btn btn-outline-light mt-3 align-center"
              >
                SCOPRI DI PIÙ SULLA STORIA DI AMABILE
              </router-link>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div
              class="h-100 w-100 overflow-hidden rounded d-flex align-items-center justify-content-center"
            >
              <img
                src="@/assets/heartly.jpg"
                alt="storia-amabile"
                class="img-fluid w-100 h-100 object-fit-cover rounded"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  <section class="bg-white rounded-3 p-3">
    <h2 id="new2" class="text-center mb-4">LOVLI E CHARMI</h2>

    <div class="row gx-3">
      <figure
        class="col-12 col-md-4 rounded-3 overflow-hidden shadow m-0 mb-3 mb-md-0"
      >
        <img
          src="@/assets/charmi.jpg"
          alt="charmi"
          class="img-fluid h-100 w-100 object-fit-cover rounded-3"
        />
      </figure>

      <figure
        class="col-12 col-md-4 rounded-3 overflow-hidden shadow m-0 mb-3 mb-md-0"
      >
        <img
          src="@/assets/lovli.jpg"
          alt="lovli"
          class="img-fluid h-100 w-100 object-fit-cover rounded-3"
        />
      </figure>

      <article
        class="col-12 col-md-4 rounded-3 p-4 d-flex flex-column justify-content-center overflow-auto text-white mb-3 mb-md-0"
        style="background-color: #dda5a7; font-size: 14px"
      >
        <h2 class="text-center">Charmi & Lovli</h2>
        <p class="text-justify">
          Esprimi la tua personalità con eleganza e stile grazie agli orecchini
          Charmi e Lovli. Ogni dettaglio è pensato per valorizzare la tua
          bellezza con un tocco raffinato e contemporaneo.
        </p>
        <p>
          <strong>Charmi</strong> – Delicati, luminosi e ricchi di dettagli
          incantevoli. Perfetti per chi ama un look sofisticato e senza tempo.
        </p>
        <p>
          <strong>Lovli</strong> – Romantici e moderni, un equilibrio perfetto
          tra dolcezza e carattere. Ideali per aggiungere un tocco di fascino a
          ogni outfit.
        </p>
      </article>
    </div>
  </section>
</template>

<script>
export default {
  name: "HomeView",
  data() {
    return {
      testoLilypad:
        "Ogni gioiello è ispirato ai colori della natura che si risveglia e alla delicatezza di una delle stagioni più fairy dell'anno. Lilypad è per chi sa riconoscere l'incanto nei dettagli. Per chi vuol sentirsi leggere e luminose. È arrivato il momento di fiorire.",
      testostoria:
        "Quella di Amabile e di Martina Strazzer, CEO e Founder, è una bellissima storia di determinazione, che ci insegna che non sempre la strada già tracciata è quella giusta, e che per raggiungere i propri obiettivi bisogna avere il coraggio di mettersi in gioco.",
    };
  },
};
</script>
<style scoped></style>
