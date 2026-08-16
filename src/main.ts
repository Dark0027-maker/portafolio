/* ============================================================
   MAIN — punto de entrada.
   Orden de estilos importa: tokens -> fonts -> base.
   ============================================================ */

import './styles/tokens.css';
import './styles/fonts.css';
import './styles/base.css';

import { initScroll } from './lib/scroll';

const lenis = initScroll();

// Deja el scroll accesible para debug en consola (quitar en prod si molesta).
// @ts-expect-error debug handle
window.__lenis = lenis;

// A partir de aquí se montan las secciones sesión por sesión.
// S3: Entrada (ojo). S4: Quién soy. etc.
