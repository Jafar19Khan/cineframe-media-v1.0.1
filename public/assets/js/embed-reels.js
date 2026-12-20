const DEFAULT_ITEMS=[
  {cat:'Brand Film',title:'Commercial Brand Launch Cut',desc:'A premium launch film that shows your brand, craft and story in cinematic detail, built to make a first impression that lasts.',img:"../assets/reels/reel-01.webp",video:'',reel_type:'video',instagram_url:''},
  {cat:'Instagram Reels',title:'High-Retention Social Reels',desc:'Hook-first reels with tight pacing, captions and sound design, cut to keep viewers watching to the last second.',img:"../assets/reels/reel-02.webp",video:'',reel_type:'video',instagram_url:''},
  {cat:'Product Shoot',title:'Cafe & D2C Product Cinematography',desc:'Clean, high-contrast product visuals for cafes and D2C brands, lit and graded to make people want it.',img:"../assets/reels/reel-03.webp",video:'',reel_type:'video',instagram_url:''},
  {cat:'Performance Ads',title:'Meta & YouTube Video Campaigns',desc:'Performance-driven video ads for Meta and YouTube, designed to lift click-through and lower your cost per lead.',img:"../assets/reels/reel-04.webp",video:'',reel_type:'video',instagram_url:''}
];
const $=s=>document.querySelector(s),DUR=5200,mob=matchMedia('(max-width:860px)');
let I=DEFAULT_ITEMS.slice(),n=I.length,ps=[],cur=0,t=null,hold=false,li=0;
if($('#lcta')) $('#lcta').href='#portfolio';
const words=[['Reels'],['&'],['Films'],['That']],gold=['Stop','The','Scroll.'];let k=0;
$('#h2').innerHTML=words.map(w=>'<span class="w" style="--k:'+(k++)+'"><span>'+w[0]+'</span></span>').join(' ')+' <span class="gold">'+gold.map(w=>'<span class="w" style="--k:'+(k++)+'"><span>'+w+'</span></span>').join(' ')+'</span>';
$('#mt').innerHTML=(('Reels<em>✦</em>Brand Films<em>✦</em>Product Shoots<em>✦</em>Performance Ads<em>✦</em>').repeat(4));
const deck=$('#deck');

function set(i){if(!n)return;cur=i;ps.forEach((p,j)=>p.classList.toggle('on',j===i));clearTimeout(t);if(!hold&&!mob.matches)t=setTimeout(()=>set((i+1)%n),DUR)}
function pause(){hold=true;clearTimeout(t);if(ps[cur])ps[cur].classList.add('hold')}
function resume(){hold=false;if(ps[cur])ps[cur].classList.remove('hold');set(cur)}

function renderDeck(){
  n=I.length;
  deck.innerHTML=I.map((o,i)=>{
    const hasVid=Boolean(o.video);
    const isIg=o.reel_type==='instagram'&&Boolean(o.instagram_url);
    const ctaTxt=isIg?'WATCH ON INSTAGRAM ↗':(hasVid?'WATCH THE FILM →':'PREVIEW SHOWCASE →');
    return '<article class="p" style="--i:'+i+'" data-i="'+i+'"><img src="'+o.img+'" alt="'+o.title+'" loading="lazy" decoding="async" draggable="false"><div class="shade"></div><div class="glare"></div><span class="no">0'+(i+1)+' / 0'+n+'</span><span class="tc"><i></i><span class="tcv">00:00:00:00</span></span><span class="vcat">'+o.cat+'</span><div class="meta"><small>'+o.cat+'</small><h3>'+o.title+'</h3><span>'+ctaTxt+'</span></div><button class="play" aria-label="Play '+o.title+'" type="button"><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/></svg><svg class="tri" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg></button></article>';
  }).join('');
  ps=[...deck.children];
  set(0);
  ps.forEach((p,i)=>{let h;
    p.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'&&!mob.matches){clearTimeout(h);h=setTimeout(()=>{set(i);pause()},90)}});
    p.addEventListener('pointerleave',()=>{clearTimeout(h)});
    p.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||!p.classList.contains('on'))return;const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      p.style.transition='flex .95s var(--ease),border-color .6s,box-shadow .6s';p.style.transform='rotateY('+(x*7)+'deg) rotateX('+(-y*6)+'deg)';p.style.setProperty('--px',(-x*16)+'px');p.style.setProperty('--py',(-y*16)+'px');p.style.setProperty('--gx',(x+.5)*100+'%');p.style.setProperty('--gy',(y+.5)*100+'%')});
    p.addEventListener('pointerleave',()=>{p.style.transition='flex .95s var(--ease),transform .6s,border-color .6s,box-shadow .6s';p.style.transform='';p.style.setProperty('--px','0px');p.style.setProperty('--py','0px')});
    p.addEventListener('click',()=>{if(mob.matches||p.classList.contains('on'))open(i);else{set(i);pause()}});
  });
}

renderDeck();

fetch('/api/reels').then(r=>r.ok?r.json():null).then(d=>{
  if(d&&Array.isArray(d.reels)&&d.reels.length){
    I=d.reels.map(r=>({
      cat:r.cat||'Brand Film',
      title:r.title||'',
      desc:r.desc_text||'',
      img:(r.img_url&&r.img_url.startsWith('/'))?('..'+r.img_url):(r.img_url||'../assets/reels/reel-01.webp'),
      video:r.video_url||(r.video_key?'/media/'+r.video_key:''),
      reel_type:r.reel_type||'video',
      instagram_url:r.instagram_url||''
    }));
    renderDeck();
  }
}).catch(()=>{});

