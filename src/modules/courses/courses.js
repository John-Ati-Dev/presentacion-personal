function renderCourses() {
  $('lista-cursos').innerHTML = ENV.CURSOS.map((curso) => {
    const [titulo, descripcion, fechas] = splitList(curso, '|');
    return `<div class="course">
      <span><strong>${titulo}</strong><small>${descripcion}</small></span>
      ${When(fechas)}
    </div>`;
  }).join('');
}
