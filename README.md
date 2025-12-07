# Dreamy Bites — Sitio web

Este repositorio contiene una versión estática y modular del portafolio para la marca Dreamy Bites.

Archivos principales:
- `index.html` — HTML del sitio.
- `styles.css` — estilos extraídos y variables CSS para tematización.
- `script.js` — lógica para aplicar configuraciones dinámicas (theming) y compatibilidad con `elementSdk`.

Cómo abrirlo localmente:
- Opción rápida: abrir `index.html` en tu navegador.
- Opción con servidor (recomendado para testing de rutas y assets):

  # Usando npx (no requiere instalación global)
  npx http-server . -p 5173 -c-1

  o, si quieres usar npm script:

  npm install
  npm run start

Notas y siguientes pasos sugeridos:
- Personalizar colores y tipografías vía `script.js` o integrando un panel de edición.
- Añadir iconos/favicons y optimizar imágenes.
- Desplegar en Vercel o Netlify con despliegue estático (subir la carpeta a un repositorio Git y conectar).

Si quieres, puedo:
- Añadir un favicon y optimizar SVGs.
- Convertir a un pequeño proyecto con Vite o Next.js para mejores flujos de desarrollo.
- Añadir formularios de contacto o integración directa con WhatsApp Business API.
