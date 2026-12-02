// Tema de color de la página: 'dark' (por defecto) o 'light'.
// Aplica el atributo data-theme en <html>, recuerda la elección y avisa a quien se suscriba.
// El documento y el almacenamiento se inyectan; en la compilación no se usa.

export const THEMES = Object.freeze(['dark', 'light']);
const DEFAULT_THEME = 'dark';
const KEY = 'portfolio.theme';

export class ThemeState {
  #document;
  #storage;
  #theme;
  #listeners = new Set();

  constructor({ document: doc, storage = null } = {}) {
    this.#document = doc;
    this.#storage = storage;
    this.#theme = this.#read();
  }

  get current() {
    return this.#theme;
  }

  /** Tema al que lleva el botón (el contrario del actual). */
  get next() {
    return this.#theme === 'dark' ? 'light' : 'dark';
  }

  toggle() {
    this.set(this.next);
  }

  set(theme) {
    if (!THEMES.includes(theme) || theme === this.#theme) return;
    this.#theme = theme;
    this.#apply();
    try {
      this.#storage?.setItem(KEY, theme);
    } catch {
      /* el tema igual cambia en esta visita */
    }
    this.#listeners.forEach((listener) => listener(theme));
  }

  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #read() {
    const attr = this.#document?.documentElement.getAttribute('data-theme');
    return THEMES.includes(attr) ? attr : DEFAULT_THEME;
  }

  #apply() {
    const root = this.#document?.documentElement;
    if (!root) return;
    if (this.#theme === DEFAULT_THEME) root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', this.#theme);
    // Color de la barra del navegador en el celular
    const color = this.#document.defaultView?.getComputedStyle(root).getPropertyValue('--color-bg').trim();
    if (color) this.#document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
  }
}
