const weeks = [
  ['Geodata in the Wild', 'What counts as geodata in the real world, and what do we need to know before using it?'],
  ['Vector Data: Geometry and CRS', 'How can discrete geographic phenomena be represented as vector features, and why do coordinates need a CRS?'],
  ['Vector Data Integration', 'How can we combine vector layers using joins and overlays?'],
  ['Raster Data: Grids and Georeferencing', 'How do raster grids store geographic information, and how do we locate them on a map?'],
  ['Raster and Vector–Raster Integration', 'How can we join raster tiles, compare matching cells, and relate raster values to points and polygons?'],
  ['Midterm exam', 'Individual mastery of the foundations from Weeks 1–5.'],
  ['Geodata Standards and Interoperability', 'How do shared standards and metadata let a producer and receiver exchange geodata without guessing?'],
  ['Geodata Storage — Files & Databases', 'Compare vector and raster storage formats, then develop your final project idea in a team workshop.'],
  ['Geodata Visualization', 'Detailed lecture content and lab materials will be published later.'],
  ['Reproducible geodata management', 'What makes geodata and a geodata workflow trustworthy, traceable and reusable?'],
  ['Final Project Presentations', 'How can a team communicate and defend a coherent GeoData project?']
];

document.head.insertAdjacentHTML('beforeend', '<link rel="icon" href="img/favicon.svg" type="image/svg+xml">');

const weekContent = document.getElementById('weekContent');
if (weekContent) {
  const number = Number(document.body.dataset.week);
  const summary = weeks[number - 1];
  document.title = `Week ${number}: ${summary[0]} · Geo-Data 2026W`;
  weekContent.innerHTML = `
    <header class="hero">
      <h1>Week ${number}: ${summary[0]}</h1>
      <p>${summary[1]}</p>
    </header>
    <h2>Week Content</h2>
    <div class="callout"><strong>To be updated.</strong> Detailed lecture content, lab materials, and weekly checkpoint information will be published later.</div>
  `;
}

const shortWeekLabels = [
  'Geodata', 'Vector & CRS', 'Vector Integration', 'Raster', 'Vector–Raster',
  'Midterm', 'Standards', 'Storage', 'Geodata Visualization', 'Reproducibility', 'Final Project'
];

const nav = document.getElementById('weekNav');
if (nav) {
  const current = document.body.dataset.week;
  const hiddenWeeks = new Set([6, 11]);
  nav.innerHTML = weeks.map((week, index) => {
    const number = index + 1;
    if (hiddenWeeks.has(number)) return '';
    return `<a href="week${number}.html" class="${current == number ? 'active' : ''}" title="${week[0]}"><span>W${number}</span>${shortWeekLabels[index]}</a>`;
  }).join('');
}
const sidebarNav = document.querySelector('#sidebar nav');
if (sidebarNav && !document.querySelector('.project-nav-added')) {
  const page = document.body.dataset.page || '';
  sidebarNav.insertAdjacentHTML('beforeend', `<div class="project-nav-added"><div class="nav-title nav-project-title">Course Project</div><div class="week-nav"><a href="project-proposal.html" class="${page === 'project-proposal' ? 'active' : ''}"><span>PP</span>Proposal</a><a href="final-project.html" class="${page === 'final-project' ? 'active' : ''}"><span>FP</span>Final Project</a></div></div>`);
}
if (weekContent && !weekContent.querySelector('.footer')) weekContent.insertAdjacentHTML('beforeend','<footer class="footer">Geo-Data and Geo-Data Management · University of Vienna · 2026W</footer>');

const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.dataset.theme = savedTheme;

function updateThemeIcon() {
  if (themeToggle) themeToggle.textContent = root.dataset.theme === 'dark' ? '☀' : '☾';
}
updateThemeIcon();
themeToggle?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
  updateThemeIcon();
});

const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');
document.getElementById('menuToggle')?.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  backdrop.classList.toggle('show');
});
backdrop?.addEventListener('click', () => {
  sidebar.classList.remove('open');
  backdrop.classList.remove('show');
});