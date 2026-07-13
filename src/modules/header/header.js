function renderHeader() {
  $('monogram').textContent = ENV.INICIALES;
  $('nombre').textContent = ENV.NOMBRE;
  $('rol').textContent = ENV.ROL;
  $('intro').textContent = ENV.INTRO;
  $('contactos').innerHTML = [
    Chip(`✉ ${ENV.EMAIL}`, `mailto:${ENV.EMAIL}`),
    Chip(`✆ ${ENV.TELEFONO}`),
    Chip(`◎ ${ENV.CIUDAD}`),
  ].join('');
}
