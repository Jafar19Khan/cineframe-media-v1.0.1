
function escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CFG={contact:'#contact'}; // Enquire button link: put your email / WhatsApp / contact page here, e.g. 'mailto:you@site.com'
const COLS=[{"name": "Logo & Branding", "items": [{"t": "Your brand deserves to shine", "u": "../assets/wall/wall-01.webp"}, {"t": "5 signs you need a new logo", "u": "../assets/wall/wall-02.webp"}, {"t": "Custom logo design", "u": "../assets/wall/wall-03.webp"}, {"t": "Negative space logos", "u": "../assets/wall/wall-04.webp"}, {"t": "Branding ideas", "u": "../assets/wall/wall-05.webp"}, {"t": "Everyone looks the same", "u": "../assets/wall/wall-06.webp"}, {"t": "Be seen everywhere", "u": "../assets/wall/wall-07.webp"}, {"t": "Being online is easy", "u": "../assets/wall/wall-08.webp"}]}, {"name": "Video & Photography", "items": [{"t": "Multimedia & video production", "u": "../assets/wall/wall-09.webp"}, {"t": "Video editing for YouTube", "u": "../assets/wall/wall-10.webp"}, {"t": "Video editing ad", "u": "../assets/wall/wall-11.webp"}, {"t": "Video editor", "u": "../assets/wall/wall-12.webp"}, {"t": "Photography & videography", "u": "../assets/wall/wall-13.webp"}, {"t": "Pro photo & video", "u": "../assets/wall/wall-14.webp"}, {"t": "Model & product shoots", "u": "../assets/wall/wall-15.webp"}, {"t": "Photographer flyer", "u": "../assets/wall/wall-16.webp"}, {"t": "The capture", "u": "../assets/wall/wall-17.webp"}]}, {"name": "Website Design", "items": [{"t": "Digital marketing & web dev", "u": "../assets/wall/wall-18.webp"}, {"t": "Web3 agency landing page", "u": "../assets/wall/wall-19.webp"}, {"t": "Landing hero UI", "u": "../assets/wall/wall-20.webp"}, {"t": "A website that represents you", "u": "../assets/wall/wall-21.webp"}, {"t": "Business website template", "u": "../assets/wall/wall-22.webp"}]}, {"name": "Data & Analytics", "items": [{"t": "Analytics & insights", "u": "../assets/wall/wall-23.webp"}, {"t": "Analyst vs business analyst", "u": "../assets/wall/wall-24.webp"}, {"t": "Turn data into decisions", "u": "../assets/wall/wall-25.webp"}, {"t": "Power BI", "u": "../assets/wall/wall-26.webp"}, {"t": "One smart business call hub", "u": "../assets/wall/wall-27.webp"}]}, {"name": "Poster Design", "items": [{"t": "Poster one", "u": "../assets/wall/wall-28.webp"}, {"t": "Poster two", "u": "../assets/wall/wall-29.webp"}, {"t": "Poster three", "u": "../assets/wall/wall-30.webp"}, {"t": "Poster four", "u": "../assets/wall/wall-31.webp"}, {"t": "Poster five", "u": "../assets/wall/wall-32.webp"}, {"t": "Cityscapes & typography", "u": "../assets/wall/wall-33.webp"}, {"t": "Hibernation", "u": "../assets/wall/wall-34.webp"}, {"t": "Daily motivation", "u": "../assets/wall/wall-35.webp"}]}, {"name": "Social Media", "items": [{"t": "Facebook post", "u": "../assets/wall/wall-36.webp"}, {"t": "Food poster", "u": "../assets/wall/wall-37.webp"}, {"t": "Marketing ki ninja technique", "u": "../assets/wall/wall-38.webp"}, {"t": "Social creative", "u": "../assets/wall/wall-39.webp"}, {"t": "New month flyer", "u": "../assets/wall/wall-40.webp"}, {"t": "Product poster", "u": "../assets/wall/wall-41.webp"}, {"t": "Portrait concept", "u": "../assets/wall/wall-42.webp"}, {"t": "Grill house campaign", "u": "../assets/wall/wall-43.webp"}]}];
const $=s=>document.querySelector(s),TAU=Math.PI*2;
$('#enq').href=CFG.contact;
document.querySelectorAll('.chips').forEach(g=>g.onclick=e=>{if(e.target.tagName=='BUTTON'){g.querySelectorAll('button').forEach(b=>b.classList.remove('on'));e.target.classList.add('on')}});
if(typeof THREE==='undefined'){
  const err=$('#err'); err.style.display='grid';
  err.innerHTML='<div class="cf-wall-fallback"><p>SELECTED WORK</p><h2>Explore the Gallery</h2><div class="cf-wall-fallback-grid"></div><small>Interactive 3D mode needs WebGL and a network connection to load Three.js.</small></div>';
  const grid=err.querySelector('.cf-wall-fallback-grid');
  COLS.forEach((col,ci)=>col.items.forEach((it,ii)=>{
    const card=document.createElement('button');card.className='cf-wall-fallback-card';
    card.innerHTML='<img alt=""><span></span>';
    card.querySelector('img').src=it.u;card.querySelector('span').textContent=it.t||col.name;
    card.addEventListener('click',()=>{
      const vw=$('#vw');$('#vm').src=it.u;$('#pt').textContent=it.t||col.name;
      $('#ps').textContent=col.name;$('#vp').textContent=DESC[col.name]||'Selected work from CINE FRAME MEDIA.';
      $('#vn').textContent=(ii+1)+' / '+col.items.length;vw.classList.add('on');
    });
    grid.appendChild(card);
  }));
}else{
const V3=THREE.Vector3,R=14,RC=7.4,CY=1.65,FY=2.25,AHEAD=.42;
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=THREE.sRGBEncoding;document.body.prepend(renderer.domElement);
const cv=renderer.domElement,scene=new THREE.Scene();scene.background=new THREE.Color(0x0b0b0d);scene.fog=new THREE.Fog(0x0b0b0d,11,36);
const cam=new THREE.PerspectiveCamera(50,1,.1,90);scene.add(new THREE.AmbientLight(0xffffff,.8));const dl=new THREE.DirectionalLight(0xffffff,.55);dl.position.set(-4,8,6);scene.add(dl);
function tex(c){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function grad(w,h,st,rad){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),g=rad?x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2):x.createLinearGradient(0,0,0,h);st.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,w,h);return tex(c)}
const wall=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,12,96,1,true),new THREE.MeshBasicMaterial({map:grad(4,256,[[0,'#26262a'],[.55,'#1a1a1e'],[.9,'#111115'],[1,'#09090b']]),side:THREE.BackSide}));wall.position.y=6;scene.add(wall);
const floor=new THREE.Mesh(new THREE.CircleGeometry(R+.3,96),new THREE.MeshBasicMaterial({map:grad(512,512,[[0,'#bdbdba'],[.5,'#cfcfcc'],[.8,'#dedddb'],[1,'#e8e8e6']],1)}));floor.rotation.x=-Math.PI/2;scene.add(floor);
function niche(w,h){const u=150,pad=44,nw=w+.34,nh=h+.9,Wd=nw*u,Hd=nh*u,c=document.createElement('canvas');c.width=Math.ceil(Wd+pad*2);c.height=Math.ceil(Hd+pad*2);const x=c.getContext('2d'),r=Wd/2;
x.beginPath();x.moveTo(pad,pad+Hd);x.lineTo(pad,pad+r);x.arc(pad+r,pad+r,r,Math.PI,0);x.lineTo(pad+Wd,pad+Hd);x.closePath();
x.shadowColor='#fff';x.shadowBlur=34;const g=x.createLinearGradient(0,pad,0,pad+Hd);g.addColorStop(0,'#e3e3e0');g.addColorStop(.35,'#f1f1ef');g.addColorStop(1,'#fcfcfb');x.fillStyle=g;x.fill();x.shadowBlur=0;
x.save();x.clip();x.strokeStyle='rgba(0,0,0,.13)';x.lineWidth=16;x.stroke();x.restore();
const t=tex(c);t.userData={pw:c.width/u,ph:c.height/u};return t}
function cap(t,s){const c=document.createElement('canvas');c.width=420;c.height=130;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,420,130);x.fillStyle='#111';x.font='600 30px Newsreader,Georgia,serif';x.fillText(t.length>24?t.slice(0,23)+'…':t,16,52);x.fillStyle='#888';x.font='italic 24px Newsreader,Georgia,serif';x.fillText(s,16,94);return tex(c)}
const items=[],arts=[],slotCol=[];
function getFlat(){return COLS.flatMap(c=>c.items);}
let flat=getFlat();
const spanOf=it=>it.ar>1.2?2:1,total=flat.reduce((a,it)=>a+spanOf(it),0)+COLS.length,step=TAU/total,arc=step*(R-.1),side=new THREE.MeshBasicMaterial({color:0xf4f4f2});
function build(){let slot=0;const PAD=.15,MAT=.1;COLS.forEach((c,ci)=>{c.start=slot*step;c.items.forEach((it,ii)=>{const sp=spanOf(it),a=(slot+(sp-1)/2)*step;for(let k=0;k<sp;k++)slotCol[slot++]=ci;
const g=new THREE.Group();g.position.set(Math.sin(a)*(R-.1),FY,-Math.cos(a)*(R-.1));g.lookAt(0,FY,0);scene.add(g);
let H=2.7,W=(H-2*PAD)*it.ar+2*PAD;const mw=arc*sp-.45;if(W>mw){W=mw;H=(W-2*PAD)/it.ar+2*PAD}const iw=W-2*PAD,ih=H-2*PAD;
let L=.5;try{const lc=document.createElement('canvas');lc.width=lc.height=12;const lx=lc.getContext('2d');lx.drawImage(it.im,0,0,12,12);const d=lx.getImageData(0,0,12,12).data;L=0;for(let k=0;k<d.length;k+=4)L+=.2126*d[k]+.7152*d[k+1]+.0722*d[k+2];L/=144*255}catch(e){}
it.fc=L<.4?'#a88650':'#151515';
const nt=niche(W,H),al=new THREE.Mesh(new THREE.PlaneGeometry(nt.userData.pw,nt.userData.ph),new THREE.MeshBasicMaterial({map:nt,transparent:true,depthWrite:false}));al.position.set(0,(H+.9)/2-H/2-.15,-.1);g.add(al);
const sh=new THREE.Mesh(new THREE.PlaneGeometry(W+.06,H+.06),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.2,depthWrite:false}));sh.position.set(.08,-.1,-.07);g.add(sh);
const fg=new THREE.Group();g.add(fg);
const art=new THREE.Mesh(new THREE.BoxGeometry(W,H,.12),new THREE.MeshLambertMaterial({color:it.fc}));art.userData.i=items.length;fg.add(art);arts.push(art);
const mat=new THREE.Mesh(new THREE.PlaneGeometry(W-2*(PAD-MAT),H-2*(PAD-MAT)),new THREE.MeshBasicMaterial({color:0xf8f7f3}));mat.position.z=.062;fg.add(mat);
const ins=new THREE.Mesh(new THREE.PlaneGeometry(iw+.035,ih+.035),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22}));ins.position.z=.064;fg.add(ins);
const t=new THREE.Texture(it.im);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.needsUpdate=true;
const im=new THREE.Mesh(new THREE.PlaneGeometry(iw,ih),new THREE.MeshBasicMaterial({map:t}));im.position.z=.066;fg.add(im);
const cp=new THREE.Mesh(new THREE.PlaneGeometry(1,.31),new THREE.MeshBasicMaterial({map:cap(it.t,c.name)}));cp.position.set(-W/2+.5,-H/2-.27,.05);g.add(cp);
items.push({a,ci,ii,g,it,art,fg,h:H,w:W,pop:0})});slotCol[slot++]=ci});cv.classList.add('rdy');$('#ld').remove()}
fetch('/api/wall').then(r=>r.ok?r.json():null).then(d=>{
  if(d&&Array.isArray(d.items)&&d.items.length){
    const grouped=new Map();
    d.items.forEach(w=>{
      const cat=w.category||'Studio';
      if(!grouped.has(cat))grouped.set(cat,[]);
      const u=(w.img_url&&w.img_url.startsWith('/assets/'))?('..'+w.img_url):(w.img_url||'../assets/wall/wall-01.webp');
      grouped.get(cat).push({t:w.title,u});
    });
    COLS.length=0;
    grouped.forEach((arr,name)=>COLS.push({name,items:arr}));
    flat=getFlat();
  }
}).catch(()=>{}).finally(()=>{
  const preload=Promise.all(flat.map(it=>new Promise(r=>{const im=new Image();im.onload=()=>{it.im=im;it.ar=im.width/im.height;r()};im.onerror=()=>{it.ar=.8;r()};im.src=it.u})));
  Promise.all([preload,Promise.race([Promise.all([document.fonts.load('600 30px Newsreader'),document.fonts.load('italic 24px Newsreader')]),new Promise(r=>setTimeout(r,1500))]).catch(()=>{})]).then(build);
});
/* state */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,AUTO=still?.01:.05;
let phi=0,vel=0,jt=null,mode='room',sel=-1,drag=null,hov=-1,slow=1,cur=-1,last=performance.now();
const P=new V3(0,CY,-RC),Tg=new V3(Math.sin(AHEAD)*R,FY,-Math.cos(AHEAD)*R),dP=new V3(),dT=new V3(),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const colAt=a=>slotCol[Math.round((((a%TAU)+TAU)%TAU)/step)%total]||0;
function title(){const c=mode=='zoom'?items[sel].ci:colAt(phi+AHEAD);if(c===cur)return;cur=c;const h=$('#ht');h.style.opacity=0;setTimeout(()=>{h.textContent=COLS[c].name;h.style.opacity=1},230)}
const vw=$('#vw');let vt=0;
const DESC={'Logo & Branding':'Logos and brand identities built to be remembered: clean marks, clear systems and consistent use across every touchpoint.','Video & Photography':'Edited video, ads and photography with a cinematic feel, made for social platforms, brands and campaigns.','Website Design':'Modern websites, web applications, mobile apps, and AI-powered digital systems engineered for speed, usability, and measurable growth.','Data & Analytics':'Dashboards and analytics visuals that turn raw numbers into clear business decisions.','Poster Design':'Bold poster and flyer designs with strong typography, colour and a clear message.','Social Media':'Scroll-stopping social posts and campaigns designed to engage your audience and sell.'};
function fill(i){const o=items[i];$('#vm').src=o.it.u;$('#vm').style.boxShadow='0 0 0 14px #f8f7f3,0 0 0 20px '+o.it.fc+',0 30px 70px #0003';$('#vp').textContent=DESC[COLS[o.ci].name]||'';$('#pc').textContent='COLLECTION';$('#pt').textContent=o.it.t;$('#ps').textContent=COLS[o.ci].name;$('#vn').textContent=String(i+1).padStart(2,'0')+' / '+items.length;$('#vi').classList.remove('z')}
function zoomTo(i){const o=items[i];mode='zoom';sel=i;jt=null;document.body.classList.add('zoom');clearTimeout(vt);
if(vw.classList.contains('on'))fill(i);else vt=setTimeout(()=>{if(mode=='zoom'){fill(sel);vw.classList.add('on')}},750)}
function back(){if(mode!='zoom')return;clearTimeout(vt);vw.classList.remove('on');phi=items[sel].a-AHEAD;mode='room';sel=-1;document.body.classList.remove('zoom')}
function go(d){if(mode=='zoom')return zoomTo((sel+d+items.length)%items.length);const n=COLS.length,c=COLS[(colAt(phi+AHEAD)+d+n)%n];let t=c.start+(c.items.length-1)*step/2-AHEAD;jt=phi+Math.atan2(Math.sin(t-phi),Math.cos(t-phi))}
$('#pv').onclick=()=>go(-1);$('#nx').onclick=()=>go(1);$('#pp').onclick=()=>go(-1);$('#pxn').onclick=()=>go(1);$('#vb').onclick=back;$('#vi').onclick=e=>{const z=$('#vi');z.classList.toggle('z');if(z.classList.contains('z')){const r=z.getBoundingClientRect();$('#vm').style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'}};
/* pointer */
const ray=new THREE.Raycaster(),m2=new THREE.Vector2();
function hit(e){m2.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight*2-1));ray.setFromCamera(m2,cam);const h=ray.intersectObjects(arts)[0];return h?h.object.userData.i:-1}
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,m:0};cv.classList.add('drag');cv.setPointerCapture(e.pointerId);jt=null});
cv.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x;drag.x=e.clientX;drag.m+=Math.abs(dx);if(mode=='room'){phi-=dx*.0032;vel=clamp(-dx*.12,-1.5,1.5)}}else{hov=hit(e);cv.style.cursor=hov>=0?'pointer':''}});
cv.addEventListener('pointerup',e=>{cv.classList.remove('drag');if(drag&&drag.m<6){const i=hit(e);if(i>=0){if(i!==sel)zoomTo(i)}else if(mode=='zoom')back()}drag=null});
// Allow natural bidirectional page scrolling when user scrolls vertically anywhere over the wall
window.addEventListener('wheel',e=>{
 if(mode==='zoom' && e.target && e.target.closest && e.target.closest('.vinfo')) return;
 const mult = e.deltaMode === 1 ? 40 : (e.deltaMode === 2 ? window.innerHeight : 1);
 const dx=(e.deltaX||0)*mult, dy=(e.deltaY||0)*mult;
 if(Math.abs(dy) >= Math.abs(dx) && Math.abs(dy) > 0){
  if(window.parent!==window) parent.postMessage({type:'cf-wall-scroll', delta: dy}, '*');
  e.preventDefault();
  return;
 }
 e.preventDefault();
 if(mode==='room'){ jt=null; vel=clamp(vel + dx*0.0025, -2, 2); }
},{passive:false});
// Mobile & tablet vertical touch scroll passthrough (horizontal swipe rotates wall, vertical swipe scrolls parent page)
let _tStartX=0,_tStartY=0,_tAxis=null;
window.addEventListener('touchstart',e=>{
 if(e.touches.length===1){_tStartX=e.touches[0].clientX;_tStartY=e.touches[0].clientY;_tAxis=null;}
},{passive:true});
window.addEventListener('touchmove',e=>{
 if(e.touches.length!==1)return;
 if(mode==='zoom' && e.target && e.target.closest && e.target.closest('.vinfo')) return;
 const dx=e.touches[0].clientX-_tStartX, dy=e.touches[0].clientY-_tStartY;
 if(!_tAxis && (Math.abs(dx)>6 || Math.abs(dy)>6)) _tAxis = Math.abs(dy) > Math.abs(dx) ? 'y' : 'x';
 if(_tAxis==='y'){
  if(window.parent!==window) parent.postMessage({type:'cf-wall-scroll', delta: -dy*1.5}, '*');
  _tStartY=e.touches[0].clientY;
 }
},{passive:true});
addEventListener('keydown',e=>{if(e.key=='Escape')back();if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)});
function size(){renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?74:50;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
/* loop: camera walks the ring forever */
(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000||.016);last=now;
if(mode=='room'){slow+=((hov>=0&&!drag?.35:1)-slow)*Math.min(1,dt*4);vel*=Math.exp(-dt*2.2);
if(jt!==null){phi+=(jt-phi)*Math.min(1,dt*2.2);if(Math.abs(jt-phi)<.01)jt=null}else phi+=(AUTO*slow+vel)*dt;
dP.set(Math.sin(phi)*RC,CY+Math.sin(now/650)*.03,-Math.cos(phi)*RC);dT.set(Math.sin(phi+AHEAD)*(R-.1),FY+Math.sin(now/900)*.02,-Math.cos(phi+AHEAD)*(R-.1))}
else{const o=items[sel],d=Math.max(2.2,o.h/.6/(2*Math.tan(cam.fov*Math.PI/360))),a=o.a,sh=0,r=R-.1;
dP.set(Math.sin(a)*(r-d),FY,-Math.cos(a)*(r-d));dT.set(Math.sin(a)*r+Math.cos(a)*sh,FY,-Math.cos(a)*r+Math.sin(a)*sh)}
const k=1-Math.exp(-dt*(mode=='zoom'?4.2:6));P.lerp(dP,k);Tg.lerp(dT,k);cam.position.copy(P);cam.lookAt(Tg);cam.rotation.z+=Math.sin(now/1300)*.004;
items.forEach((o,i)=>{o.pop+=(((i===hov&&mode=='room')||i===sel?.16:0)-o.pop)*Math.min(1,dt*8);o.fg.position.z=o.pop});
if(items.length)title();renderer.render(scene,cam)})(performance.now());
}

