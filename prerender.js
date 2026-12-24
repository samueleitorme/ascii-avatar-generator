import { createServer } from "vite";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";

const HUECO = '<div id="app"></div>';

// Al compilar, deja la página ya escrita dentro de index.html. Así la leen los
// buscadores y las vistas previas que no ejecutan JavaScript; main.js la hidrata.
export default function prerender() {
  return {
    name: "prerender",
    apply: "build",
    async transformIndexHtml(html) {
      if (!html.includes(HUECO)) throw new Error(`Falta ${HUECO} en index.html`);

      const servidor = await createServer({
        appType: "custom",
        logLevel: "error",
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      });
      try {
        const { default: App } = await servidor.ssrLoadModule("/src/App.vue");
        const pagina = await renderToString(createSSRApp(App));
        return html.replace(HUECO, () => `<div id="app">${pagina}</div>`);
      } finally {
        await servidor.close();
      }
    },
  };
}
