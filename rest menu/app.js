/* Data: Wikimedia Commons direct file URLs via Special:FilePath (width hints) */
const DISHES = [
  // Starters
  {id:'samosa', name:'Punjabi Samosa', desc:'Crispy pastry with spiced potato & peas', price:30, veg:true, category:'Starters', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Samosa%201.jpg?width=1200'},
  {id:'paneer-tikka', name:'Paneer Tikka', desc:'Smoky cottage cheese, peppers, mint chutney', price:180, veg:true, category:'Starters', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Paneer%20tikka.jpg?width=1200'},

  // Mains
  {id:'masala-dosa', name:'Masala Dosa', desc:'Crispy rice crepe with potato masala & chutneys', price:120, veg:true, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Masala%20dosa%20(96279).jpg?width=1200'},
  {id:'idli-sambar', name:'Idli Sambar', desc:'Steamed rice cakes with lentil stew', price:80, veg:true, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Idli%20Sambar.JPG?width=1200'},
  {id:'paneer-butter', name:'Paneer Butter Masala', desc:'Creamy tomato gravy, soft paneer cubes', price:220, veg:true, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Paneer%20Butter%20Masala.jpg?width=1200'},
  {id:'dal-tadka', name:'Dal Tadka', desc:'Yellow lentils tempered with ghee & spices', price:140, veg:true, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Dal%20tadka%20and%20naan.jpg?width=1200'},
  {id:'veg-pulao', name:'Veg Pulao', desc:'Aromatic basmati with veggies & whole spices', price:160, veg:true, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Veg%20Rice%20Pulao.jpg?width=1200'},
  {id:'chicken-biryani', name:'Chicken Biryani', desc:'Hyderabadi style layered rice & chicken', price:260, veg:false, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken%20Biryani.jpg?width=1200'},
  {id:'mutton-rogan', name:'Mutton Rogan Josh', desc:'Kashmiri red gravy, tender mutton', price:340, veg:false, category:'Mains', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Rogan%20Josh.JPG?width=1200'},

  // Breads
  {id:'butter-naan', name:'Butter Naan', desc:'Soft tandoor-baked leavened bread', price:40, veg:true, category:'Breads', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Butter%20naan%205.jpg?width=1200'},
  {id:'garlic-naan', name:'Garlic Naan', desc:'Naan topped with garlic & coriander', price:60, veg:true, category:'Breads', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Butter%20Garlic%20Naan.jpg?width=1200'},

  // Desserts
  {id:'gulab-jamun', name:'Gulab Jamun', desc:'Milk-solid dumplings in rose syrup', price:110, veg:true, category:'Desserts', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab%20Jamun.jpg?width=1200'},
  {id:'rasmalai', name:'Rasmalai', desc:'Cottage cheese patties in saffron milk', price:140, veg:true, category:'Desserts', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Rasmalai-%20Indian%20dessert.JPG?width=1200'},
  {id:'jalebi', name:'Jalebi', desc:'Crisp saffron syrup coils', price:90, veg:true, category:'Desserts', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Jalebi%20-%20Closeup%20View%20of%20Jalebis.JPG?width=1200'},

  // Beverages
  {id:'masala-chai', name:'Masala Chai', desc:'Spiced milk tea, kadak', price:25, veg:true, category:'Beverages', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Masala%20Chai.JPG?width=1200'},
  {id:'lassi', name:'Sweet Lassi', desc:'Chilled sweet yogurt drink', price:70, veg:true, category:'Beverages', img:'https://commons.wikimedia.org/wiki/Special:FilePath/Cool%20Lassi.jpg?width=1200'},
];

/* Helpers */
const el = (tag, attrs={}, html="") => {
  const n = document.createElement(tag);
  for(const [k,v] of Object.entries(attrs)){
    if(k==="dataset"){ for(const [dk,dv] of Object.entries(v)){ n.dataset[dk]=dv } }
    else if(k==="class"){ n.className=v }
    else if(k.startsWith("on") && typeof v==="function"){ n.addEventListener(k.slice(2), v) }
    else { n.setAttribute(k, v) }
  }
  if(html) n.innerHTML = html;
  return n;
};
const rupee = v => `₹${v}`;

/* Inline SVG data URI placeholder (used on error) */
const FALLBACK_SVG = encodeURI(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#232a4d"/><stop offset="1" stop-color="#1a2040"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <g fill="#ffffff" opacity="0.65">
      <circle cx="120" cy="120" r="40"/><circle cx="200" cy="180" r="18"/>
      <rect x="560" y="120" width="160" height="18" rx="9"/><rect x="560" y="160" width="120" height="18" rx="9"/>
    </g>
  </svg>
`);
const FALLBACK_URL = `data:image/svg+xml;utf8,${FALLBACK_SVG}`;

/* Render */
const menu = document.getElementById('menu');
const empty = document.getElementById('empty');
let state = { q:"", cat:"All", vegOnly:false };

/* Lazy image loader: marks ready on load, handles error to fallback */
function buildMedia(d){
  const wrap = el('div', {class:'media'});
  const skel = el('div', {class:'skeleton', 'aria-hidden':'true'});
  const img = el('img', {
    alt: d.name,
    loading: 'lazy',
    decoding: 'async',
    width: '800', height: '500',
    src: d.img
  });
  img.addEventListener('load', ()=>{ img.classList.add('ready'); skel.remove(); });
  img.addEventListener('error', ()=>{
    img.src = FALLBACK_URL; img.alt = d.name + ' (image not found)'; img.classList.add('ready'); skel.remove();
  });
  wrap.append(img, skel);
  return wrap;
}

function card(d){
  const c = el('article', {class:'card', role:'article', dataset:{veg: d.veg?'1':'0', cat:d.category}});
  const media = buildMedia(d);
  const body = el('div', {class:'body'});
  const title = el('h3', {class:'title'}, d.name);
  const desc = el('p', {class:'desc'}, d.desc);
  const row = el('div', {class:'row'});
  const price = el('div', {class:'price'}, rupee(d.price));
  const veg = el('div', {class:'veg-dot', 'aria-label': d.veg?'Vegetarian':'Non-vegetarian', dataset:{nv: d.veg? 'false':'true'}}, '<i></i>');
  row.append(price, veg);
  body.append(title, desc, row);

  const foot = el('div', {class:'foot'});
  const cat = el('span', {class:'tag'}, d.category);
  const btn = el('button', {class:'btn', type:'button', 'aria-label':`Add ${d.name}`}, 'Add');
  const more = el('button', {class:'btn secondary', type:'button'}, 'Details');
  btn.addEventListener('click', () => pulse(c));
  more.addEventListener('click', () => alert(`${d.name}\n\n${d.desc}\n\nPrice: ${rupee(d.price)}\nCategory: ${d.category}${d.veg?'\nVeg ✓':'\nNon-veg ✗'}`));
  foot.append(cat, el('div'), btn, more);

  c.append(media, body, foot);
  return c;
}

function pulse(node){
  node.animate([
    { transform:'scale(1)', boxShadow:'var(--shadow)' },
    { transform:'scale(1.02)', boxShadow:'0 16px 40px rgba(123,102,255,0.35)' },
    { transform:'scale(1)', boxShadow:'var(--shadow)' },
  ], { duration:350, easing:'ease-out' });
}

function matches(d){
  const q = state.q.trim().toLowerCase();
  const qOk = !q || (d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q) || d.category.toLowerCase().includes(q));
  const cOk = state.cat==="All" || d.category===state.cat;
  const vOk = !state.vegOnly || d.veg;
  return qOk && cOk && vOk;
}

function render(){
  menu.innerHTML = '';
  const items = DISHES.filter(matches);
  items.forEach(d => menu.append( card(d) ));
  empty.hidden = items.length>0;
}

/* Interactions */
const q = document.getElementById('q');
q.addEventListener('input', e => { state.q = e.target.value; render(); });

const chips = [...document.querySelectorAll('.chip')];
chips.forEach(ch => ch.addEventListener('click', () => {
  chips.forEach(x => x.dataset.active = 'false');
  ch.dataset.active = 'true';
  state.cat = ch.dataset.cat;
  render();
}));

const vegOnly = document.getElementById('vegOnly');
vegOnly.addEventListener('click', () => {
  const on = vegOnly.getAttribute('data-on')==='true';
  vegOnly.setAttribute('data-on', String(!on));
  vegOnly.setAttribute('aria-checked', String(!on));
  state.vegOnly = !on;
  render();
});

/* Init */
render();
