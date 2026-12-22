// Edit projects.json for the live site. Direct file previews use the samples below
// because browsers restrict access to adjacent JSON files on your computer.
const offlineSamples = [
  {
    "id": "harborview",
    "title": "harborview cultural center",
    "year": 2026,
    "type": "architecture",
    "cover": "images/harborview.svg",
    "description": "sample project \u00b7 replace this text in projects.json",
    "images": [
      {
        "src": "images/harborview.svg",
        "caption": "axonometric study"
      }
    ]
  },
  {
    "id": "skyline",
    "title": "skyline innovation tower",
    "year": 2026,
    "type": "architecture",
    "cover": "images/skyline.svg",
    "description": "sample project \u00b7 replace this text in projects.json",
    "images": [
      {
        "src": "images/skyline.svg",
        "caption": "axonometric study"
      }
    ]
  },
  {
    "id": "riverside",
    "title": "riverside stem campus",
    "year": 2026,
    "type": "architecture",
    "cover": "images/riverside.svg",
    "description": "sample project \u00b7 replace this text in projects.json",
    "images": [
      {
        "src": "images/riverside.svg",
        "caption": "axonometric study"
      }
    ]
  },
  {
    "id": "heritage",
    "title": "heritage courthouse renovation",
    "year": 2025,
    "type": "architecture",
    "cover": "images/heritage.svg",
    "description": "sample project \u00b7 replace this text in projects.json",
    "images": [
      {
        "src": "images/heritage.svg",
        "caption": "axonometric study"
      }
    ]
  }
];
const main = document.querySelector('main');
const page = document.body.dataset.page;

function element(tag, text, name) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (name) el.className = name;
  return el;
}

function link(label, url) {
  const a = element('a', label);
  a.href = url;
  return a;
}

function urlFor(p) {
  return 'project.html?id=' + encodeURIComponent(p.id);
}

function showIndex(works) {
  const index = element('section', null, 'index');
  index.setAttribute('aria-label', 'portfolio');
  for (const work of works) {
    const row = link(null, urlFor(work));
    row.className = 'entry';
    for (const value of [work.year, work.title, work.type]) {
      row.append(element('span', value));
    }
    // Keep one loaded image per row. Hover changes visibility only.
    const preview = element('img', null, 'preview');
    preview.alt = '';
    preview.loading = 'eager';
    preview.src = work.cover;
    preview.decode().catch(() => {});
    row.append(preview);
    index.append(row);
  }
  main.append(index);
}

function showProject(works) {
  const id = new URLSearchParams(location.search).get('id');
  const i = works.findIndex(work => work.id === id);
  if (i < 0) {
    main.append(link('project unavailable — back to portfolio', 'index.html'));
    return;
  }
  const work = works[i];
  document.title = work.title + ' — shiwoo lee';
  const detail = element('article', null, 'detail');
  const notes = element('div', null, 'notes');
  notes.append(element('h1', work.title),
    element('p', [work.year, work.type, work.location, work.studio, work.credits].filter(Boolean).join('\n')),
    element('p', work.description));
  const nav = element('nav');
  nav.append(link('index', 'index.html'));
  if (works.length > 1) {
    nav.append(link('previous', urlFor(works[(i + works.length - 1) % works.length])),
      link('next', urlFor(works[(i + 1) % works.length])));
  }
  notes.append(nav);
  const gallery = element('div');
  for (const item of work.images?.length ? work.images : [work.cover]) {
    const src = typeof item === 'string' ? item : item.src;
    const figure = element('figure');
    const full = link(null, src);
    full.target = '_blank';
    full.rel = 'noopener';
    const image = element('img');
    image.src = src;
    image.alt = item.alt || item.caption || work.title;
    image.loading = 'lazy';
    full.append(image);
    figure.append(full);
    if (item.caption) figure.append(element('figcaption', item.caption));
    gallery.append(figure);
  }
  detail.append(notes, gallery);
  main.append(detail);
}

async function start() {
  if (page === 'information') return;
  let works = offlineSamples;
  if (location.protocol !== 'file:') {
    const response = await fetch('projects.json', {cache:'no-cache'});
    if (!response.ok) throw Error('projects.json is missing');
    works = await response.json();
  }
  if (page === 'index') showIndex(works);
  else showProject(works);
}
start().catch(error => {
  main.textContent = 'check projects.json — ' + error.message;
});
