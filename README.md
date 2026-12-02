# Conquer Academy

Maquetación responsive del sitio web de una academia de programación, Conquer Academy, a partir del proyecto realizado en el módulo de HTML. Al no existir un diseño de Figma, la identidad visual (logo, paleta, tipografía y componentes) es propia.

El proyecto es un sitio multipágina con portada, cursos, blog, equipo docente, contacto, registro, inicio de sesión, aviso legal y página 404. La implementación prioriza la semántica HTML, la accesibilidad básica y una arquitectura Sass mantenible.

## Enlaces

- Repositorio: `https://github.com/luisbusta7/conquer-academy.git`
- Sitio publicado: `https://luisbusta7.github.io/conquer-academy/`


## Tecnologías

- HTML5 semántico
- Sass con parciales y metodología BEM
- CSS Grid y Flexbox
- JavaScript mínimo para el menú móvil
- Vite como herramienta de desarrollo y compilación
- GitHub Pages para la publicación

## Características

- Desarrollo mobile first.
- Breakpoints para tablet (`768px`), tablet horizontal (`1024px`) y escritorio (`1200px`).
- HTML sin `div`: la estructura se construye con `header`, `nav`, `main`, `section`, `article`, `figure`, `ul` y `footer`.
- Contenido centrado mediante el mixin `contained()`, sin contenedores de maquetación en el HTML.
- Menú de navegación con botón hamburguesa en móvil (`aria-expanded`) y página actual marcada con `aria-current`.
- Imágenes con dimensiones declaradas, carga diferida y textos alternativos.
- Logo, favicon e iconos en SVG.
- Formularios con etiquetas asociadas, `autocomplete` y validación nativa.
- Estados `hover` y `focus-visible` en todos los elementos interactivos, y tarjetas clicables completas.
- Enlace «Saltar al contenido» y respeto a `prefers-reduced-motion`.
- Variables, mixins y propiedades personalizadas para centralizar colores, tipografía, transiciones y breakpoints.
- Rutas relativas preparadas para GitHub Pages.

## Identidad visual

- Paleta: fondo oscuro `#0A1411`, verde esmeralda `#1FD18B` como color primario y dorado `#F5B841` como acento.
- Tipografía: Manrope para los títulos e Inter para el texto, cargadas desde Google Fonts.
- Logo: escudo con una «C» y el nombre Conquer Academy.

## Estructura

```text
code/
├── img/                     # Imágenes e ilustraciones del contenido
├── pages/                   # Resto de páginas HTML
│   ├── cursos/              # Fichas de curso (FullStack y Blockchain)
│   ├── blog/                # Noticias
│   └── *.html               # Cursos, blog, quiénes somos, contacto, registro, login, aviso legal y 404
├── public/                  # Favicon, manifest y robots.txt
├── sass/
│   ├── abstracts/           # Variables y mixins
│   ├── base/                # Reset, tipografía global y animaciones
│   ├── components/          # Botones, logo, hero, tarjetas y secciones
│   ├── layout/              # Cabecera, navegación, grid, formularios y footer
│   ├── pages/               # Estilos de artículos y fichas de curso
│   ├── themes/              # Propiedades personalizadas del tema
│   └── styles.scss          # Punto de entrada de Sass
├── src/main.js              # Importa los estilos y controla el menú móvil
├── index.html               # Portada
├── package.json
└── vite.config.js           # Lista de páginas de la compilación
```

## Instalación y desarrollo

Es necesario tener instalado Node.js y npm. Los comandos se ejecutan desde la carpeta `code/`.

```bash
cd code
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local del proyecto.

Para añadir una página nueva, crea el HTML en `pages/` y regístralo en `vite.config.js`.

## Scripts

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción en dist/
npm run preview  # Previsualiza localmente la versión compilada
npm run deploy   # Compila y publica dist/ en la rama gh-pages
```

## Páginas

- Inicio: hero, presentación de la academia, últimos cursos y noticias, y llamada al registro.
- Cursos: listado de los másteres y una ficha para cada uno (FullStack y Blockchain).
- Blog: listado de noticias y una página para cada artículo.
- Quiénes somos: equipo docente.
- Contacto: formulario y mapa de ubicación.
- Registro y login: formularios de acceso a la academia.
- Aviso legal y página 404.

## Autor

Proyecto realizado por Luis Bustamante como tarea de maquetación responsive con HTML y CSS/Sass.
