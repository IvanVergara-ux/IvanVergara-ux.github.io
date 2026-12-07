// Logo de HERXE dibujado en SVG con el color del texto (currentColor):
// se ve bien en modo oscuro y en modo claro sin necesidad de dos imágenes.
// Los mismos dibujos están en assets/brand/ para usarlos fuera de la página.
import { raw } from '../utils/html.js';

const LOGO_VIEWBOX = '0 0 562.8 120';
const MARK_VIEWBOX = '0 0 335.50 241.83';
const LOGO = '<g fill="currentColor"><path fill-rule="evenodd" transform="scale(0.49622)" d="M321.25,50.17 L231.33,133.33 L110.17,133.33 L30.00,205.33 L0.00,234.08 L77.67,234.08 L156.00,159.58 L214.17,159.58 L215.33,160.50 L215.33,241.33 L216.50,241.67 L321.25,142.83ZM20.83,183.33 L22.17,183.50 L100.50,111.58 L222.17,111.58 L335.33,6.67 L262.83,6.67 L176.83,86.25 L111.00,86.25 L109.75,85.50 L109.75,0.50 L103.83,2.67 L67.67,28.83 L20.83,65.67Z"/><rect x="192.5" y="0" width="3" height="120"/><path fill-rule="evenodd" transform="translate(221.5 32.4) scale(1.03916)" d="M140.19,0.50 L140.19,52.81 L153.94,52.81 L153.94,36.12 L155.38,35.00 L165.38,35.00 L181.25,52.94 L197.38,52.94 L182.50,35.12 L191.25,31.50 L196.56,24.38 L196.56,12.25 L192.25,4.12 L182.50,0.50ZM154.19,12.88 L179.62,12.88 L182.56,14.62 L182.56,19.12 L179.38,22.88 L155.50,22.88 L154.19,21.25ZM72.87,0.56 L72.87,52.75 L123.00,52.75 L123.00,41.19 L88.25,41.19 L86.75,39.38 L88.12,31.75 L117.81,31.75 L117.81,20.38 L88.12,20.38 L86.75,17.88 L88.12,12.06 L123.00,12.06 L123.00,0.56ZM0.44,0.56 L0.44,52.75 L14.68,52.75 L14.68,31.56 L44.63,31.56 L44.63,52.62 L58.37,52.62 L58.37,0.32 L44.69,0.32 L44.69,18.37 L14.68,18.37 L14.68,0.56ZM327.75,0.43 L277.75,0.43 L277.75,52.69 L327.88,52.69 L327.88,41.12 L293.62,41.12 L292.38,39.88 L292.38,31.38 L322.62,31.38 L322.62,20.31 L293.38,20.31 L291.88,18.88 L291.88,12.44 L327.75,12.44ZM266.50,0.32 L250.50,0.32 L237.25,15.62 L224.12,0.38 L208.00,0.38 L228.25,26.50 L207.00,52.81 L223.25,52.81 L237.00,37.00 L250.25,52.94 L266.25,52.94 L245.62,25.88Z"/></g>';
const MARK = '<path fill="currentColor" fill-rule="evenodd" d="M321.25,50.17 L231.33,133.33 L110.17,133.33 L30.00,205.33 L0.00,234.08 L77.67,234.08 L156.00,159.58 L214.17,159.58 L215.33,160.50 L215.33,241.33 L216.50,241.67 L321.25,142.83ZM20.83,183.33 L22.17,183.50 L100.50,111.58 L222.17,111.58 L335.33,6.67 L262.83,6.67 L176.83,86.25 L111.00,86.25 L109.75,85.50 L109.75,0.50 L103.83,2.67 L67.67,28.83 L20.83,65.67Z"/>';

/** Isotipo + nombre. height en px; el ancho sale de la proporción del dibujo. */
export const brandLogo = ({ height = 28, className = 'brand__logo' } = {}) =>
  raw(`<svg class="${className}" viewBox="${LOGO_VIEWBOX}" height="${height}" aria-hidden="true" focusable="false">${LOGO}</svg>`);

/** Solo el isotipo (la H). */
export const brandMark = ({ size = 28, className = 'brand__mark' } = {}) =>
  raw(`<svg class="${className}" viewBox="${MARK_VIEWBOX}" height="${size}" aria-hidden="true" focusable="false">${MARK}</svg>`);
