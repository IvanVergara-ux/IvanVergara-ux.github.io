import { Component } from '../Component.js';
import { html } from '../../utils/html.js';
import { safeUrl } from '../../utils/url.js';
import { icons } from '../icons.js';
import { avatar } from './Avatar.js';
import { brandMark } from '../brandLogo.js';

// Sección "Nosotros": qué es HERXE y quién está detrás.
export class About extends Component {
  #person;
  #brand;

  constructor({ person, brand, ...deps }) {
    super(deps);
    this.#person = person;
    this.#brand = brand;
  }

  template() {
    const person = this.#person;
    return html`
      <div class="container about">
        <div class="about__copy">
          <h2 class="section-title">${this.t('about.title')}</h2>
          <p class="section-intro">${this.t('about.intro')}</p>
          <p class="about__text">${this.t('about.text')}</p>
        </div>
        <figure class="founder">
          <div class="founder__head">
            ${person.photo
              ? avatar({ person, label: this.t('a11y.photo', { name: person.fullName }) })
              : html`<span class="founder__mark">${brandMark({ size: 30 })}</span>`}
            <figcaption>
              <strong>${person.fullName}</strong>
              <span>${this.pick(person.role)}, ${this.#brand.name}</span>
            </figcaption>
          </div>
          <p class="founder__bio">${this.t('about.founderBio')}</p>
          ${person.github
            ? html`<a class="arrow-link" href="${safeUrl(person.github)}" target="_blank" rel="noopener noreferrer">${this.t('about.github')} ${icons.arrow(18)}</a>`
            : ''}
        </figure>
      </div>
    `;
  }
}