(function(){
  // Map 3D Wall collection name to exact Our Works service index & category
  function mapCollectionToPortfolio(colName){
    var c = (colName || '').toLowerCase();
    if(/video|photo|film|reel|wedding/.test(c)) return { index: 1, category: 'all' };
    if(/social|market|ad/.test(c)) return { index: 2, category: 'all' };
    if(/web|app|ai/.test(c)) return { index: 3, category: 'all' };
    if(/data|analytics|bi/.test(c)) return { index: 4, category: 'all' };
    if(/poster/.test(c)) return { index: 0, category: 'Posters, Banners & Brochures' };
    return { index: 0, category: 'all' };
  }

  // Wire EXPLORE OUR WORK button directly to parent Our Works portfolio
  document.addEventListener('click', function(e){
    var a = e.target.closest('#enq');
    if(a){
      e.preventDefault();
      e.stopImmediatePropagation();
      var col = (document.getElementById('ps') && document.getElementById('ps').textContent || '').trim();
      var target = mapCollectionToPortfolio(col);
      parent.postMessage({type:'cf-open-portfolio', index: target.index, category: target.category}, '*');
    }
  }, true);

  // Graceful 2D gallery fallback if Three.js CDN cannot load (e.g. offline)
  window.addEventListener('load', function(){
    setTimeout(function(){
      if(typeof window.THREE !== 'undefined') return;
      var err = document.getElementById('err'); if(err) err.style.display = 'none';
      var ld = document.getElementById('ld'); if(ld) ld.style.display = 'none';
      var hud = document.querySelector('.hud'); if(hud) hud.style.display = 'none';
      var hint = document.querySelector('.hint'); if(hint) hint.style.display = 'none';
      var arrows = document.querySelector('.arrows'); if(arrows) arrows.style.display = 'none';
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:fixed;inset:0;overflow:auto;background:#0e1118;color:#f4f1e9;padding:28px;font-family:system-ui,sans-serif;z-index:15;';
      wrap.innerHTML = '<div style="max-width:1160px;margin:0 auto;text-align:center;padding:40px 16px;">' +
        '<div style="font-size:11px;letter-spacing:.22em;color:#f3a91c;font-weight:700;margin-bottom:10px;">CINE FRAME MEDIA · CREATIVE WALL</div>' +
        '<h2 style="font-size:clamp(24px,3.5vw,38px);margin-bottom:10px;font-weight:500;">Interactive 3D Wall</h2>' +
        '<p style="color:#a8adb8;max-width:560px;margin:0 auto 22px;line-height:1.6;">Explore all curated projects inside our full Our Works portfolio.</p>' +
        '<button type="button" id="cf-wall-fallback-btn" style="background:linear-gradient(135deg,#f3a91c,#d88a16);color:#111;border:0;border-radius:999px;padding:12px 26px;font-weight:700;cursor:pointer;">Explore Our Work →</button>' +
        '</div>';
      document.body.appendChild(wrap);
      var fb = document.getElementById('cf-wall-fallback-btn');
      if(fb) fb.addEventListener('click', function(){ parent.postMessage({type:'cf-open-portfolio', index:0, category:'all'}, '*'); });
    }, 1800);
  });
})();
