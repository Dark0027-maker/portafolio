# Portafolio — Dark0

Base técnica del portafolio. Stack: **Vite + Vanilla TS + Lenis + GSAP** (ScrollTrigger, SplitText, ScrambleText). Self-host de fuentes, sin CDN crítico. Deploy en Vercel.

---

## Arranque (en tu máquina)

Requisitos: **Node 18+** (recomendado 20 LTS) y **git**.

```bash
cd portafolio
npm install
npm run dev        # levanta en http://localhost:5173
```

Debes ver fondo #0F171A con la capa de grano encima. Aún no hay contenido: las 7 secciones son placeholders (se maquetan de la S3 en adelante).

---

## Fuentes (paso manual, una vez)

Las 3 son OFL. Necesitas los `.woff2` en `public/fonts/`. La vía más rápida es **google-webfonts-helper** (te da woff2 self-host listos):

1. Ve a https://gwfh.mranftl.com
2. Busca y descarga en **woff2**:
   - **Young Serif** → renómbralo `young-serif-regular.woff2`
   - **League Script** → `league-script-regular.woff2`
3. **Google Sans** (variable) es de liberación reciente; si gwfh no lo tiene, descárgalo de https://fonts.google.com/specimen/Google+Sans (botón *Get font* → *Download*), y del zip toma el archivo **variable** (`.ttf`), conviértelo a woff2 y nómbralo `google-sans-variable.woff2`. Si bajas también la variante italic → `google-sans-italic-variable.woff2` (si no, borra ese bloque en `src/styles/fonts.css`).

> Conversión TTF → woff2 rápida: https://cloudconvert.com/ttf-to-woff2 (o `woff2_compress` si lo tienes local).

Los nombres de archivo deben coincidir con los declarados en `src/styles/fonts.css`.

---

## Conectar GitHub + primer deploy a Vercel

```bash
git init
git add -A
git commit -m "chore: scaffold base (Vite + TS + Lenis + GSAP)"
# crea el repo vacío en github.com y luego:
git remote add origin git@github.com:TU_USUARIO/portafolio.git
git branch -M main
git push -u origin main
```

En Vercel: **Add New → Project → importa el repo**. Framework preset: **Vite** (autodetecta). Build `npm run build`, output `dist`. Deploy → tienes **URL viva** (aunque el sitio esté casi vacío: ese es justo el objetivo de S2). El dominio propio se conecta después en Project → Settings → Domains.

---

## Prompt para Claude Code (opcional, para que levante el repo por ti)

Si prefieres que Claude Code haga el arranque en vez de correr los comandos a mano, pégale esto **dentro de la carpeta `portafolio/`**:

```
Este repo ya tiene el scaffold de un portafolio en Vite + Vanilla TS con Lenis y GSAP
(archivos en src/, tokens y fonts en src/styles/, wiring de scroll en src/lib/scroll.ts).
NO reescribas la paleta, las fuentes ni el wiring de scroll: están lockeados.

Haz esto:
1. npm install
2. Verifica que `npm run dev` levanta sin errores y que la capa de grano se ve sobre el fondo #0F171A.
3. Verifica que `npm run build` compila (tsc + vite build) sin errores de tipos.
4. Deja todo listo para `git init` + primer commit.
Si algún import de GSAP (ScrollTrigger/SplitText/ScrambleTextPlugin) falla, corrígelo
usando las rutas oficiales del paquete gsap ^3.13, sin cambiar la lógica de scroll.ts.
```

---

## Estructura

```
portafolio/
├── index.html              # 7 secciones semánticas (placeholders) + grano + #eye
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── fonts/              # aquí van los .woff2 (paso Fuentes)
└── src/
    ├── main.ts             # entrada: importa estilos + initScroll()
    ├── lib/
    │   └── scroll.ts       # Lenis <-> GSAP/ScrollTrigger + reduce-motion
    └── styles/
        ├── tokens.css      # paleta, fuentes, escala tipográfica, spacing (LOCKEADO)
        ├── fonts.css       # @font-face self-host
        └── base.css        # reset + base tipográfica + grano + a11y
```

Fuente de verdad del sistema visual: Craft · *Design System — Dirección Actual*.
