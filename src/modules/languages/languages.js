function renderLanguages() {
  $('lista-idiomas').innerHTML = ENV.IDIOMAS.map((idioma) => {
    const [nombre, nivel, porcentaje] = splitList(idioma, '|');
    return Card(`
      <strong>${nombre}</strong> <span style="color:var(--muted)">— ${nivel}</span>
      <div class="bar"><div class="fill" style="width:${porcentaje}%"></div></div>`, 'lang');
  }).join('');
}
