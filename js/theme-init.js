// Se carga en <head> antes de pintar: aplica el tema guardado para que la página no parpadee.
// Oscuro es el tema por defecto; solo se cambia si el visitante eligió el claro.
(function () {
  try {
    if (localStorage.getItem('portfolio.theme') === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (error) {
    /* sin almacenamiento: se queda en oscuro */
  }
})();
