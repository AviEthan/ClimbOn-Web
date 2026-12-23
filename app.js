const $ = id => document.getElementById(id);
const nav = $('nav'), menu = $('menu'), lang = $('lang');
const texts = [...document.querySelectorAll('[data-en]')].map(e => [e,e.textContent,e.dataset.en]);
let english = new URLSearchParams(location.search).get('lang') === 'en';
function openMenu(show){
  nav.classList.toggle('open', show);
  menu.setAttribute('aria-expanded',String(show));
}
menu.onclick = () => openMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) openMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')){openMenu(false);menu.focus();} });
function showMap(id){
  document.querySelectorAll('[data-map]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.map===id)));
  const img=$('screen');
  img.src = id === 'topo' ? 'assets/topo.webp' : 'assets/aerial.webp';
  img.alt = english ? 'Mount Hakkoda '+(id==='topo'?'terrain':'aerial')+' map with elevation profile' : '八甲田山の'+(id==='topo'?'地形図':'航空写真')+'と高度グラフ';
}
document.querySelectorAll('[data-map]').forEach(b => b.onclick=()=>showMap(b.dataset.map));
function render(){
  document.documentElement.lang=english?'en':'ja';
  document.title=english?'ClimbOn | Hiking maps & GPS for iPhone':'ClimbOn | 登山地図・GPS記録アプリ for iPhone';
  texts.forEach(([e,ja,en])=>e.textContent=english?en:ja);
  lang.querySelector('span').textContent=english?'日本語':'EN';
  lang.setAttribute('aria-label',english?'日本語に切り替え':'Switch to English');
  menu.setAttribute('aria-label',english?'Menu':'メニュー');
  document.querySelectorAll('[data-url]').forEach(a=>a.href=english?a.dataset.url:a.dataset.ja);
  showMap(document.querySelector('[data-map][aria-pressed=true]').dataset.map);
}
lang.onclick=()=>{english=!english;render()};
render();
