import './styles/tokens.css';
import './styles/fonts.css';
import './styles/base.css';
import './styles/entrada.css';

import { initScroll } from './lib/scroll';
import { initEntrada } from './sections/entrada';

const lenis = initScroll();
// @ts-expect-error debug handle
window.__lenis = lenis;

initEntrada();
