function renderFooter() {
  $('pie').innerHTML = `© ${new Date().getFullYear()} ${ENV.NOMBRE} · Desplegado con GitHub Pages · ${ENV.PIE}`;
}

renderHeader();
renderProfile();
renderExperience();
renderEducation();
renderCourses();
renderSkills();
renderLanguages();
renderFooter();
