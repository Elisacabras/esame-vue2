<template>
  <CardGioielli :categorie="categorie" :prodotti="prodotti" />
</template>

<script>
import CardGioielli from "@/components/CardGioielli.vue";

export default {
  name: "AnelliView",
  components: { CardGioielli },
  data() {
    return {
      categorie: [
        { nome: "TEEN", img: require("@/assets/anellotop1.png") },
        { nome: "ELEGANCE", img: require("@/assets/anellotop4.png") },
        { nome: "DIAMOND", img: require("@/assets/anellotop2.png") },
        { nome: "CHIC", img: require("@/assets/anellotop3.png") },
      ],
      prodotti: [
        {
          nome: "Anello lilypad",
          prezzo: "82,90€",
          img: require("@/assets/anello1.png"),
          alt: "anello-lilypad",
          type: "anello",
        },
        {
          nome: "Anello Fiocco",
          prezzo: "75,90€",
          img: require("@/assets/anello3.png"),
          alt: "anello-fiocco",
          type: "anello",
        },
        {
          nome: "Anello Ghiaccio",
          prezzo: "65,90€",
          img: require("@/assets/anello4.png"),
          alt: "anello-ghiaccio",
          type: "anello",
        },
        {
          nome: "Anello Ninfea",
          prezzo: "69,90€",
          img: require("@/assets/anello2.png"),
          alt: "anello-ninfea",
          type: "anello",
        },
        // ... altri prodotti
      ],
    };
  },
};
</script>
