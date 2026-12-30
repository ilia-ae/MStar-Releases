const viewer = document.querySelector('#viewer');
const download = document.querySelector('#download');
document.querySelectorAll('.window').forEach(button => {
  button.onclick = () => {
    const image = button.querySelector('img');
    Object.assign(viewer.querySelector('img'), {src: image.src, alt: image.alt});
    viewer.showModal();
  };
});
document.querySelectorAll('[href="#download"]').forEach(a => {
  a.onclick = e => { e.preventDefault(); download.showModal(); };
});
download.querySelector('a[href="#install"]').onclick = () => download.close();
for (const dialog of [viewer, download]) {
  dialog.onclick = e => {
    const b = dialog.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
  };
}
const tabs = document.querySelectorAll('[data-view]');
tabs.forEach(tab => {
  tab.onclick = () => {
    tabs.forEach(button => {
      button.setAttribute('aria-pressed', button === tab);
      document.querySelector('#shot-' + button.dataset.view).hidden = button !== tab;
    });
  };
});
document.querySelectorAll('.langs a').forEach(a => {
  a.onclick = () => { a.hash = location.hash; };
});

// A static field of fine fibre paths. Redraw only when its size changes.
const canvas = document.querySelector('canvas');
function draw() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const d = Math.min(devicePixelRatio, 2);
  canvas.width = w*d; canvas.height = h*d;
  const ctx = canvas.getContext('2d');
  ctx.scale(d,d);
  let seed = 713;
  const rand = () => (seed = seed*16807 % 2147483647)/2147483647;
  const compact = w <= 850;
  for(let i=0;i<w*h/2700;i++){
    const x = rand()*w, y = rand()*h, r = rand()**4*1.15+.34;
    ctx.fillStyle = 'rgba(181,228,252,' + (rand()*.62+.12) + ')';
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    if(r>1.3 && (x>w*.46 || y>h*.74)){
      ctx.fillRect(x-4,y-.35,8,.7); ctx.fillRect(x-.35,y-4,.7,8);
    }
  }
  const gradient = ctx.createLinearGradient(0,0,w,0);
  ['#33e6d5','#46c7ef','#408afa','#8175ff','#bf83ff'].forEach((c,i)=>gradient.addColorStop(i/4,c));
  ctx.strokeStyle = gradient;
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<88;i++){
    const t=i/88;
    ctx.beginPath();
    ctx.moveTo(-2,h*(.66+t*.29));
    ctx.bezierCurveTo(w*.20,h*(1.07-t*.22),w*.43,h*(.81+t*.24),w*.66,h*(.48+t*.25));
    ctx.bezierCurveTo(w*.83,h*(.20+t*.47),w*.90,h*(.38+t*.21),w+2,h*(.10+t*.58));
    ctx.lineWidth= i%12===0?1.1:.65;
    ctx.globalAlpha=(i%12===0?.47:.2)*(compact?.53:1);
    ctx.stroke();
    if(i%4===0){
      ctx.lineWidth=16;ctx.globalAlpha=.022;ctx.stroke();
    }
  }
}
new ResizeObserver(draw).observe(canvas);

const manualUpdate = document.querySelector('#manual-update');
function revealInstructions() {
  if (location.hash === '#manual-update') manualUpdate.open = true;
}
window.addEventListener('hashchange', revealInstructions);
document.querySelector('aside a').addEventListener('click', () => { manualUpdate.open = true; });
revealInstructions();
