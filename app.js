
/* Menu */
const trigger = () => document.getElementById('menu');
function toggleMenu(){ const m=document.getElementById('menu'); if(m) m.classList.toggle('open'); }
function closeMenu(){ const m=document.getElementById('menu'); if(m) m.classList.remove('open'); }
function toggleSub(id){ const s=document.getElementById(id); if(s) s.classList.toggle('open'); }
document.addEventListener('click', (e)=>{
  const m=document.getElementById('menu');
  if(!m) return;
  const withinMenu = m.contains(e.target);
  const isTrigger = e.target.closest('.menu-trigger');
  if(!withinMenu && !isTrigger) closeMenu();
});

/* Simple validators */
export function validate(form){
  let ok=true;
  form.querySelectorAll('[data-required]').forEach(el=>{
    const err = el.parentElement.querySelector('.error');
    if(!el.value.trim()){ ok=false; if(err){err.style.display='block'; err.textContent='Este campo es obligatorio';} }
    else if(el.type==='email' && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/.test(el.value)){ ok=false; if(err){err.style.display='block'; err.textContent='Correo no válido';} }
    else if(err){ err.style.display='none'; }
  });
  return ok;
}

/* LocalStorage helpers */
export const store = {
  get(k, fallback){ try{ return JSON.parse(localStorage.getItem(k)) ?? fallback; }catch{ return fallback; } },
  set(k,v){ localStorage.setItem(k, JSON.stringify(v)); }
};

/* Calendar mini */
export function renderCalendar(el, y, m, dates=[]){
  // el: container, y: year, m: month 0-11
  const first = new Date(y,m,1);
  const last = new Date(y,m+1,0);
  const startW = (first.getDay()+6)%7;
  const days = last.getDate();
  const head = document.createElement('div');
  head.style.display='flex'; head.style.justifyContent='space-between'; head.style.alignItems='center';
  head.innerHTML = \`
    <button class="icon-btn" id="calPrev">⟵</button>
    <h3 style="margin:6px 0">\${first.toLocaleString('es', {month:'long'})} \${y}</h3>
    <button class="icon-btn" id="calNext">⟶</button>\`;
  const grid = document.createElement('div');
  grid.style.display='grid'; grid.style.gridTemplateColumns='repeat(7,1fr)'; grid.style.gap='6px';
  const wk = ['L','M','X','J','V','S','D'];
  wk.forEach(w=>{ const c=document.createElement('div'); c.style.fontWeight='800'; c.textContent=w; grid.appendChild(c); });
  for(let i=0;i<startW;i++){ grid.appendChild(document.createElement('div')); }
  for(let d=1; d<=days; d++){
    const cell = document.createElement('button');
    cell.className='btn'; cell.style.background='#fff'; cell.style.color='var(--text)'; cell.style.border='1px solid #e7f5e3';
    cell.textContent=d;
    const f = \`\${y}-\${String(m+1).padStart(2,'0')}-\${String(d).padStart(2,'0')}\`;
    if(dates.includes(f)){ cell.style.background='var(--verde-claro)'; }
    cell.dataset.date=f;
    grid.appendChild(cell);
  }
  el.innerHTML=''; el.appendChild(head); el.appendChild(grid);
  return {
    prevBtn: head.querySelector('#calPrev'),
    nextBtn: head.querySelector('#calNext'),
    onDateClick: (fn)=> grid.addEventListener('click', (e)=>{
      const b = e.target.closest('button[data-date]'); if(!b) return; fn(b.dataset.date);
    })
  }
}
