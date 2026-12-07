// Lleva a la nueva dirección conservando la ruta y la sección (por ejemplo /#contacto o /privacidad.html).
(function () {
  var destino = 'https://herxe-co.github.io' + location.pathname + location.search + location.hash;
  location.replace(destino);
})();
