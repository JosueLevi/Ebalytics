# Ebalytics

Sitio web de Ebalytics, consultora de inteligencia de negocio y mejora continua para pymes (Lima, Perú). Hecho con [Astro](https://astro.build).

## Comandos

```bash
npm install      # instala dependencias
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera el sitio estático en dist/
```

## Dónde cambiar cosas

- `src/config.ts`: correo, WhatsApp, redes, URL del formulario. Lo que esté vacío no se muestra.
- `src/pages/index.astro`: textos y secciones de la página de inicio.
- `src/content/blog/`: artículos del blog en Markdown. Para añadir uno, crea un archivo `.md` con el mismo encabezado que los existentes.
- `astro.config.mjs`: cambia `site` cuando tengas el dominio definitivo.

## Publicación

Vercel detecta Astro automáticamente: importa el repositorio en vercel.com y cada rama o pull request tendrá su propia URL de vista previa.
