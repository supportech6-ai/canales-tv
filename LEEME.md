# Canales Abiertos TV – app instalable para Hisense VIDAA

## Archivos (súbelos TODOS juntos, misma carpeta)
- index.html – la app
- manifest.webmanifest – nombre, icono y pantalla completa
- sw.js – hace que la app abra al instante
- icons/ – iconos 192 y 512

## 1. Publicarla (gratis, con https)
**GitHub Pages:** crea un repositorio, sube todo el contenido de esta carpeta,
ve a Settings → Pages → Branch: main → Save.
Tu app queda en `https://TU-USUARIO.github.io/NOMBRE-REPO/`

(También sirve Netlify: arrastra la carpeta a app.netlify.com/drop)

## 2. Instalarla en la Hisense con icono propio
Con una herramienta comunitaria (no oficial, úsala bajo tu riesgo):

1. En la TV abre el navegador y entra a **vidaa.flummi.ch** (Vidaa-Edge)
   o usa **github.com/camellan/vidaa-appstore** / **Sidee** desde tu PC.
2. Llena los datos:
   - App ID: `canales_tv`
   - Nombre: `Canales TV`
   - App URL: `https://TU-USUARIO.github.io/NOMBRE-REPO/`
   - Icono: `https://TU-USUARIO.github.io/NOMBRE-REPO/icons/icon-512.png`
   - Resolución: 1080
3. Pulsa Install. La app aparece en la lista de apps de la TV.

Nota: en firmwares recientes (VIDAA 9) Hisense bloqueó la instalación de apps
propias. Si no te deja, usa el plan B.

**Plan B:** abre la URL en el Navegador de la TV y guárdala en favoritos.

Instalada como app, el control remoto funciona directo:
▲▼ canales · OK ver · ◀▶ categoría · CH+/CH− · números · rojo/0 ajustes · azul info · verde país.

## Elegir país
Botón 🌎 en la barra (o tecla verde). Elige México, otro país, "Todo en español" o "Todo el mundo".

## 3. Instalarla en PC o celular (opcional)
Abre la URL en Chrome/Edge → icono "Instalar" en la barra de direcciones
(en Android: menú ⋮ → "Instalar app").

## Actualizar
Sube el nuevo index.html al mismo lugar. La app toma la versión nueva al abrirla
con internet.

## Canales http://
Si la app está en https://, el navegador bloquea los canales http:// (marcados en naranja).
Para verlos, sirve la carpeta desde tu PC en tu red: `python -m http.server 8080`
y abre `http://IP-DE-TU-PC:8080` en la TV.
