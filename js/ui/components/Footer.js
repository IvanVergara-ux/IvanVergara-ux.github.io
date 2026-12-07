import { Component } from '../Component.js';
import { html } from '../../utils/html.js';
import { safeUrl } from '../../utils/url.js';
import { brandLogo } from '../brandLogo.js';

export class Footer extends Component {
  #person;
  #brand;
  #contact;
  #navigation;
  #whatsApp;
  #year;
  #legal;

  constructor({ person, brand, contact, navigation, whatsApp, legal, year = new Date().getFullYear(), ...deps }) {
    super(deps);
    this.#person = person;
    this.#brand = brand;
    this.#contact = contact;
    this.#navigation = navigation;
    this.#whatsApp = whatsApp;
    this.#year = year;
    this.#legal = legal;
  }

  template() {
    const { email, github, whatsapp } = this.#contact;
    return html`
      <div class="container">
        <div class="site-footer__grid">
          <div class="site-footer__brand">
            <p class="brand" aria-label="${this.#brand.name}">${brandLogo({ height: 26 })}</p>
            <p>${this.t('footer.tagline')}</p>
          </div>
          <nav aria-label="${this.t('footer.navTitle')}">
            <h2 class="site-footer__heading">${this.t('footer.navTitle')}</h2>
            <ul>
              ${this.#navigation.map((item) => html`<li><a href="${safeUrl(item.href)}">${this.t(item.key)}</a></li>`)}
            </ul>
          </nav>
          <div>
            <h2 class="site-footer__heading">${this.t('footer.contactTitle')}</h2>
            <ul>
              <li><a href="${this.#whatsApp.build()}" target="_blank" rel="noopener noreferrer">${whatsapp}</a></li>
              <li><a href="${safeUrl(`mailto:${email}`)}">${email}</a></li>
              <li><a href="${safeUrl(this.#brand.instagram)}" target="_blank" rel="noopener noreferrer">Instagram ${this.#brand.instagramHandle}</a></li>
              ${github ? html`<li><a href="${safeUrl(github)}" target="_blank" rel="noopener noreferrer">GitHub</a></li>` : ''}
            </ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <p>© ${this.#year} ${this.#brand.name}. ${this.t('footer.credit', { name: this.#person.fullName })}</p>
          <p class="site-footer__legal">
            <a href="${safeUrl(this.#legal.privacy)}">${this.t('footer.privacy')}</a>
            <a href="${safeUrl(this.#legal.terms)}">${this.t('footer.terms')}</a>
          </p>
        </div>
      </div>
    `;
  }
}
