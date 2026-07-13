function renderSkills() {
  $('grid-skills').innerHTML = Object.entries(ENV.SKILLS)
    .map(([grupo, lista]) => Card(`<h3>${grupo}</h3>${TagList(lista)}`, 'skill-card'))
    .join('');
}
