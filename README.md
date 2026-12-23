# Política de cerca

Web de divulgación política desde Don Benito. Tiene tres secciones: **Plenos de Don Benito** (el observatorio de plenos), **Entiende la política** (explicaciones) y **Actualidad**. Hecha con Vite + React, sin servidor:
- cada pleno es un archivo JSON en `public/plenos/`;
- cada artículo es un archivo Markdown (`.md`) en `src/articulos/`.

Nombre, lema, contacto, redes, pie y secciones se cambian en `src/config.js`.

**Dirección de la web: https://politicadecerca.vercel.app** (desde el 23 de diciembre de 2026). La antigua, `observatorio-plenos.vercel.app`, redirige sola a la nueva (lo hace Vercel, en Settings → Domains). El repositorio de GitHub sigue llamándose `observatorio-plenos`.

---

# Guía paso a paso (para Héctor)

Vas a necesitar unos 30 minutos la primera vez. Después, añadir un pleno cuesta 2 minutos.

## 0. Descomprime el ZIP

1. Descarga `observatorio-plenos.zip`.
2. Haz doble clic para descomprimirlo. Te queda una carpeta `observatorio-plenos` con esto dentro:
   `public`, `src`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `README.md`, `.gitignore`.

(`.gitignore` puede no verse porque empieza por punto. No pasa nada si no la subes.)

## 1. Crea tu cuenta de GitHub

GitHub es donde se guarda el código de la web.

1. Entra en **github.com** y pulsa **Sign up**.
2. Pon tu correo, una contraseña y un nombre de usuario (por ejemplo `hector-db`). Ese nombre será público.
3. Confirma el código que te llega al correo.
4. Si te pregunta cosas (plan, intereses), elige **Free** y salta lo demás.

## 2. Crea el repositorio y sube los archivos

Un "repositorio" es la carpeta del proyecto dentro de GitHub.

1. Arriba a la derecha pulsa **+** y luego **New repository**.
2. En **Repository name** escribe `observatorio-plenos`.
3. Déjalo en **Public**. No marques ninguna casilla de abajo (ni README, ni .gitignore, ni licencia).
4. Pulsa **Create repository**.
5. En la página que aparece, busca el enlace **uploading an existing file** y púlsalo.
6. Abre en tu ordenador la carpeta `observatorio-plenos` (la de dentro del ZIP), **selecciona todo lo que hay dentro** y arrástralo a la ventana de GitHub.
   - Importante: arrastra el **contenido** de la carpeta, no la carpeta entera. Si lo haces bien, `package.json` queda directamente en la raíz del repositorio.
   - Usa Chrome o Edge: así las carpetas `public` y `src` se suben con todo lo de dentro.
7. Espera a que terminen de cargar los archivos y pulsa **Commit changes** (el botón verde de abajo).
8. Comprueba que en el repositorio ves `public`, `src`, `package.json`, etc. Entra en `public` → `plenos` y mira que estén `index.json` y `2026-11-30-ordinario.json`.

## 3. Publica la web con Vercel

Vercel coge el código de GitHub y lo convierte en una web con dirección propia. Es gratis.

1. Entra en **vercel.com** y pulsa **Sign Up**.
2. Elige **Hobby** (gratis) y pon tu nombre.
3. Pulsa **Continue with GitHub** y acepta los permisos.
4. Pulsa **Add New…** → **Project**.
5. Te sale la lista de tus repositorios. Junto a `observatorio-plenos` pulsa **Import**. (Si no aparece, pulsa **Adjust GitHub App Permissions** y dale acceso a ese repositorio.)
6. Vercel detecta solo que es un proyecto **Vite**. No toques nada y pulsa **Deploy**.
7. En un minuto verás confeti y una dirección tipo `observatorio-plenos.vercel.app`. Esa es tu web.

A partir de ahora, **cada vez que cambies algo en GitHub, Vercel actualiza la web solo** en uno o dos minutos.

Opcional: en Vercel, **Settings → Domains**, puedes cambiar el nombre a algo como `plenos-donbenito.vercel.app` si está libre.

## 4. Añadir un pleno nuevo (cada mes)

1. Me pasas la transcripción del pleno en el chat y yo te devuelvo el JSON (por ejemplo `2026-12-28-ordinario.json`).
2. En GitHub, entra en tu repositorio → carpeta `public` → carpeta `plenos`.
3. Pulsa **Add file** → **Upload files**, arrastra el JSON y pulsa **Commit changes**.
4. Ahora abre `index.json` (en esa misma carpeta) y pulsa el **lápiz** (Edit) arriba a la derecha.
5. Añade el nombre del archivo nuevo **sin el `.json`**, entre comillas y separado por una coma. Así:

   ```json
   [
     "2026-11-30-ordinario",
     "2026-12-28-ordinario"
   ]
   ```

   Ojo con las comas: va una coma entre cada nombre, pero **no** después del último.
6. Pulsa **Commit changes**. En un par de minutos el pleno sale en la web.

El orden de `index.json` da igual: la web ordena los plenos por fecha.

## 4b. Publicar un artículo (explicaciones o actualidad)

1. Te paso el artículo como archivo `.md` (por ejemplo `que-son-los-presupuestos.md`). El nombre del archivo será su dirección.
2. En GitHub, entra en `src` → `articulos`, pulsa **Add file** → **Upload files**, arrástralo y **Commit changes**.
3. Ya está. No hay índice que tocar: la web lo detecta sola.

Así es por dentro un artículo:

```
---
titulo: ¿Qué son los presupuestos municipales?
seccion: explica
fecha: 2026-12-10
resumen: Una frase que sale en la tarjeta.
---

Aquí va el texto. **Negrita**, listas con guiones, títulos con ##…
```

- `seccion` puede ser `explica` o `actualidad`.
- Si añades `borrador: si`, el artículo no se publica.
- Una línea sola con `[[calculadora-dhondt]]` mete la calculadora de escaños.

## 5. Cuando revises un pleno

Cuando hayas comprobado las dudas de un pleno (las de `pendiente_revisar` y las de `revisar` de cada punto):

1. Abre su JSON en GitHub y pulsa el lápiz.
2. Corrige lo que haga falta.
3. Cambia `"estado_revision": "borrador"` por `"estado_revision": "revisado"`. Así desaparece el aviso amarillo.
4. Si ya está todo resuelto, puedes dejar `"pendiente_revisar": []` y quitar las líneas `"revisar"` de los puntos.
5. **Commit changes**.

## Si algo falla

- **La web sale en blanco o un pleno no carga:** casi siempre es una coma o unas comillas mal puestas en un JSON. Pega el archivo en **jsonlint.com** y te dice la línea exacta del error.
- **Vercel da error al desplegar:** en Vercel, entra en el proyecto → **Deployments** → el que está en rojo, copia el mensaje y pásamelo.

## Cambiar textos de la web

- Nombre de la web, lema, contacto, pie y secciones: `src/config.js`. Ahí está la línea `export const CONTACTO = ''` para poner tu correo o tu Instagram entre las comillas.
- Textos de la portada: `src/Portada.jsx`.
- Página "Quién soy": `src/AcercaDe.jsx`. Es tuya: reescríbela para que suene a ti.

Se editan igual: abrir el archivo en GitHub, lápiz, cambiar, **Commit changes**.

---

## Para probarla en tu ordenador (opcional)

Necesitas Node.js instalado (nodejs.org). En una terminal, dentro de la carpeta:

```
npm install
npm run dev
```

y abre la dirección que te sale (normalmente http://localhost:5173).
