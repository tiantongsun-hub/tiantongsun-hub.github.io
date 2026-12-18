// Closed form for the orthonormal, two-coordinate example in demo.py.
function screenExample(x, y) {
  const updates = [[4,3,7], [x,y,7], [40,40,0], [4,3,6], [4,3,8]];
  const rows = updates.map(([x,y,z],id) => {
    const px = Math.max(0,x), py = Math.max(0,y);
    const r2 = (x-px)**2 + (y-py)**2, n2 = x*x + y*y;
    return {id,x,y,z,px,py,r2,n2,mass:px+py,score:r2/Math.max(n2,1e-10),status:'Retain'};
  });
  const cutoff = 2.5 * rows.map(r=>r.mass).sort((a,b)=>a-b)[2];
  const heavy = rows.filter(r=>r.mass>cutoff).sort((a,b)=>b.mass-a.mass).slice(0,2);
  for (const row of heavy) row.status = 'Scale';
  const rest = rows.filter(r=>r.status==='Retain').sort((a,b)=>b.score-a.score || a.id-b.id);
  for (const row of rest.slice(0,2-heavy.length)) row.status = 'Direction';
  const keep = rows.filter(r=>r.status==='Retain');
  const step = keep.some(r=>r.mass===0) ? null :
    ['x','y','z'].map(k=>keep.reduce((s,r)=>s+r[k],0)/keep.length);
  return {rows,cutoff,step};
}

function initExample() {
  const $ = id=>document.getElementById(id);
  const xInput=$('x'), yInput=$('y'), plane=$('plane');
  const cases={flip:[4,-3],double:[8,6],triple:[12,9]};
  const fmt = n=>String(+n.toFixed(3)).replace('-','−');
  const pair = (x,y)=>'('+fmt(x)+', '+fmt(y)+')';
  const attr = (id,o)=>Object.entries(o).forEach(([key,v])=>$(id).setAttribute(key,v));
  const controls = document.querySelectorAll('[data-case]');
  const blue='#19599d', rust='#a64018', teal='#006e60';
  const url=new URLSearchParams(location.search);
  for (const input of [xInput,yInput]) {
    const n=url.get(input.id);
    if(n && +n>=+input.min && +n<=+input.max && Number.isInteger(+n*2)) input.value=+n;
  }
  function savePoint() {
    if(location.protocol==='file:') return;
    history.replaceState(null,'','?x='+xInput.value+'&y='+yInput.value+'#demo');
  }

  function draw() {
    const x=+xInput.value, y=+yInput.value;
    const {rows,cutoff,step}=screenExample(x,y), b=rows[1];
    const active=Object.keys(cases).find(key=>cases[key][0]===x && cases[key][1]===y);
    controls.forEach(el=>el.setAttribute('aria-pressed',el.dataset.case===active));

    const cx=116+17*x, cy=204-17*y, fx=116+17*b.px, fy=204-17*b.py;
    const color=b.status==='Retain'?teal:rust;
    attr('moving',{d:'M116 204L'+cx+' '+cy,stroke:color});
    attr('residual',{d:'M'+fx+' '+fy+'L'+cx+' '+cy});
    attr('foot',{cx:fx,cy:fy,visibility:b.r2?'visible':'hidden'});
    for (const id of ['halo','dot']) attr(id,{cx,cy,fill:color});
    const same=x===4 && y===3;
    const near=Math.abs(cx-184)<45 && Math.abs(cy-153)<43;
    const rightOfA=cx>=184;
    attr('fixed-label',{x:rightOfA?162:195,y:140,visibility:same?'hidden':'visible'});
    const labelX=near?(rightOfA?Math.max(200,cx+12):Math.min(157,cx-23)):cx>359?cx-14:cx+14;
    const labelY=near?cy+23:cy<67?cy+24:cy-12;
    attr('drag-label',{x:labelX,y:labelY,fill:color,
      'text-anchor':cx>359?'end':'start'});
    $('drag-label').textContent=same?'A = B':'B';
    $('coords').textContent='B = '+pair(x,y);
    $('coords').style.color=color;
    $('plot-desc').textContent='A is fixed at (4, 3). B is at '+pair(x,y)+' and projects to '+pair(b.px,b.py)+'.';
    $('mass').textContent=fmt(b.mass);
    $('score').textContent=b.score>0 && b.score<.001?'<0.001':fmt(b.score);
    $('mass-bar').style.width=(100*b.mass/26)+'%';
    $('mass-bar').style.backgroundColor=b.mass>cutoff?rust:blue;
    $('score-bar').style.width=(100*b.score)+'%';
    $('score-bar').style.backgroundColor=b.score>0?rust:blue;
    $('outcome').style.borderColor=color;
    $('verdict').style.color=color;
    let title, explanation;
    if (b.status==='Scale') {
      title='A stays. B is rejected by scale.';
      explanation='B’s mass of '+fmt(b.mass)+' exceeds '+cutoff+' even though its cone score is zero. Both rejection slots go to high-mass updates.';
    } else if (b.status==='Direction') {
      title='A stays. B is rejected by direction.';
      explanation=(b.n2===25?'Both lengths are 5. ':'')+'B projects to '+pair(b.px,b.py)+'. Its cone score is '+fmt(b.r2)+' / '+fmt(b.n2)+(b.score===+b.score.toFixed(3)?' = ':' ≈ ')+fmt(b.score)+'.';
    } else if (!step) {
      title='The server skips this round';
      explanation='B has zero mass. All remaining scores tie, so the example removes A. The server cannot normalize B’s coefficients.';
    } else {
      title='B stays. A is dropped on a tie.';
      explanation='B’s mass is '+fmt(b.mass)+(b.mass===cutoff?', exactly at the cutoff.':', below '+cutoff+'.')+' Four scores tie at zero. The last rejection goes to A by index.';
    }
    $('verdict').textContent=title;
    $('why').textContent=explanation;
    $('clients').innerHTML=rows.map(r=>'<tr'+(r.id===1?' class="ours"':'')+'><th scope="row">'+
      ['0 · A','1 · B','2','3','4'][r.id]+'</th><td>('+[r.x,r.y,r.z].map(fmt).join(', ')+')</td><td>'+
      fmt(r.mass)+'</td><td>'+fmt(r.score)+'</td><td>'+(r.status==='Retain'?'Retain':'Drop · '+r.status)+'</td></tr>').join('');
    $('aggregate').textContent=step?'The retained updates average to ('+step.map(fmt).join(', ')+').':'A retained update has zero fitted mass. The server returns a zero step.';
  }
  function move(x,y) {
    xInput.value=Math.round(2*x)/2;
    yInput.value=Math.round(2*y)/2;
    draw();
  }
  function locate(event) {
    const matrix=plane.getScreenCTM();
    if (!matrix) return;
    const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
    move((p.x-116)/17,(204-p.y)/17);
  }
  plane.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0) return;
    plane.setPointerCapture(event.pointerId);
    locate(event);
  });
  plane.addEventListener('pointermove',event=>{
    if (event.isPrimary && plane.hasPointerCapture(event.pointerId)) locate(event);
  });
  plane.addEventListener('lostpointercapture',savePoint);
  controls.forEach(el=>el.addEventListener('click',()=>{move(...cases[el.dataset.case]);savePoint()}));
  $('reset').addEventListener('click',()=>{move(...cases.flip);savePoint()});
  for (const input of [xInput,yInput]) {
    input.addEventListener('input',draw);
    input.addEventListener('change',savePoint);
  }
  draw();
}
initExample();
