import { createApp, createSSRApp } from "vue";
import App from "./App.vue";

import "@fontsource/space-mono/latin-400.css";
import "@fontsource/space-mono/latin-700.css";
import "./assets/main.css";

// La versión compilada ya trae la página escrita (prerender.js); en desarrollo, no.
const raiz = document.querySelector("#app");
const crear = raiz.hasChildNodes() ? createSSRApp : createApp;
crear(App).mount(raiz);
