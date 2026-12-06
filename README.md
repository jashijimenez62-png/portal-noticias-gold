# AURUM NEWS — The Gold Standard in Global Journalism

Portal de noticias globales de estética **Gold Editorial**, conectado a **NewsData.io** mediante proxy seguro en **Node.js / Express** (local) y **Vercel Serverless Functions** (producción), con paginación acumulada de 16 noticias, caché con TTL de 15 minutos, internacionalización (`ES`, `EN`, `FR`), extractor de artículo completo y narración por voz (**Web Speech API TTS**).

**Autoría Oficial:** Ing. Juancito Peña Vizcaíno (Data Analyst, Full Stack Dev & I+D+i).

## Estructura del Proyecto

```text
portal-noticias-gold/
├── .env                        # Variables locales (no subir a GitHub)
├── .env.example                # Plantilla pública sin credenciales
├── .gitignore                  # Exclusión de .env y node_modules
├── INICIAR_PORTAL_NOTICIAS.bat # Arranque rápido en Windows
├── package.json                # Dependencias (express, dotenv)
├── README.md                   # Documentación técnica
├── server.js                   # Servidor Express y proxy local
├── vercel.json                 # Configuración y rewrites de Vercel
├── api/
│   ├── news.js                 # Serverless Function: Proxy NewsData.io
│   └── article-full.js         # Serverless Function: Extractor de contenido
└── public/
    ├── index.html              # Interfaz principal, modal dual y footer
    ├── assets/                 # Logotipo, favicon e imagen de respaldo SVG
    ├── css/styles.css          # Sistema de diseño Gold Editorial responsive
    └── js/
        ├── app.js              # Controlador UI, i18n (ES/EN/FR) y TTS
        ├── cacheManager.js     # Acumulación de 16 artículos y TTL de 15 min
        └── mockData.js         # Catálogo curado para Modo Demostración