import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ChiSiamoView from "../views/ChiSiamoView.vue";
import OrecchiniView from "../views/OrecchiniView.vue";
import CollaneView from "../views/CollaneView.vue";
import AnelliView from "../views/AnelliView.vue";
import ContattiView from "../views/ContattiView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/chisiamo",
    name: "chisiamo",
    component: ChiSiamoView,
  },
  {
    path: "/orecchini",
    name: "orecchini",
    component: OrecchiniView,
  },
  {
    path: "/collane",
    name: "collane",
    component: CollaneView,
  },
  {
    path: "/anelli",
    name: "anelli",
    component: AnelliView,
  },
  {
    path: "/contatti",
    name: "contatti",
    component: ContattiView,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