deck.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse'&&!mob.matches&&!$('#lb').classList.contains('on'))resume()});
const sec=$('#reels');let vis=false;
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)sec.classList.add('in')},{threshold:.18}).observe(sec);
sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();sec.style.setProperty('--mx',(e.clientX-r.left)+'px');sec.style.setProperty('--my',(e.clientY-r.top)+'px')});
const tcs=[...document.querySelectorAll('.tcs,.tcv')],pad=v=>String(v).padStart(2,'0');
(function tick(now){requestAnimationFrame(tick);if(!vis)return;const f=Math.floor(now/1000*24),s=f/24|0,x=pad(f%24);const str=pad(s/3600|0)+':'+pad((s/60|0)%60)+':'+pad(s%60)+':'+x;tcs.forEach(e=>e.textContent=str)})(0);
document.querySelectorAll('.cta').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('pointerleave',()=>b.style.transform='')});

const lb=$('#lb'),fr=$('#fr');
function escHtml(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));}
function safeReelUrl(u){const s=String(u||'').trim();if(!s)return '';const l=s.toLowerCase();if(l.startsWith('javascript:')||l.startsWith('data:')||l.startsWith('vbscript:'))return '';if(s.startsWith('/')||s.startsWith('../')||s.startsWith('https://')||s.startsWith('http://'))return s;return '';}
function media(o){
  const v=safeReelUrl(o.video||''), img=escHtml(safeReelUrl(o.img)||'../assets/reels/reel-01.webp'), ttl=escHtml(o.title||''), ig=escHtml(safeReelUrl(o.instagram_url));
  let m;
  if(o.reel_type==='instagram'&&ig){
    return '<div style="position:relative;width:100%;height:100%"><img src="'+img+'" alt="'+ttl+'"><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(7,10,21,0.52);padding:20px;text-align:center"><a href="'+ig+'" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;background:#0D0F16;color:#fff;border:1.5px solid #f6b13a;font:600 13px var(--sans);text-decoration:none;box-shadow:0 12px 30px rgba(0,0,0,0.45)">Watch on Instagram ↗</a></div></div>';
  }
  if(!v)return '<div style="position:relative;width:100%;height:100%"><img src="'+img+'" alt="'+ttl+'"><span style="position:absolute;left:14px;bottom:14px;padding:6px 12px;border-radius:999px;background:rgba(7,10,21,.78);backdrop-filter:blur(8px);border:1px solid rgba(246,177,58,.45);font:600 11px var(--sans);letter-spacing:.12em;color:#f6b13a;text-transform:uppercase">Poster Preview</span></div>';
  if(m=v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/))return '<iframe src="https://www.youtube.com/embed/'+escHtml(m[1])+'?autoplay=1&rel=0&playsinline=1" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe>';
  if(m=v.match(/vimeo\.com\/(?:video\/)?(\d+)/))return '<iframe src="https://player.vimeo.com/video/'+escHtml(m[1])+'?autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>';
  return '<video src="'+escHtml(v)+'" poster="'+img+'" controls autoplay playsinline preload="metadata" loop style="background:#000"></video>';
}
function fill(i){
  li=i;const o=I[i];fr.innerHTML=media(o);$('#lc').textContent=o.cat;$('#lt').textContent=o.title;$('#ld').textContent=o.desc;
  const ctaWrap=$('#lcta').parentElement;
  let igBtn=document.getElementById('ligBtn');
  if(!igBtn){
    igBtn=document.createElement('a');igBtn.id='ligBtn';igBtn.target='_blank';igBtn.rel='noopener noreferrer';
    igBtn.style.cssText='display:none;align-items:center;gap:8px;padding:13px 22px;border-radius:999px;background:#0B0D14;color:#fff;border:1.5px solid #f6b13a;font:600 13.5px var(--sans);text-decoration:none';
    ctaWrap.appendChild(igBtn);
  }
  if(o.reel_type==='instagram'&&o.instagram_url){
    igBtn.href=o.instagram_url;igBtn.textContent='Watch on Instagram ↗';igBtn.style.display='inline-flex';
  }else{
    igBtn.href='https://www.instagram.com/cineframe_media?fqnt=MWkxb2hyazRnMDM2Ng==';igBtn.textContent='Follow @cineframe_media ↗';igBtn.style.display='inline-flex';
  }
}
function open(i){pause();fill(i);lb.classList.add('on');document.body.style.overflow='hidden'}
function close(){lb.classList.remove('on');fr.querySelectorAll('video').forEach(v=>{try{v.pause();v.removeAttribute('src');v.load();}catch(e){}});fr.innerHTML='';document.body.style.overflow='';set(li);if(ps[li])ps[li].classList.add('hold');if(!mob.matches)resume()}
$('#cl').onclick=close;$('#lp').onclick=()=>fill((li-1+n)%n);$('#ln').onclick=()=>fill((li+1)%n);
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key=='Escape')close();if(e.key=='ArrowRight')fill((li+1)%n);if(e.key=='ArrowLeft')fill((li-1+n)%n)});

(function(){
  const root = document.querySelector('.reels');
  let lastH = 0;
  function report(){
    if(!root) return;
    const h = Math.ceil(root.getBoundingClientRect().height);
    if(h > 300 && Math.abs(h - lastH) >= 2){
      lastH = h;
      parent.postMessage({type:'cf-reels-height', height: h}, '*');
    }
  }
  if(window.ResizeObserver && root){ new ResizeObserver(report).observe(root); }
  window.addEventListener('load', function(){ report(); setTimeout(report, 250); setTimeout(report, 900); });
  window.addEventListener('resize', report);
  document.addEventListener('click', function(e){
    const a = e.target.closest('#lcta');
    if(a){
      e.preventDefault();
      if(typeof close === 'function') close();
      parent.postMessage({type:'cf-open-portfolio', index:1, category:'all'}, '*');
    }
  });
  setTimeout(report, 120);
})();
