import { html } from '../../utils/html.js';
import { safeUrl } from '../../utils/url.js';
import { emblem } from '../emblems.js';

// Franja animada de la portada: proyectos, tecnologías e idiomas pasando de lado a lado.
// Función pura: recibe las cifras (js/services/PortfolioStats.js), t() y pick().
// La franja visible es decorativa (se repite para que el movimiento no tenga cortes);
// los lectores de pantalla reciben una sola lista con el mismo contenido.

const initials = (label) => {
  const words = label.split(/[\s.]+/).filter(Boolean);
  const letters = words.length > 1 ? words.map((word) => word[0]).join('') : words[0] ?? '';
  return letters.slice(0, 2).toUpperCase();
};

function mark(item, label) {
  if (item.logo) return html`<img class="ticker__logo" src="${safeUrl(item.logo)}" alt="" width="20" height="20" loading="lazy">`;
  if (item.emblem) return emblem(item.emblem, { tone: item.tone, size: 20 });
  if (item.flag) return html`<span class="ticker__badge">${item.flag.toUpperCase()}</span>`;
  return html`<span class="ticker__badge">${initials(label)}</span>`;
}

function group(stats, { t, pick }) {
  return stats.map((stat) => html`
    <span class="ticker__count"><strong>${stat.value}</strong> ${t(stat.labelKey)}</span>
    ${stat.items.map((item) => {
      const label = pick(item.label);
      return html`<span class="ticker__item">${mark(item, label)}${label}</span>`;
    })}
  `);
}

export function statsTicker(stats, { t, pick }) {
  const helpers = { t, pick };
  return html`
    <div class="ticker">
      <ul class="visually-hidden">
        ${stats.map((stat) => html`<li>${stat.value} ${t(stat.labelKey)}: ${stat.items.map((item) => pick(item.label)).join(', ')}</li>`)}
      </ul>
      <div class="ticker__viewport" aria-hidden="true">
        <div class="ticker__track">
          <div class="ticker__group">${group(stats, helpers)}</div>
          <div class="ticker__group">${group(stats, helpers)}</div>
        </div>
      </div>
    </div>
  `;
}
