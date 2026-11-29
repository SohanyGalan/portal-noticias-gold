<div align="center">

<img src="public/assets/logo.svg" width="110" alt="SOHA NEWS">

# ✦ SOHA NEWS ✦
### *The Gold Standard in Global Journalism*

Portal de noticias **Gold Editorial · Art Déco Nocturne** conectado a **NewsData.io**, con proxy seguro en **Node.js/Express**, **Vercel Serverless Functions**, lectura completa en modal, traducción automática **ES / EN / FR** y narración por voz (**TTS**).

![Node](https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![Vercel](https://img.shields.io/badge/Vercel-Serverless-000000?logo=vercel)
![JS](https://img.shields.io/badge/Vanilla_JS-ES6%2B_Modules-F7DF1E?logo=javascript&logoColor=000)
![WCAG](https://img.shields.io/badge/WCAG-2.2_AAA-D4AF37)

</div>

---

## 📜 Índice
1. [Características](#-características)
2. [El toque SOHA (personalización)](#-el-toque-aurum)
3. [Arquitectura y estructura](#-arquitectura-y-estructura)
4. [Requisitos](#-requisitos)
5. [Instalación local](#-instalación-local)
6. [Pruebas de funcionamiento](#-pruebas-de-funcionamiento)
7. [Endpoints de la API](#-endpoints-de-la-api)
8. [Subir a GitHub](#-subir-a-github)
9. [Desplegar en Vercel](#-desplegar-en-vercel)
10. [Autoría](#-autoría)

---

## ✨ Características

| Área | Detalle |
|---|---|
| **Diseño** | Paleta armónica ciruela `#3A0F2E`, frambuesa `#9D174D`, rosa y oro rosa; modo claro blanco por defecto y modo oscuro ciruela profundo, persistencia en `localStorage` (`aurum_theme`), contraste WCAG 2.2 AAA, 100 % responsive desde 320 px hasta 4K. |
| **Tipografía** | `Cinzel` (emblema), `Playfair Display` (titulares), `Montserrat` (lectura), `JetBrains Mono` (datos y chips). Párrafos con `line-height` 1.7–1.8 y ancho óptimo de lectura. |
| **Menú sticky** | Logo vectorial, búsqueda con *debounce* de 400 ms y botón de limpiar, filtros de país / idioma / "Con Foto", idioma de interfaz, tema Sol/Luna, menú hamburguesa en móvil y barra de 8 categorías con iconos. |
| **Ticker** | "ÚLTIMA HORA / BREAKING NEWS / DERNIÈRE MINUTE" con indicador en tiempo real del estado de la caché. |
| **Cards** | 16 por página, borde de **oro líquido animado** (`conic-gradient` + `@property`), imagen 16:10 con fallback SVG, titular con `line-clamp`, resumen estricto de **20 palabras**, pie anclado al fondo (`margin-top: auto`) para simetría total. |
| **Paginación inteligente** | `NewsCacheManager` acumula peticiones `nextPage` (máx. 5) hasta completar 16 noticias, deduplica por `article_id`/`link` y guarda en RAM + `sessionStorage` con TTL de 15 min → **0 créditos** al volver atrás. |
| **i18n** | Toda la interfaz en Español castellano, Inglés y Francés, sin recargar. Títulos, resúmenes y cuerpo de los artículos se **traducen automáticamente** al idioma activo, con indicador del idioma original y botón *Ver original*. |
| **TTS** | Web Speech API: escuchar, pausar, reanudar, detener; ecualizador animado con punto verde pulsante; volumen con `[-]` / slider / `[+]` y badge %; voz automática `es-ES` / `en-US` / `fr-FR`; textos divididos en fragmentos naturales; se detiene al cerrar el modal, cambiar de noticia, de pestaña o de idioma. |
| **Modal dual** | **Pestaña 1:** lectura completa extraída en el servidor, Puntos Clave, metadatos (fuente, autor, fecha, categoría, palabras, tiempo de lectura), compartir por WhatsApp / X / WebShare / copiar enlace, y "Ir a la fuente oficial". **Pestaña 2:** WebView con iframe *sandbox* y detección real de `X-Frame-Options` / CSP con pantalla de cortesía. Cierre con botón, ESC o clic exterior. |
| **Backend** | Express local + Serverless Functions de Vercel que **comparten el mismo código** (`/api`). Errores 401/403/422/429/500/504 con mensajes amigables en el idioma activo. |
| **Modo Demo** | Sin API Key (o con la cuota agotada) se activa un catálogo curado de 24 piezas completas en español repartidas en las 8 categorías. |

## 🌟 Funciones premium (exclusivas de SOHA NEWS)

| Función | Descripción |
|---|---|
| 📺 **Noticia de portada** | La noticia principal en un hero a pantalla ancha, estilo cadena internacional, con botones Leer, Escuchar y ♡. |
| 🗂 **3 vistas del catálogo** | Cuadrícula (16 tarjetas simétricas), Lista y Revista (tarjetas destacadas a doble tamaño). Se recuerda la elección. |
| ♡ **Favoritos** | Guarda noticias con un clic y consúltalas en el panel *Mis guardados* (persisten en el navegador). |
| 🔥 **Tendencias** | Palabras clave calculadas en vivo a partir de los titulares; un clic las busca. |
| 🎙 **Boletín por voz** | *Escuchar portada* lee los titulares como un noticiero, con sintonía de apertura y la tarjeta en curso resaltada. |
| ⌨️ **Paleta de comandos** | `Ctrl + K`: cambia de sección, idioma, tema o vista, abre favoritos o busca, todo desde el teclado. |
| 📱 **Crear historia** | Genera una imagen vertical 1080×1920 de la noticia (foto, titular y marca) lista para Instagram/WhatsApp. |
| ✨ **Detalles** | Inclinación 3D de las tarjetas, sello *NUEVO* en las 3 noticias más recientes. |

## 💎 El toque SOHA

Detalles exóticos que van más allá del enunciado:

- 🌟 **Polvo de oro flotante**: partículas doradas en `<canvas>` que respetan `prefers-reduced-motion`.
- 🏛️ **Franja de edición Art Déco** con el año en **números romanos** y relojes en vivo de Madrid, Nueva York, Santo Domingo y Tokio.
- 🪙 **Cards numeradas "Nº 01"** en Cinzel, sello de categoría y **lámina holográfica** que cruza la imagen al pasar el ratón, más un foco dorado que sigue al cursor.
- 📐 **Esquinas Art Déco** en el modal, **letra capital** dorada y **barra de progreso de lectura**.
- 🛡️ **WebView inteligente**: el servidor inspecciona las cabeceras reales de la fuente para saber *antes* de cargar el iframe si está bloqueado.
- 🌍 **Endpoint extra `/api/translate`** para que lectura y narración suenen siempre en el idioma elegido.
- ⌨️ Atajo de teclado **`/`** para buscar y un saludo dorado en la consola del navegador.
- 🔐 Protección **anti‑SSRF** en el extractor (bloquea `localhost` y redes privadas).

## 🏗️ Arquitectura y estructura

```
Navegador (Vanilla JS ES Modules)
   │  fetch /api/news · /api/article-full · /api/translate
   ▼
Express local (server.js)  ──o──  Vercel Serverless (/api/*.js)   ← mismo código
   │  NEWSDATA_API_KEY sólo en el servidor
   ▼
NewsData.io /api/1/latest   ·   web de origen (extractor)   ·   servicio de traducción
```

```
portal-noticias-gold/
├── .env                        # Variables locales (NEWSDATA_API_KEY, PORT) — NO se sube
├── .env.example                # Plantilla pública sin secretos
├── .gitignore                  # Protección de .env y node_modules
├── INICIAR_PORTAL_NOTICIAS.bat # Arranque 1-clic en Windows
├── package.json                # Dependencias (express, dotenv)
├── README.md                   # Esta documentación
├── server.js                   # Servidor Express + proxy local
├── vercel.json                 # Despliegue, rewrites y cabeceras en Vercel
├── api/
│   ├── _utils.js               # Utilidades compartidas (no es endpoint)
│   ├── health.js               # GET /api/health
│   ├── news.js                 # Proxy NewsData.io con caché TTL 15 min
│   ├── article-full.js         # Extractor de artículo completo + detección de iframe
│   ├── translate.js            # Traducción ES / EN / FR
│   └── image.js                # Proxy de imágenes para "Crear historia"
└── public/
    ├── index.html              # Frontend semántico, modal dual, i18n, autoría y footer
    ├── assets/                 # favicon.svg · logo.svg · fallback-news.svg
    ├── css/styles.css          # Design System Gold Editorial
    └── js/
        ├── app.js              # Controlador, i18n, traducción, modal y motor TTS
        ├── cacheManager.js     # NewsCacheManager: paginador de 16 + caché TTL
        └── mockData.js         # Catálogo curado para modo demo
```

## 🧰 Requisitos

- **Node.js 18 o superior** (recomendado LTS). Comprueba en CMD: `node -v`, `npm -v`, `git --version`.
- **Visual Studio Code** (u otro editor).
- Cuenta en **[NewsData.io](https://newsdata.io/)** → tu API Key en el **[panel](https://newsdata.io/dashboard)**.
- Cuentas en **[GitHub](https://github.com/)** y **[Vercel](https://vercel.com/)**.

## 🚀 Instalación local

```bash
# 1. Entra en la carpeta
cd portal-noticias-gold

# 2. Instala dependencias
npm install

# 3. Crea tu .env (si no existe) y pega tu clave
copy .env.example .env      # Windows   (cp .env.example .env en macOS/Linux)
```

Edita `.env`:

```env
NEWSDATA_API_KEY=tu_clave_real
PORT=3000
```

```bash
# 4. Arranca
node server.js              # o doble clic en INICIAR_PORTAL_NOTICIAS.bat
```

> Si cambias la clave en `.env`, **reinicia** el servidor (Ctrl + C y `node server.js`).

## ✅ Pruebas de funcionamiento

| Prueba | URL / acción | Esperado |
|---|---|---|
| Salud del backend | `http://localhost:3000/api/health` | `status: "ok"` y `apiKeyConfigured: true` |
| Proxy de noticias | `http://localhost:3000/api/news?category=top` | JSON con `results`, sin rastro de la API Key |
| Portal | `http://localhost:3000` | 16 cards simétricas con borde dorado animado |
| Paginación / caché | Ir a página 2 y volver a la 1 | El indicador cambia a **CACHÉ · 0 créditos** |
| Idiomas | Selector *Interfaz* ES / EN / FR | Cambian textos, titulares, resúmenes y voz |
| Modal | Botón **Leer más** | Lectura completa, Puntos clave, TTS; cierre con botón, ESC o clic fuera |
| WebView | Pestaña **Vista web** | Web embebida o pantalla de cortesía si la fuente lo bloquea |

## 🔌 Endpoints de la API

| Método | Ruta | Parámetros |
|---|---|---|
| GET | `/api/health` | — |
| GET | `/api/news` | `category` (`top,business,technology,science,health,sports,entertainment,world`), `q`, `country` (`es,mx,us,co,ar,all`), `language` (`es,en,fr,all`), `image=1`, `page` (cursor), `ui` (`es,en,fr`) |
| GET | `/api/article-full` | `url` (obligatorio), `mode=probe` (solo comprueba iframe), `ui` |
| GET | `/api/image` | `url` de una imagen pública (para el lienzo de historias) |
| POST | `/api/translate` | JSON `{ "texts": [...], "target": "en", "source": "auto" }` |

Cabeceras de caché: `/api/news` → `s-maxage=600, stale-while-revalidate=300`; `/api/article-full` → `s-maxage=900`.

## 🐙 Subir a GitHub

1. Verifica que `.gitignore` contiene `.env` y `node_modules/` (ya incluido).
2. Crea un repositorio nuevo y **público** en GitHub llamado `portal-noticias-gold` (sin README).
3. En la terminal, dentro de la carpeta:

```bash
git init
git add .
git commit -m "feat: portal SOHA NEWS inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portal-noticias-gold.git
git push -u origin main
```

> Antes del `commit`, ejecuta `git status` y confirma que **`.env` NO aparece** en la lista.

## ▲ Desplegar en Vercel

1. Entra en [vercel.com](https://vercel.com/) con tu cuenta de GitHub.
2. **Add New… → Project** → importa `portal-noticias-gold`.
3. *Framework Preset*: **Other** (el `vercel.json` ya lo fija; no hace falta *Build Command*).
4. Abre **Environment Variables** y añade:
   - **Name:** `NEWSDATA_API_KEY`
   - **Value:** tu clave de NewsData.io
5. Pulsa **Deploy**.
6. Comprueba `https://TU-PROYECTO.vercel.app/api/health` → `apiKeyConfigured: true`.

**¿Cambió tu clave?** *Settings → Environment Variables* → edita `NEWSDATA_API_KEY` → *Deployments → Redeploy*.

## 👤 Autoría

**Sohany Galán García** — Desarrollo Web · Estudiante de Ingeniería en Sistemas y Computación · República Dominicana 🇩🇴

[GitHub @SohanyGalan](https://github.com/SohanyGalan) · [LinkedIn](https://www.linkedin.com/in/sohany-gal%C3%A1n-3a9131322) · [Portafolio](https://portafolio-sohany-galan.vercel.app)

---

<div align="center"><sub>✦ Datos proporcionados por <a href="https://newsdata.io/">NewsData.io</a> ✦</sub></div>
