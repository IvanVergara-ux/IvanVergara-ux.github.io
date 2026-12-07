import { Component } from '../Component.js';
import { html } from '../../utils/html.js';
import { icons } from '../icons.js';
import { brandMark } from '../brandLogo.js';
import { codeWindow } from './CodeWindow.js';
import { statsTicker } from './StatsTicker.js';

export class Hero extends Component {
  #person;
  #brand;
  #words;
  #trustPoints;
  #stats;
  #whatsApp;
  #createRotator;
  #rotators = [];

  constructor({ person, brand, words, trustPoints, stats, whatsApp, createRotator, ...deps }) {
    super(deps);
    this.#person = person;
    this.#brand = brand;
    this.#words = words;
    this.#trustPoints = trustPoints;
    this.#stats = stats;
    this.#whatsApp = whatsApp;
    this.#createRotator = createRotator;
  }

  template() {
    return html`
      <div class="hero__grid-bg" aria-hidden="true"></div>
      <div class="container hero__layout">
        <div class="hero__copy">
          <p class="hero__badge">
            <span class="hero__mark">${brandMark({ size: 26 })}</span>
            <span><strong>${this.pick(this.#brand.tagline)}</strong><span>${this.t('hero.founded', { name: this.#person.shortName })}</span></span>
          </p>

          <h1 class="hero__title">
            <span class="visually-hidden">${this.t('hero.titleFull')}</span>
            <span class="hero__prefix" aria-hidden="true">${this.t('hero.titlePrefix')}</span>
            <span class="hero__rotator" aria-hidden="true">
              <span class="hero__rotating" data-rotator></span>
              ${this.pick(this.#words).map((word) => html`<span class="hero__sizer">${word}</span>`)}
            </span>
            <span class="hero__suffix" aria-hidden="true">${this.t('hero.titleSuffix')}</span>
          </h1>

          <p class="hero__text">${this.t('hero.text')}</p>

          <div class="hero__actions">
            <a class="button button--primary button--lg" href="${this.#whatsApp.build(this.t('hero.message'))}" target="_blank" rel="noopener noreferrer">
              ${icons.chat()} ${this.t('hero.primary')}
            </a>
            <a class="arrow-link" href="#proyectos">${this.t('hero.secondary')} ${icons.arrow(18)}</a>
          </div>

          <ul class="hero__trust">
            ${this.#trustPoints.map((point) => html`<li>${icons.check(16)} ${this.pick(point)}</li>`)}
          </ul>
        </div>

        <div class="hero__visual">
          ${codeWindow((key) => this.t(key))}
        </div>
      </div>

      ${statsTicker(this.#stats, { t: (key) => this.t(key), pick: (value) => this.pick(value) })}
    `;
  }

  beforeRender() {
    this.#rotators.forEach((rotator) => rotator.stop());
    this.#rotators = [];
  }

  afterRender() {
    const words = this.pick(this.#words);
    this.#rotators = [...this.root.querySelectorAll('[data-rotator]')].map((element) =>
      this.#createRotator({ element, words }),
    );
    this.#rotators.forEach((rotator) => rotator.start());
  }
}
