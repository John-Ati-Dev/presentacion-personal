function renderExperience() {
  $('timeline').innerHTML = ENV.EXPERIENCIA.map((exp) => Card(`
      <div class="t-head">
        <h3>${exp.CARGO} · <span class="org">${exp.EMPRESA}</span></h3>
        ${When(exp.FECHAS)}
      </div>
      ${BulletList(exp.ACTIVIDADES)}`,
    `titem ${exp.ACTUAL ? '' : 'past'}`)).join('');
}
