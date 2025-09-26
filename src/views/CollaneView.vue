<template>
  <!-- Passiamo categorie e prodotti al componente CardGioielli -->
  <CardGioielli :categorie="categorie" :prodotti="prodotti" />
</template>

<script>
import CardGioielli from "@/components/CardGioielli.vue";

export default {
  name: "CollaneView",
  components: { CardGioielli },
  data() {
    return {
      categorie: [
        { nome: "PENDENTE", img: require("@/assets/collanahome.jpg") },
        { nome: "GIROCOLLO", img: require("@/assets/collanatop1.png") },
        { nome: "PERLE", img: require("@/assets/collanatop2.png") },
        { nome: "CHOCKER", img: require("@/assets/collanatop4.png") },
      ],
      prodotti: [
        {
          nome: "Collana Stelle",
          prezzo: "91,90€",
          img: require("@/assets/collana1.png"),
          alt: "collana-stelle",
          type: "collana",
        },
        {
          nome: "Coollana Ninfea",
          prezzo: "105,90€",
          img: require("@/assets/collana2.png"),
          alt: "collana-ninfea",
          type: "collana",
        },
        {
          nome: "Collana Lilypad",
          prezzo: "110,90€",
          img: require("@/assets/collana3.png"),
          alt: "collana-lilypad",
          type: "collana",
        },
        {
          nome: "Collana Chocker",
          prezzo: "85,90€",
          img: require("@/assets/collana4.png"),
          alt: "collana-chocker",
          type: "collana",
        },
      ],
    };
  },
};
</script>
