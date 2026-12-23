// Live Server and GitHub Pages read projects.json. Double-clicking uses this snapshot.
const offlineSamples = [
  {
    "id": "house-studies",
    "year": 2024,
    "title": "House Studies",
    "type": "Architecture",
    "cover": "images/house-studies/cover.jpg",
    "description": "From the Cornell Precollege Program: Intro to Architecture – A series of experimental iterations exploring various architectural elements.",
    "location": "",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "lava-pavilion",
    "year": 2025,
    "title": "Lava Pavilion",
    "type": "Architecture",
    "cover": "images/lava-pavilion/cover.jpg",
    "description": "Inspired by “Pahoehoe Lava,” a type of lava associated with smooth, gently unraveling surfaces that form a wave-like appearance. Its form is dictated by the combination of expansion, collision, and regroupment – the pavilion and landscaping borrow these qualities and reinterpret them into an experience intended for distanced viewing of volcanoes under shelter.",
    "location": "",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "forest-school",
    "year": 2026,
    "title": "Forest School",
    "type": "Architecture",
    "cover": "images/forest-school/cover.jpg",
    "description": "The Forest School is a pedagogy that revolves around nature: children learn and play in outdoor settings with minimal guidance from supervisors. In this project, trees become anchor points of movement, obstacles in which circulation must revolve around. In this manner, the walls of the school are guided by the trees’ placement, creating space by terraforming the site and separating private and public space. The system of walls exists under the presence of a roof that provides shelter. The roof hangs from the trees via tension cables, and therefore does not disrupt the school’s activity at the ground level.",
    "location": "",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "shotengai-reimagined",
    "year": 2026,
    "title": "Shotengai: Reimagined",
    "type": "Architecture",
    "cover": "images/shotengai-reimagined/cover.jpg",
    "description": "The Happy Road Shotengai is a lively arcade that emerged shortly after WW2. It provides the local community with restaurants, specialty shops, and other essential businesses. The project seeks to refurbish the Shotengai whilst maintaining what makes it such an essential part of its community using an organic network of timber cubes that create a secondary rooftop path.",
    "location": "Itabashi, Tokyo, Japan",
    "studio": "",
    "credits": "with Nour Khattab, Megan Salinas, Sidney Mauricio",
    "images": []
  },
  {
    "id": "whirl",
    "year": 2026,
    "title": "Whirl",
    "type": "Photography",
    "cover": "images/whirl/cover.jpg",
    "description": "",
    "location": "Kyoto, Japan",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "ship-curves",
    "year": 2026,
    "title": "Ship: Curves",
    "type": "Drawing",
    "cover": "images/ship-curves/cover.jpg",
    "description": "An analytical drawing of what curves guide the geometry of an eighteenth century naval ship's hull.",
    "location": "",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "furniture-blocks",
    "year": 2026,
    "title": "Furniture Blocks",
    "type": "Drawing",
    "cover": "images/furniture-blocks/cover.jpg",
    "description": "An abstraction exercise using profiles of the Wassily chair as its reference. Through a variety of transformations, an entirely new geometry is formed.",
    "location": "",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "casa-hueca",
    "year": 2026,
    "title": "Casa Hueca",
    "type": "Architecture",
    "cover": "images/casa-hueca/cover.jpg",
    "description": "The Hollow House explores the concept of inhabitable poche – the carving of space into mass that invites unusual relationships between the body of a building and the activities of users. The Casa Poli by Pezo Von Ellrichshausen distinguishes itself from ordinary layouts by cleverly situating circulation and domestic functions within the walls, which shelters open spaces of undefined uses. The Hollow House redefines and furthers this concept, exploring casting and subtraction as tools to define space itself. By designing not the building but the space held within, the project becomes wall and floor; seating and staircase; corridor and room.",
    "location": "Coliumo, Chile",
    "studio": "",
    "credits": "",
    "images": []
  },
  {
    "id": "itech-pavilion-2024-model",
    "year": 2026,
    "title": "ITECH Pavilion 2024: Model",
    "type": "Architecture",
    "cover": "images/itech-pavilion-2024-model/cover.jpg",
    "description": "The ITECH Research Pavilions are a series of experimental architectural works that explore the joint application of bio-based, climate-friendly materials and modern, technological manufacturing processes in order to create lightweight yet highly efficient structural systems. The recreated pavilion is from 2024, mimicking the appearance of a forest — canopy roof, semi-organic leg supports, and a branching system of fibre threads.",
    "location": "Stuttgart, Germany",
    "studio": "",
    "credits": "with Xiyan Sun, Conrad Gumanti",
    "images": []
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

const number = i => String(i + 1).padStart(2,'0');
function coverImage(img,work,linkEl){
  return new Promise(resolve=>{
    let fallback=false;
    img.onload=()=>resolve(true);
    img.onerror=()=>{
      if(fallback){img.remove();resolve(false);return}
      fallback=true;
      img.src='samples/'+work.id+'.jpg';
      if(linkEl) linkEl.href=img.src;
      img.onload=()=>{
        if(!document.querySelector('.sample-note')){
          document.body.append(element('small','prototype · sample imagery','sample-note'));
        }
        resolve(true);
      };
    };
    img.src=work.cover;
  });
}
function opening(rows, force=false){
  if(!force && (location.hash==='#index' || matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const layer = element('div',null,'intro');
  layer.setAttribute('aria-hidden','true');
  const frame = element('div',null,'frame');
  layer.append(frame);
  document.body.append(layer);
  let timer, closed=false;
  function close(){
    closed=true;
    clearTimeout(timer);
    document.removeEventListener('keydown',close);
    layer.remove();
  }
  layer.onclick=close;
  document.addEventListener('keydown',close);

  const ready=[];
  const loads=rows.map(async (img,i)=>{
    if(await img.loaded) ready.push({img,i})
  });
  Promise.race([Promise.all(loads),new Promise(resolve=>setTimeout(resolve,3500))]).then(()=>{
    if(closed || !ready.length) return close();
    for(let j=ready.length-1;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));
      [ready[j],ready[k]]=[ready[k],ready[j]];
    }
    const durations=[200,210,225,250,285,330,390,470,650];
    const total=Math.min(9,ready.length);
    function show(n){
      if(n===total){
        layer.classList.add('out');
        timer=setTimeout(close,600);
        return;
      }
      const {img,i}=ready[n];
      const shot=img.cloneNode();
      shot.className='';
      frame.textContent=''; frame.append(shot,element('span',number(i)));
      timer=setTimeout(()=>show(n+1),durations[total===1?8:Math.round(8*n/(total-1))]);
    }
    show(0);
  });
}

function showIndex(works) {
  const previews=[];
  const index = element('section', null, 'index');
  index.setAttribute('aria-label', 'portfolio');
  for (const [i,work] of works.entries()) {
    const row = link(null, urlFor(work));
    row.className = 'entry';
    for (const value of [number(i),work.year, work.title, work.type]) {
      row.append(element('span', value));
    }
    // Keep one loaded image per row. Hover changes visibility only.
    const preview = element('img', null, 'preview');
    preview.alt = '';
    preview.loading = 'eager';
    preview.loaded=coverImage(preview,work);
    row.onmouseenter=()=>row.classList.add('mouse');
    row.onmouseleave=()=>row.classList.remove('mouse');
    previews.push(preview);
    row.append(preview);
    index.append(row);
  }
  main.append(index);
  function begin(force){
    if(document.hidden){
      document.addEventListener('visibilitychange',()=>begin(force),{once:true});
    }else opening(previews,force);
  }
  begin(false);
}

function showProject(works) {
  const id = new URLSearchParams(location.search).get('id');
  const i = works.findIndex(work => work.id === id);
  if (i < 0) {
    main.append(link('project unavailable — back to portfolio', 'index.html#index'));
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
  nav.append(link('index', 'index.html#index'));
  if (works.length > 1) {
    nav.append(link('previous', urlFor(works[(i + works.length - 1) % works.length])),
      link('next', urlFor(works[(i + 1) % works.length])));
  }
  notes.append(nav);
  const gallery = element('div');
  for (const item of work.images && work.images.length ? work.images : [work.cover]) {
    const src = typeof item === 'string' ? item : item.src;
    const figure = element('figure');
    const full = link(null, src);
    full.target = '_blank';
    full.rel = 'noopener';
    const image = element('img');
    if(src===work.cover) coverImage(image,work,full).then(ok=>{if(!ok)figure.remove()});
    else {image.onerror=()=>figure.remove(); image.src=src;}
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
