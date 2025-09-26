<template>
  <!-- CardGioielli riceve categorie e prodotti -->
  <CardGioielli :categorie="categorie" :prodotti="prodotti" />
</template>

<script>
import CardGioielli from "@/components/CardGioielli.vue";

export default {
  name: "OrecchiniView",
  components: { CardGioielli },
  data() {
    return {
      categorie: [
        { nome: "CHARMI", img: require("@/assets/orecchinocharmi.png") },
        { nome: "LOVLI", img: require("@/assets/orecchinolovli.png") },
        { nome: "PENDENTE", img: require("@/assets/orecchinopendente.png") },
        { nome: "LOBO", img: require("@/assets/orecchinolobo.png") },
      ],
      prodotti: [
        {
          nome: "Orecchino Bold",
          prezzo: "56,90€",
          img: require("@/assets/orecchino1.png"),
          alt: "orecchino-bold",
          type: "orecchino",
        },
        {
          nome: "Orecchino Lilypad",
          prezzo: "61,90€",
          img: require("@/assets/orecchino2.png"),
          alt: "orecchino-lilypad",
          type: "orecchino",
        },
        {
          nome: "Charmi Love",
          prezzo: "45,90€",
          img: require("@/assets/orecchino3.png"),
          alt: "charmi-llove",
          type: "charmi",
        },
        {
          nome: "Pendente-stella",
          prezzo: "39,90€",
          img: require("@/assets/orecchino4.png"),
          alt: "pendente-stella",
          type: "pendente",
        },
        {
          nome: "Lovli Lilypad",
          prezzo: "32,90€",
          img: require("@/assets/orecchino5.png"),
          alt: "lovli-lilypad",
          type: "lovli",
        },
        {
          nome: "Orecchino sfera",
          prezzo: "45,90€",
          img: require("@/assets/orecchino6.png"),
          alt: "orecchino-sfera",
          type: "orecchino",
        },
        {
          nome: "Pendente Brillanti",
          prezzo: "41,90€",
          img: require("@/assets/orecchino7.png"),
          alt: "pendente-brillante",
          type: "pendente",
        },
        {
          nome: "Orecchino Angelo",
          prezzo: "29,90€",
          img: require("@/assets/orecchino8.png"),
          alt: "orecchino-angelo",
          type: "orecchino",
        },
      ],
    };
  },
};
</script>
