import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // Rutas relativas para que funcione en GitHub Pages
  base: "./",
  build: {
    rollupOptions: {
      // Proyecto multipágina: añade aquí cada HTML nuevo
      input: {
        "index": resolve(__dirname, "index.html"),
        "404": resolve(__dirname, "pages/404.html"),
        "aviso-legal": resolve(__dirname, "pages/aviso-legal.html"),
        "blog": resolve(__dirname, "pages/blog.html"),
        "blog-fullstack": resolve(__dirname, "pages/blog/fullstack.html"),
        "blog-ia": resolve(__dirname, "pages/blog/ia.html"),
        "contacto": resolve(__dirname, "pages/contacto.html"),
        "cursos": resolve(__dirname, "pages/cursos.html"),
        "cursos-blockchain": resolve(__dirname, "pages/cursos/blockchain.html"),
        "cursos-fullstack": resolve(__dirname, "pages/cursos/fullstack.html"),
        "login": resolve(__dirname, "pages/login.html"),
        "quienes-somos": resolve(__dirname, "pages/quienes-somos.html"),
        "registro": resolve(__dirname, "pages/registro.html"),
      },
    },
  },
});
