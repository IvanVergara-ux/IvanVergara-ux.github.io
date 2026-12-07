// Datos de la marca y de contacto. Es el único archivo que hay que tocar para cambiarlos.

export const siteConfig = Object.freeze({
  // Dirección pública del sitio (para la vista previa al compartir y para Google).
  // Cuando compres el dominio, cámbiala aquí, en index.html y en las páginas legales.
  siteUrl: 'https://herxe-co.github.io/',
  brand: Object.freeze({
    name: 'HERXE',
    tagline: { es: 'Desarrollo de Software', en: 'Software Development' },
    logo: 'assets/brand/herxe-logo.svg', // isotipo + nombre (se dibuja con el color del texto)
    mark: 'assets/brand/herxe-mark.svg', // solo el isotipo
    instagram: 'https://www.instagram.com/herxe.co/',
    instagramHandle: '@herxe.co',
  }),
  // Fundador: aparece en la sección "Nosotros" y como responsable en las páginas legales
  person: Object.freeze({
    fullName: 'Iván Vergara Mercado',
    shortName: 'Iván Vergara',
    role: { es: 'Fundador y CEO', en: 'Founder & CEO' },
    // Cuando tengas la foto: guárdala en assets/img/ y pon aquí la ruta, p. ej. 'assets/img/ivan.jpg'
    photo: null,
    initials: 'IV',
    github: 'https://github.com/IvanVergara-ux',
  }),
  contact: Object.freeze({
    whatsapp: '+57 304 647 4670',
    email: 'ivandavidvergaram@gmail.com',
    city: 'San Juan Nepomuceno, Bolívar, Colombia',
    github: 'https://github.com/IvanVergara-ux',
  }),
  // Páginas legales (se enlazan desde el pie de página y el formulario de contacto)
  legal: Object.freeze({
    privacy: 'privacidad.html',
    terms: 'terminos.html',
  }),
  // Idiomas en los que se atiende (se muestran en la franja de la portada)
  languages: Object.freeze([
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
  ]),
  // Estadísticas sin cookies: cuenta gratis en https://www.goatcounter.com. null = desactivadas.
  analytics: Object.freeze({ goatcounter: 'ivanvergara' }),
  // Precios: se escriben en pesos colombianos (js/data/services.js) y el visitante puede verlos
  // convertidos con la tasa del día. defaults = moneda inicial según el idioma de la página.
  pricing: Object.freeze({
    base: 'COP',
    currencies: Object.freeze(['COP', 'USD', 'EUR', 'MXN']),
    defaults: Object.freeze({ es: 'COP', en: 'USD' }),
    ratesUrl: 'https://open.er-api.com/v6/latest/COP',
  }),
  fallbackLocale: 'es',
});
