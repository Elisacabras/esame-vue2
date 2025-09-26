<template>
  <main>
    <div id="carouselExampleIndicators" class="carousel slide">
      <div class="carousel-indicators">
        <button
          v-for="(slide, index) in carouselSlides"
          :key="index"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          :data-bs-slide-to="index"
          :class="{ active: index === 0 }"
          :aria-current="index === 0 ? 'true' : null"
          :aria-label="`Slide ${index + 1}`"
        ></button>
      </div>
      <div class="carousel-inner">
        <div
          v-for="(slide, index) in carouselSlides"
          :key="index"
          :class="['carousel-item', { active: index === 0 }]"
        >
          <img :src="slide.src" class="d-block w-100" :alt="slide.alt" />
        </div>
      </div>
      <button
        class="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button
        class="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>

    <div class="text-center">
      <h2 id="chisiamo" class="text-secondary mt-5 mb-4 ms-md-5 fs-1">
        CHI SIAMO
      </h2>
    </div>

    <section class="container-fluid mb-5">
      <div class="row g-4 px-3 px-md-5">
        <div
          class="col-sm-12 col-md-4"
          v-for="(item, index) in gridItems"
          :key="index"
        >
          <div
            class="text-center text-white rounded-4 p-3 p-md-4 d-flex flex-column justify-content-center align-items-center h-100"
            style="background-color: #dda5a7"
          >
            <h2 class="fs-6 fs-md-5 m-0">
              <a :href="item.href" class="text-white text-decoration-none">
                {{ item.title }}
              </a>
            </h2>
          </div>
        </div>
      </div>
    </section>

    <section v-for="(section, index) in sections" :key="index">
      <div class="text-center">
        <h2 :id="section.id" class="text-secondary mt-5 mb-4 ms-md-5 fs-1">
          {{ section.title }}
        </h2>
      </div>
      <div class="container-fluid mb-5">
        <div
          class="rounded-4 p-4 p-md-5 mx-3 mx-md-5 text-white"
          style="background-color: #dda5a7"
        >
          <p class="fs-6 fs-md-5 text-justify">{{ section.text }}</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
import galleria1 from "@/assets/amabilegalleria1.webp";
import galleria2 from "@/assets/galleria2.png";
import galleria3 from "@/assets/galleria3.png";

export default {
  name: "ChiSiamoView",
  data() {
    return {
      carouselSlides: [
        { src: galleria1, alt: "galleria" },
        { src: galleria2, alt: "galleria 2" },
        { src: galleria3, alt: "galleria 3" },
      ],
      gridItems: [
        { title: "COME NASCE AMABILE", href: "#nascita" },
        { title: "I NOSTRI VALORI", href: "#chisiamo2" },
        { title: "LA NOSTRA COMMUNITY", href: "#chisiamo3" },
      ],
      sections: [
        {
          id: "nascita",
          title: "COME NASCE AMABILE",
          text: "Amabile è il brand di gioielli fondato da Martina Strazzer nel 2020 a Modena. Le creazioni Amabile sono tutte interamente realizzate in argento 925 e argento 925 placcato oro. L’argento non rodiato conferisce ai nostri gioielli un colore e una lucentezza particolarmente intensi; inoltre, sia l’argento che l’oro in cui è placcato sono materiali preziosi e anallergici, che rispettano la sensibilità della pelle e durano nel tempo. Come recita il nostro motto, “Ogni gioiello, un pezzo di te”. Messi gli uni accanto agli altri, preziosamente collezionati nel corso degli anni, i gioielli Amabile scandiscono i momenti speciali della tua vita, accompagnandoti nel tuo cammino.",
        },
        {
          id: "chisiamo2",
          title: "I NOSTRI VALORI",
          text: "Amabile è una realtà professionale giovane e, ad oggi, quasi totalmente declinata al femminile. Infatti, proprio come Martina Strazzer, nostra CEO e Founder, anche la maggior parte del team è composto da donne di età compresa tra i 20 e i 30 anni. Ciò che accomuna le “persone di Amabile” è una profonda fiducia nel brand e un grande entusiasmo nei confronti della sua missione. Sappiamo, infatti, che i nostri valori sono anche quelli della nostra community, e che indossare Amabile significa, in un certo senso, indossare ciò in cui crediamo.Il nostro team è accomunato da un mindset propositivo e aperto allo scambio e al dialogo: come Martina ama spesso raccontare, ci piace fare brainstorming e confrontare le nostre idee, perché vogliamo che i nostri gioielli rappresentino unicità e pluralità al tempo stesso.Fiducia, inclusività e rispetto: è su questi tre valori che fondiamo le nostre relazioni professionali, coltivando e sostenendo reciprocamente il nostro talento, consapevoli che ciascunə di noi è fondamentale alla crescita di tuttə.",
        },
        {
          id: "chisiamo3",
          title: "LA NOSTRA COMMUNITY",
          text: "Ad oggi, la community di Amabile conta, tra gli account aziendali e quelli della CEO e Founder Martina Strazzer, circa 2 milioni di follower su TikTok e 1 milione di follower su Instagram. Questi numeri ci riempiono di orgoglio, ma non avrebbero altrettanto valore se la nostra community non fosse quella che è, e cioè una parte fondamentale della storia e della vita del brand. È proprio grazie a lei che abbiamo la possibilità di mostrare chi e cosa c’è dietro l’ideazione dei nostri gioielli, e di raccontare cosa significano realmente per noi.Ogni volta che sveliamo i retroscena di una collezione, ripercorriamo la giornata tipo di una delle nostre collaboratrici, oppure annunciamo con entusiasmo i prossimi eventi a cui parteciperà Martina, smettiamo di essere “solo” un brand di gioielli e allestiamo una vera e propria vetrina sul nostro microcosmo. E così, entrando nelle vite di chi ci segue e condividendo la nostra, intensifichiamo quel legame di cui i gioielli sono a tutti gli effetti il simbolo per eccellenza.",
        },
      ],
    };
  },
};
</script>
