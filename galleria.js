'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const byId = id => opere.find(item => item.id === id);
const media = (art, small = false) => (small ? 'anteprime-' : 'opere-') + art.file;

const menu = $('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.masthead')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
const links = $$('nav a');
function activeLink() {
  const end = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const active = end ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= innerHeight * .35).at(-1) || links[0];
  links.forEach(a => a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll', activeLink, {passive:true});
activeLink();

// The viewport frames only the painted surface, preserving the photograph.
function frame(art, full = false, small = true) {
  const [x,y,r,b] = full ? [0,0,art.w,art.h] : art.bordi;
  const viewport = document.createElement('span');
  viewport.className = 'frame';
  viewport.style.aspectRatio = (r - x) + ' / ' + (b - y);
  const img = new Image(art.w, art.h);
  img.alt = art.alt;
  img.draggable = false;
  img.decoding = 'async';
  img.loading = small ? 'lazy' : 'eager';
  img.style.cssText = 'width:' + art.w * 100/(r-x) + '%;left:' + (-x*100/(r-x)) + '%;top:' + (-y*100/(b-y)) + '%';
  img.src = media(art, small);
  viewport.append(img);
  return viewport;
}
function swipe(area, onChange, enabled = ()=>true) {
  let start;
  let lastSwipe = -Infinity;
  area.addEventListener('touchstart', event => {
    start = enabled() && event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  area.addEventListener('touchend', event => {
    if (!start || !enabled() || event.touches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.clientX, dy = touch.clientY - start.clientY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      lastSwipe = performance.now();
      onChange(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive:true});
  area.addEventListener('click', e => {
    if (performance.now() - lastSwipe < 380) e.stopImmediatePropagation();
  }, true);
}

const featured = [21,33,1,6].map(byId);
const pigments = ['#165e5d','#3867a7','#cf743b','#8974a4'];
let current = 0;
const cover = $('.cover');
function selectCover(i) {
  current = (i + featured.length) % featured.length;
  const art = featured[current];
  const img = cover.querySelector('img');
  img.alt = art.alt;
  img.src = media(art);
  img.style.objectPosition = ['50% 96%','50% 52%','50% 69%','50% 30%'][current];
  cover.setAttribute('aria-label', 'Apri l’opera «' + art.titolo + '»');
  $$('.pigments button').forEach((btn, j) => btn.setAttribute('aria-pressed',String(j===current)));
  $('#nome-copertina').textContent = art.titolo;
}
featured.forEach((art,i) => {
  const btn = document.createElement('button');
  btn.title = art.titolo;
  btn.setAttribute('aria-label','In copertina: ' + art.titolo);
  btn.style.setProperty('--tint', pigments[i]);
  btn.style.setProperty('--turn', i * 69 + 'deg');
  btn.onclick = () => selectCover(i);
  $('.pigments').append(btn);
});
selectCover(0);
swipe(cover, step => selectCover(current + step));
cover.onclick = () => openArt(featured[current], featured);
$('.detail').append(frame(byId(35)));
$('.detail').onclick = () => openArt(byId(35), opere);

const pageSize = 9;
let selection = opere;
const grid = $('#raccolta');
const showMore = $('#mostra');
let visible = 0;
function layout() {
  const pieces = $$('.piece');
  const heights = pieces.map(piece => Math.ceil(piece.getBoundingClientRect().height));
  pieces.forEach((piece,i) => { piece.style.gridRowEnd = 'span ' + heights[i]; });
}
let prevWidth = 0;
const observer = new ResizeObserver(entries => {
  const width = entries[0].contentRect.width;
  if (width > 0 && width !== prevWidth) {
    prevWidth = width;
    layout();
  }
});
observer.observe(grid);
function showPage(moveFocus = false) {
  const next = selection.slice(visible, visible+pageSize);
  const fragment = document.createDocumentFragment();
  for (const art of next) {
    const piece = document.createElement('button');
    piece.className = 'piece';
    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = art.titolo;
    piece.append(frame(art),title);
    piece.onclick = () => openArt(art,selection);
    fragment.append(piece);
  }
  const first = fragment.firstChild;
  visible += next.length;
  grid.append(fragment);
  layout();
  showMore.parentElement.hidden = visible >= selection.length;
  $('#risultati').textContent = 'In mostra ' + visible + ' opere su ' + selection.length;
  if (moveFocus && first) {
    first.focus({preventScroll:true});
    first.scrollIntoView({block:'start'});
  }
}
showMore.onclick = () => showPage(true);
for(const category of ['Tutte','Paesaggi','Acque','Borghi e città','Fiori','Studi']) {
  const filter = document.createElement('button');
  filter.textContent = category;
  filter.setAttribute('aria-controls','raccolta');
  filter.setAttribute('aria-pressed',String(category==='Tutte'));
  filter.onclick = () => {
    $$('.filters button').forEach(btn => btn.setAttribute('aria-pressed',String(btn===filter)));
    selection = category==='Tutte' ? opere : opere.filter(art => art.categoria === category);
    visible = 0;
    grid.replaceChildren();
    showPage();
    activeLink();
  };
  $('.filters').append(filter);
}
showPage();
document.fonts.ready.then(layout);

const dialog = $('#visore');
const painting = $('#dipinto');
const stage = $('.stage');
const zoom = $('#zoom');
const sheet = $('#foglio');
let collection, index, enlarged = false, whole = false;
function fit() {
  const art = collection[index];
  const [l,t,r,b] = whole ? [0,0,art.w,art.h] : art.bordi;
  const ratio = (r-l)/(b-t);
  const width = Math.min(stage.clientWidth - innerWidth*.08, (stage.clientHeight-2)*ratio);
  const size = enlarged ? Math.max(width*2.15, Math.min(1.6*innerWidth,r-l)) : width;
  painting.style.width = Math.floor(size) + 'px';
}
function setZoom(next,x = .5,y = .5) {
  enlarged = next;
  dialog.classList.toggle('enlarged',next);
  zoom.setAttribute('aria-label',next?'Riduci':'Ingrandisci');
  zoom.setAttribute('aria-pressed',String(next));
  zoom.querySelector('use').setAttribute('href',next?'#riduci':'#lente');
  fit();
  stage.scrollLeft = next ? x*stage.scrollWidth - stage.clientWidth/2 : 0;
  stage.scrollTop = next ? y*stage.scrollHeight - stage.clientHeight/2 : 0;
}
function renderArt() {
  const art = collection[index];
  $('#nome-opera').textContent = art.titolo;
  $('#tecnica').textContent = 'Acquerello su carta · C. Pasqui';
  $('#indice').textContent = (index+1) + ' / ' + collection.length;
  sheet.setAttribute('aria-pressed', String(whole));
  sheet.textContent = whole ? 'Solo il dipinto' : 'Mostra il foglio';
  painting.replaceChildren(frame(art,whole,false));
  setZoom(false);
}
function openArt(art, list) {
  collection = list;
  index = list.indexOf(art);
  whole = false;
  dialog.showModal();
  renderArt();
}
function browse(dir) {
  index = (index + dir + collection.length) % collection.length;
  renderArt();
}
$('#chiudi-opera').onclick = () => dialog.close();
$('#precedente').onclick = () => browse(-1);
$('#successiva').onclick = () => browse(1);
sheet.onclick = () => { whole = !whole; renderArt(); };
zoom.onclick = () => setZoom(!enlarged);
stage.onclick = e => {
  if (!painting.contains(e.target)) { if(enlarged) setZoom(false); else dialog.close(); return; }
  const box = painting.getBoundingClientRect();
  setZoom(!enlarged,(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
};
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    browse(e.key === 'ArrowLeft' ? -1 : 1);
  }
});
swipe(stage,browse,()=>!enlarged);
window.addEventListener('resize',()=>{ if (dialog.open) fit(); layout(); });
