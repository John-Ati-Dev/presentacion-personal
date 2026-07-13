function renderEducation() {
  $('edu-grid').innerHTML = ENV.EDUCACION.map((edu) => Card(`
      <h3>${edu.TITULO}</h3>
      <div class="org">${edu.INSTITUCION}</div>
      ${When(edu.FECHAS)}`)).join('');
}
