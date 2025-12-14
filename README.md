# SAIDE RAP - Sitio Web Oficial

![SAIDE RAP](https://img.shields.io/badge/SAIDE-RAP-e63e6d?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite)

Sitio web moderno y profesional para la artista rapera SAIDE RAP. Desarrollado con React, Vite y Tailwind CSS.

## 🎤 Características

- **Hero Section** - Presentación impactante con animaciones
- **Historia/Biografía** - Timeline artístico y trayectoria
- **Música** - Reproductor MP3 integrado con lista de canciones
- **Videos** - Galería de videoclips con integración YouTube
- **Galería** - Fotos artísticas con lightbox y filtros
- **Recorrido Artístico** - Línea del tiempo de eventos y shows
- **Diseño Dark Mode** - Estética hip-hop contemporánea

## 🚀 Stack Tecnológico

- **React 18** - Biblioteca UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **React Router** - Navegación

## 📦 Instalación

```bash
# Clonar repositorio
git clone https://github.com/Mike861205/saiderap.git
cd saiderap

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

## 🗂️ Estructura del Proyecto

```
saiderap/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── hooks/
│   │   │   └── useInView.js
│   │   ├── Footer.jsx
│   │   ├── Galeria.jsx
│   │   ├── Hero.jsx
│   │   ├── Historia.jsx
│   │   ├── Loader.jsx
│   │   ├── Musica.jsx
│   │   ├── Navbar.jsx
│   │   ├── Recorrido.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── Videos.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Primary | `#e63e6d` | Acentos principales |
| Accent | `#d4a00a` | Detalles dorados |
| Dark | `#0a0a0a` | Fondos |
| Gray | `#1a1a1a` | Superficies |

## 🌐 Deploy en Vercel

Este proyecto está optimizado para Vercel:

1. Conecta tu repositorio de GitHub
2. Vercel detectará automáticamente la configuración de Vite
3. Deploy automático en cada push

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Mike861205/saiderap)

## 📱 Responsive

- Mobile First
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Navegación adaptativa
- Grids responsivos

## ⚡ Performance

- Lazy loading de imágenes
- Animaciones optimizadas
- CSS modular con Tailwind
- Build optimizado con Vite

## 📄 Licencia

MIT © 2024 SAIDE RAP

---

Desarrollado con 💜 para la comunidad hip-hop
