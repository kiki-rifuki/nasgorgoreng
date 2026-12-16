const $=s=>document.querySelector(s);
const root=document.documentElement,stage=$('#stage'),inner=$('#inner'),view=$('#view'),scaler=$('#scaler'),area=$('#area'),panel=$('#panel');
const H=(h,s,l)=>`hsl(${((h%360)+360)%360} ${s}% ${l}%)`;
const st={mode:'min',orig:{},bgc:null,bt:0,W:1080,H:1080,LW:1080,LH:1080,ox:0,oy:0,f:1,m:660,h:265,s:60,dark:false,uiDark:false,n:0,sel:null,count:3,k:1,tab:null};
const NAMES={deco:'Dekor',shape:'Bentuk',img:'Foto 1',img2:'Foto 2',img3:'Foto 3',title:'Judul',tag:'Tagline',orig:'Original',qual:'Kualitas',var:'Varian',wm:'Watermark',size:'Berat'};
const D=[
{id:'deco',x:900,y:170,s:1,r:14,on:true},
{id:'shape',x:540,y:670,s:1,r:0,on:true},
{id:'img2',x:540,y:660,s:1,r:0,on:false},
{id:'img3',x:540,y:660,s:1,r:0,on:false},
{id:'img',x:540,y:660,s:1,r:0,on:true},
{id:'title',x:540,y:170,s:1,r:0,on:true},
{id:'tag',x:540,y:325,s:1,r:0,on:true},
{id:'orig',x:250,y:470,s:1,r:-6,on:true},
{id:'qual',x:830,y:430,s:1,r:5,on:true},
{id:'var',x:870,y:860,s:1,r:6,on:true},
{id:'size',x:270,y:830,s:1,r:3,on:true},
{id:'wm',x:880,y:1038,s:1,r:0,on:false}
];
const DEF=JSON.parse(JSON.stringify(D));
const HTML={
deco:'',shape:'',img2:'',img3:'',img:'<div class="ph">Tambah gambar produk</div>',
title:'<div class="title"></div>',tag:'<div class="tag"></div>',
orig:'<div class="badge b1"><span class="ic"><i class="ck"></i></span><span></span></div>',
qual:'<div class="badge b2"><span class="ic"><i class="st"></i></span><span></span></div>',
var:'<div class="badge b4"><span class="ic"><i class="vr"></i></span><span></span></div>',
size:'<div class="badge b3"><span class="ic"><i class="wg"></i></span><span></span></div>',
ln:'<div class="dmh"><i class="cap"></i><i class="ln"></i><b class="dml"></b><i class="ln"></i><i class="cap"></i></div>',
wm:'<div class="wm"><img alt="" style="display:none"><span></span></div>'
};
const CLS={deco:'deco',shape:'shape'};
const els={};
D.forEach(d=>{const e=document.createElement('div');e.className='el '+(CLS[d.id]||'');e.dataset.id=d.id;e.innerHTML=HTML[d.id];inner.appendChild(e);els[d.id]=e;});
const get=id=>D.find(d=>d.id===id);
const SL=['img','img2','img3'];
const POS={1:[[0,0,1,0]],2:[[-170,0,.68,-5],[170,0,.68,6]],3:[[0,0,.82,0],[-235,25,.6,-8],[235,25,.6,8]]};
function place(d){if(d.lock){d.x=d.lx;d.y=d.ly;d.s=d.ls;d.r=d.lr;}const e=els[d.id];e.style.left=d.x+'px';e.style.top=d.y+'px';e.style.display=d.on?'':'none';e.style.transform=`translate(-50%,-50%) rotate(${d.r}deg) scale(${d.s})`;if(d.len&&e.firstElementChild){e.firstElementChild.style.width=d.len+'px';const a=((d.r%360)+540)%360-180;e.querySelector('.dml').style.transform=Math.abs(a)>90?'rotate(180deg)':'';}}
const txtEl=id=>{const e=els[id];return e&&e.querySelector('.title,.tag,.desc,.dml,.badge span:last-child,.wm span');};
function setText(id,v){const t=txtEl(id);if(t)t.textContent=v;}
function showText(id,force){const t=txtEl(id),dt=$('#dt');dt.style.display=t?'block':'none';if(t&&(force||document.activeElement!==dt)){const inp=document.querySelector('[data-t="'+id+'"]');dt.value=inp?inp.value:t.textContent;}}
document.querySelectorAll('[data-t]').forEach(i=>{const f=()=>{setText(i.dataset.t,i.value);fitAll();if(st.mode==='min')layRow();if(st.sel===i.dataset.t)showText(st.sel);};i.addEventListener('input',f);f();});
document.querySelectorAll('[data-on]').forEach(i=>{i.addEventListener('change',()=>{const d=get(i.dataset.on);d.on=i.checked;place(d);fitAll();if(st.mode==='min')layRow();});});
function cnt(){setText('var',st.count+' Varian');if(st.sel==='var')showText('var');}
$('#vm').onclick=()=>{st.count=Math.max(1,st.count-1);cnt();if(st.mode==='min')layRow();};
$('#vp').onclick=()=>{st.count=Math.min(99,st.count+1);cnt();if(st.mode==='min')layRow();};
cnt();
function pal(h,s,dark,c){
const a=c?h:h+22,b=c?h:h+50;
const sm=Math.min(s,42),lt=(st.lum||0)>.62;
const t=dark?{
  bg:H(h,16,12),tx:H(h,10,90),tx2:H(h,8,66),
  p:H(h,Math.round(sm*0.9),72),onp:H(h,Math.round(sm*0.6),14),
  pc:H(h,20,26),bl:lt?H(h,20,26):H(h,18,36),onpc:H(h,30,88),sc:H(a,24,33),onsc:H(a,20,92),
  tc:H(b,42,38),ontc:H(b,30,95),sf:H(h,12,17),sf2:H(h,12,22),ol:H(h,7,50)
}:{
  bg:H(h,24,96),tx:H(h,14,15),tx2:H(h,10,38),
  p:H(h,Math.round(sm*0.85),46),onp:'#fff',
  pc:H(h,38,89),bl:H(h,34,lt?78:90),onpc:H(h,30,20),sc:H(a,30,82),onsc:H(a,34,16),
  tc:H(b,34,84),ontc:H(b,45,14),sf:H(h,20,93),sf2:H(h,16,88),ol:H(h,8,66)
};
return t;
}
function paint(el,t){for(const k in t)el.style.setProperty('--'+k,t[k]);}
function theme(){paint(stage,pal(st.h,st.s,st.dark,st.mode==='min'));}
function uiTheme(){paint(root,pal(st.h,st.s,st.uiDark));}
function applyAll(){theme();uiTheme();}
try{const v=localStorage.getItem('ud');st.uiDark=v===null?matchMedia('(prefers-color-scheme: dark)').matches:v==='1';}catch(_){}
applyAll();
$('#mL').onclick=()=>{st.dark=false;$('#mL').classList.add('on');$('#mD').classList.remove('on');theme();};
$('#mD').onclick=()=>{st.dark=true;$('#mD').classList.add('on');$('#mL').classList.remove('on');theme();};
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;}return[h,s,l];}
function extract(img){
const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(img,0,0,64,64);
const d=x.getImageData(0,0,64,64).data;const b=Array.from({length:12},()=>({w:0,h:0,s:0}));let ls=0,ln=0;
for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const[h,s,l]=rgb2hsl(d[i],d[i+1],d[i+2]);ls+=l;ln++;const w=s*(1-Math.abs(2*l-1));if(w<.05)continue;const k=Math.floor(h/30)%12;b[k].w+=w;b[k].h+=h*w;b[k].s+=s*w;}
st.lum=ln?ls/ln:.5;
const r=b.filter(o=>o.w>0).sort((a,c)=>c.w-a.w).slice(0,5).map(o=>{const s=o.s/o.w*100;return{h:o.h/o.w,s:s>15?Math.min(85,Math.max(40,s)):s};});
return r.length?r:[{h:st.h,s:10}];
}
function dots(list){
const w=$('#dots');w.innerHTML='';
list.forEach((c,i)=>{const b=document.createElement('button');b.className='dot'+(i===0?' on':'');b.setAttribute('aria-label','Warna tema '+(i+1));b.style.background=H(c.h,Math.max(c.s,20),50);b.onclick=()=>{st.h=c.h;st.s=c.s;applyAll();w.querySelectorAll('.dot').forEach(x=>x.classList.remove('on'));b.classList.add('on');};w.appendChild(b);});
st.h=list[0].h;st.s=list[0].s;applyAll();
}
function arrange(){
const ld=SL.filter(id=>els[id].querySelector('img')),n=ld.length,m=st.m,f=Math.min(st.f,st.cap||1);
SL.forEach(id=>{if(!ld.includes(id)){const d=get(id);d.on=id==='img'&&n===0;if(d.on){d.x=540;d.y=m;d.s=f;d.r=0;}place(d);}});
ld.forEach((id,i)=>{const d=get(id),p=POS[n][i];d.on=true;d.x=540+p[0];d.y=m+p[1];d.s=+(p[2]*f).toFixed(2);d.r=p[3];place(d);});
const sh=get('shape');sh.x=540;sh.y=m;sh.s=f;place(sh);
}
function slotUI(){SL.forEach((id,i)=>{document.querySelector('label[for=f'+(i+1)+']').classList.toggle('t',!els[id].querySelector('img'));});}
function fitImage(img,maxW,maxH,mime){const sc=Math.min(1,maxW/img.width,maxH/img.height),w=Math.max(1,Math.round(img.width*sc)),h=Math.max(1,Math.round(img.height*sc));const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);return c.toDataURL(mime,.92);}
SL.forEach((id,i)=>{$('#f'+(i+1)).addEventListener('change',e=>{
const f=e.target.files[0];if(!f)return;
const r=new FileReader();
r.onload=()=>{const im=new Image();im.onload=()=>{
const url=fitImage(im,2000,2000,f.type==='image/png'?'image/png':'image/jpeg');
const t=document.createElement('img');t.src=url;t.draggable=false;const q=Math.min(720/im.width,720/im.height);t.style.cssText='display:block;width:'+Math.round(im.width*q)+'px;height:'+Math.round(im.height*q)+'px;pointer-events:none';
st.orig[id]=url;
const other=SL.some((o,j)=>j!==i&&els[o].querySelector('img'));
els[id].innerHTML='';els[id].appendChild(t);
if(i===0||!other)dots(extract(im));
arrange();slotUI();if(st.mode==='min')layRow();};im.onerror=()=>toast('Format foto tidak didukung');im.src=r.result;};
r.onerror=()=>toast('Gagal baca foto, coba lagi');r.onloadend=()=>{e.target.value='';};r.readAsDataURL(f);
});});
document.querySelectorAll('[data-clr]').forEach(b=>b.onclick=()=>{const id=SL[b.dataset.clr-1];delete st.orig[id];els[id].innerHTML=id==='img'?'<div class="ph">Tambah gambar produk</div>':'';arrange();slotUI();if(st.mode==='min')layRow();});
function fit(){
const cs=getComputedStyle(area);
const w=area.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
const h=area.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
const k=Math.max(.05,Math.min(w/st.LW,h/st.LH));
view.style.width=Math.floor(st.LW*k)+'px';view.style.height=Math.floor(st.LH*k)+'px';
st.k=k;scaler.style.transform=`scale(${k})`;
}
new ResizeObserver(fit).observe(area);fit();
function sel(id){
st.sel=id;Object.values(els).forEach(e=>e.classList.remove('sel'));
document.querySelectorAll('#pick .chip').forEach(c=>c.classList.toggle('on',c.dataset.id===id));
$('#sbar').classList.toggle('show',!!id);
const dm=/^ln\d/.test(id||'');$('#rsw').style.display=dm?'none':'';$('#rlw').style.display=dm?'':'none';$('#rr').min=dm?-180:-45;$('#rr').max=dm?180:45;if(dm)$('#rl').value=get(id).len;showText(id,true);
$('#del').style.display=id&&(id.startsWith('rnd')||/^ln\d/.test(id))?'':'none';
if(id){els[id].classList.add('sel');const d=get(id);$('#rs').value=d.s;$('#rr').value=d.r;$('#sname').textContent=NAMES[id];$('#rs').disabled=$('#rr').disabled=!!d.lock;}
}
const pk=$('#pick');
function ORD(){const o=['title','tag','img','img2','img3','orig','qual','size','var','wm','shape','deco'];return o.filter(k=>NAMES[k]).concat(Object.keys(NAMES).filter(k=>!o.includes(k)));}
function chips(){pk.innerHTML='';ORD().forEach(id=>{
const r=document.createElement('div');r.className='row';r.style.cssText='width:100%;margin:2px 0';
const c=document.createElement('button');c.className='chip'+(id===st.sel?' on':'');c.dataset.id=id;c.textContent=NAMES[id];c.onclick=()=>sel(id);
const g=document.createElement('div');g.style.cssText='display:flex;align-items:center;gap:8px;font-size:14px;color:var(--tx2)';
const k=document.createElement('input');k.type='checkbox';k.className='sw';k.setAttribute('aria-label','Kunci '+NAMES[id]);k.checked=!!get(id).lock;k.onchange=()=>setLock(id,k.checked);
g.append('Kunci',k);r.append(c,g);pk.appendChild(r);});}
chips();
$('#rs').oninput=e=>{if(!st.sel)return;const d=get(st.sel);d.s=+e.target.value;place(d);};
$('#rl').oninput=e=>{if(!st.sel)return;const d=get(st.sel);if(!d.len)return;d.len=+e.target.value;place(d);};
$('#rr').oninput=e=>{if(!st.sel)return;const d=get(st.sel);let v=+e.target.value;if(d.len){const q=Math.round(v/90)*90;if(Math.abs(v-q)<4){v=q;e.target.value=v;}}d.r=v;place(d);};
$('#rst').onclick=()=>{if(!st.sel)return;const d=get(st.sel),o=DEF.find(x=>x.id===d.id);if(d.lock)return;d.x=o.x;d.y=o.y;d.s=o.s;d.r=o.r;if(o.len)d.len=o.len;place(d);sel(d.id);};
function tapOff(ev){const x=ev.clientX,y=ev.clientY;const end=()=>{removeEventListener('pointerup',up);removeEventListener('pointercancel',end);};const up=u=>{end();if(Math.hypot(u.clientX-x,u.clientY-y)<8)sel(null);};addEventListener('pointerup',up);addEventListener('pointercancel',end);}
stage.addEventListener('pointerdown',ev=>{
const e=ev.target.closest('.el');
if(!e){tapOff(ev);return;}
const d=get(e.dataset.id);sel(d.id);
const sx=ev.clientX,sy=ev.clientY,ox=d.x,oy=d.y;
e.setPointerCapture(ev.pointerId);
const mv=m=>{d.x=Math.min(1080+st.ox,Math.max(-st.ox,ox+(m.clientX-sx)/st.k));d.y=Math.min(1080+st.oy,Math.max(-st.oy,oy+(m.clientY-sy)/st.k));if($('#gd').checked){if(Math.abs(d.x-540)<14)d.x=540;if(Math.abs(d.y-540)<14)d.y=540;}place(d);};
const up=()=>{e.removeEventListener('pointermove',mv);e.removeEventListener('pointerup',up);e.removeEventListener('pointercancel',up);};
e.addEventListener('pointermove',mv);e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
});
area.addEventListener('pointerdown',ev=>{if(ev.target===area)tapOff(ev);});
addEventListener('scroll',()=>{if(scrollX||scrollY)scrollTo(0,0);},{passive:true});
const rnd=(a,b)=>a+Math.random()*(b-a);
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
const SHP=[{w:1,h:1,b:'50%'},{w:1,h:1,b:'30%'},{w:1.9,h:1,b:'999px'},{w:1,h:1,b:'0 100% 0 100%'},{w:1,h:1,b:'58% 42% 55% 45%/48% 56% 44% 52%'},{w:1,h:1,b:'100% 0 100% 0'},{w:1,h:1,b:'50%',ring:1},{k:'cookie'},{k:'cookie'},{k:'flower'},{k:'flower'},{k:'sun'},{k:'sun'},{k:'burst'},{w:.55,h:1,b:'999px',v:1},{w:1,h:.55,b:'999px'},{w:1,h:.8,b:'999px 999px 0 0'}];
const COL=['p','pc','tc','sc'];
function comp(el,type,z,c,c2){
el.style.width=el.style.height=z+'px';
const o=z/2;
const add=(w,h,x,y,r,col,br)=>{const k=document.createElement('div');k.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${col};border-radius:${br};transform:rotate(${r}deg)`;el.appendChild(k);};
if(type==='cookie'){for(let i=0;i<10;i++){const a=i*Math.PI/5;add(z*.34,z*.34,o+Math.cos(a)*z*.33-z*.17,o+Math.sin(a)*z*.33-z*.17,0,c,'50%');}add(z*.7,z*.7,z*.15,z*.15,0,c,'50%');}
else if(type==='flower'){for(let i=0;i<8;i++){const a=i*Math.PI/4;add(z*.4,z*.4,o+Math.cos(a)*z*.3-z*.2,o+Math.sin(a)*z*.3-z*.2,0,c,'50%');}add(z*.34,z*.34,o-z*.17,o-z*.17,0,c2,'50%');}
else if(type==='sun'){const L=z*.34,W=z*.15;for(let i=0;i<16;i++){const a=i*Math.PI/8;add(L,W,o+Math.cos(a)*z*.32-L/2,o+Math.sin(a)*z*.32-W/2,a*180/Math.PI,c,'50%');}add(z*.5,z*.5,o-z*.25,o-z*.25,0,'var(--onpc)','50%');}
else{add(z*.7,z*.7,z*.15,z*.15,0,c,'14%');add(z*.7,z*.7,z*.15,z*.15,45,c,'14%');}
}
function addRandom(o){
o=o||{};
const id='rnd'+(++st.n),t=o.t||pickOne(SHP),c='var(--'+(o.c||pickOne(COL))+')',z=o.z||Math.round(rnd(110,280));
const e=document.createElement('div');e.className='el';e.dataset.id=id;
if(t.k){comp(e,t.k,z,c,pickOne(COL.filter(x=>'var(--'+x+')'!==c).map(x=>'var(--'+x+')')));}else if(t.g){e.textContent=t.g;e.style.fontSize=z+'px';e.style.lineHeight='1';e.style.color=c;}
else{e.style.width=z*t.w+'px';e.style.height=z*(t.v?1.8:t.h)+'px';e.style.borderRadius=t.b;if(t.ring)e.style.border=Math.round(z*.18)+'px solid '+c;else e.style.background=c;}
inner.insertBefore(e,els.img2);els[id]=e;
const d={id,auto:!!o.q,x:o.x!==undefined?o.x:Math.round(rnd(120,960)),y:o.y!==undefined?o.y:Math.round(rnd(120,960)),s:1,r:Math.round(rnd(-40,40)),on:o.q?$('#decoOn').checked:true};
D.push(d);DEF.push(JSON.parse(JSON.stringify(d)));NAMES[id]='Acak '+st.n;
place(d);if(!o.q){chips();sel(id);}
}
function removeEl(id){if(st.sel===id)sel(null);els[id].remove();delete els[id];D.splice(D.findIndex(d=>d.id===id),1);const i=DEF.findIndex(d=>d.id===id);if(i>=0)DEF.splice(i,1);delete NAMES[id];}
const LAY=[{t:[170,325],m:640},{t:[800,945],m:390},{t:[130,260],m:630}];
function shuffle(){
st.mode='rand';st.cap=1;theme();
const L=pickOne(LAY),m=L.m;
['title','tag'].forEach((id,i)=>{const d=get(id);d.x=540+Math.round(rnd(-25,25));d.y=L.t[i];d.r=Math.round(rnd(-3,3));place(d);});
st.m=m;arrange();
const cs=[[230,m-210],[850,m-230],[240,m+230],[840,m+240]].sort(()=>Math.random()-.5);
['orig','qual','var','deco'].forEach((id,i)=>{const d=get(id);d.x=cs[i][0]+Math.round(rnd(-30,30));d.y=Math.max(70,Math.min(1010,cs[i][1]+Math.round(rnd(-30,30))));d.r=Math.round(rnd(-12,12));d.s=1;place(d);});
{const z=get('size');z.x=200+Math.round(rnd(-20,30));z.y=m+Math.round(rnd(90,120));z.r=Math.round(rnd(-8,8));z.s=1;place(z);}
D.filter(d=>d.id.startsWith('rnd')&&!d.auto).forEach(d=>{d.x=Math.round(rnd(100,980));d.y=Math.round(rnd(100,980));d.r=Math.round(rnd(-40,40));place(d);});
$('#decoOn').checked=true;autoDeco(L);syncOn();decoVis();qtSync();sel(null);
}
function autoDeco(L){
st.L=L;
D.filter(d=>d.auto).forEach(d=>removeEl(d.id));
const m=L.m,bands=[[L.t[0],130],[L.t[1],55]];
const pool=SHP.slice().sort(()=>Math.random()-.5),pl=[];
let n=0;
const N=Math.min(10,3+Math.round(1.6*Math.sqrt(Math.max(st.ox,st.oy)/120)));
for(let i=0;i<800&&n<N;i++){
const a=rnd(0,Math.PI*2),rad=rnd(340,470),z=Math.round(rnd(90,170));
const x=Math.round(Math.max(30-st.ox,Math.min(1050+st.ox,540+Math.cos(a)*rad*1.15*(1+st.ox/540))));
const y=Math.round(Math.max(30-st.oy,Math.min(1050+st.oy,m+Math.sin(a)*rad*(1+st.oy/540))));
if(bands.some(b=>Math.abs(y-b[0])<b[1]+z*.45))continue;
if(pl.some(q=>Math.hypot(q[0]-x,q[1]-y)<180))continue;
pl.push([x,y]);addRandom({t:pool[n],x,y,z,q:1});n++;
}
chips();
}
$('#add').onclick=()=>addRandom();
$('#shuf').onclick=shuffle;
function addLine(){
const n=(st.nl=(st.nl||0)+1),id='ln'+n,e=document.createElement('div');e.className='el';e.dataset.id=id;e.innerHTML=HTML.ln;
inner.insertBefore(e,els.wm);els[id]=e;
const d={id,x:540,y:560+((n-1)%4)*70,s:1,r:0,len:400,on:true};
D.push(d);DEF.push(JSON.parse(JSON.stringify(d)));NAMES[id]='Garis '+n;
setText(id,'10 cm');place(d);chips();sel(id);toast('Garis ditambah, atur di bawah kanvas');
}
$('#addLn').onclick=addLine;
$('#dt').oninput=e=>{const id=st.sel;if(!id)return;const v=e.target.value;setText(id,v);if(id==='wm'){WM.t=v;$('#wmT').value=v;wmApply();return;}const inp=document.querySelector('[data-t="'+id+'"]');if(inp)inp.value=v;if(!/^ln\d/.test(id)){fitAll();if(st.mode==='min')layRow();}};
$('#del').onclick=()=>{if(!st.sel)return;removeEl(st.sel);chips();sel(null);};
const MOON='<svg viewBox="0 0 24 24"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>';
const SUN='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>';
function dkIcon(){$('#dk').innerHTML=st.uiDark?SUN:MOON;}
$('#dk').onclick=()=>{st.uiDark=!st.uiDark;uiTheme();dkIcon();try{localStorage.setItem('ud',st.uiDark?'1':'0');}catch(_){}};
dkIcon();
D.forEach(place);
function sizeChips(){const f=st.f;document.querySelectorAll('#szc .chip').forEach(c=>c.classList.toggle('on',Math.abs(+c.dataset.f-f)<.01));}
document.querySelectorAll('#szc .chip').forEach(c=>c.onclick=()=>{st.f=+c.dataset.f;arrange();if(st.mode==='min')layRow();sizeChips();if(st.sel)sel(st.sel);});
function putImg(id,src){const t=document.createElement('img');t.onload=()=>{const q=Math.min(720/t.naturalWidth,720/t.naturalHeight);t.style.width=Math.round(t.naturalWidth*q)+'px';t.style.height=Math.round(t.naturalHeight*q)+'px';if(st.mode==='min')layRow();};t.src=src;t.draggable=false;t.style.cssText='display:block;pointer-events:none';els[id].innerHTML='';els[id].appendChild(t);}
function removeBg(id){
const src=st.orig[id];if(!src){toast('Upload fotonya dulu');return;}
const im=new Image();im.onload=()=>{
const sc=Math.min(1,1000/Math.max(im.width,im.height)),w=Math.round(im.width*sc),h=Math.round(im.height*sc);
const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);
const d=x.getImageData(0,0,w,h),a=d.data;
let br,bg,bb;
if(st.bgc){const v=parseInt(st.bgc.slice(1),16);br=v>>16;bg=(v>>8)&255;bb=v&255;}
else{let sr=0,sg=0,sb=0,n=0;const sw=Math.min(6,w),sh=Math.min(6,h);for(const[cx,cy]of[[0,0],[w-sw,0],[0,h-sh],[w-sw,h-sh]])for(let j=0;j<sh;j++)for(let i=0;i<sw;i++){const k=((cy+j)*w+cx+i)*4;sr+=a[k];sg+=a[k+1];sb+=a[k+2];n++;}br=sr/n;bg=sg/n;bb=sb/n;}
const T2=Math.pow((+$('#bgt').value)*3,2);
const dist=k=>{const r=a[k]-br,g=a[k+1]-bg,b=a[k+2]-bb;return r*r+g*g+b*b;};
const seen=new Uint8Array(w*h),q=[];
const push=i=>{if(!seen[i]&&dist(i*4)<=T2){seen[i]=1;q.push(i);}};
for(let i=0;i<w;i++){push(i);push((h-1)*w+i);}
for(let j=0;j<h;j++){push(j*w);push(j*w+w-1);}
while(q.length){const i=q.pop(),px=i%w;if(px>0)push(i-1);if(px<w-1)push(i+1);if(i>=w)push(i-w);if(i<w*(h-1))push(i+w);}
const fr=[];
for(let i=0;i<w*h;i++)if(!seen[i]){const px=i%w;if((px>0&&seen[i-1])||(px<w-1&&seen[i+1])||(i>=w&&seen[i-w])||(i<w*(h-1)&&seen[i+w])){if(dist(i*4)<=T2*2.5)fr.push(i);}}
fr.forEach(i=>seen[i]=1);
if($('#bgi').checked)for(let i=0;i<w*h;i++)if(!seen[i]&&dist(i*4)<=T2)seen[i]=1;
let x0=w,y0=h,x1=-1,y1=-1;
for(let i=0;i<w*h;i++){if(seen[i])a[i*4+3]=0;else{const px=i%w,py=(i-px)/w;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;}}
if(x1<x0){toast('Semua area kehapus, turunin toleransi');return;}
x.putImageData(d,0,0);
const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;
o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);
const url=o.toDataURL('image/png');
putImg(id,url);
if(id==='img'){const t=new Image();t.onload=()=>dots(extract(t));t.src=url;}
};
im.src=src;
}
document.querySelectorAll('#bgs .chip').forEach(c=>c.onclick=()=>{st.bt=+c.dataset.i;document.querySelectorAll('#bgs .chip').forEach(z=>z.classList.toggle('on',z===c));});
$('#bga').onclick=()=>{st.bgc=null;$('#bga').classList.add('on');};
$('#bgc').oninput=()=>{st.bgc=$('#bgc').value;$('#bga').classList.remove('on');};
$('#bgr').onclick=()=>removeBg(SL[st.bt]);
$('#bgb').onclick=()=>{const id=SL[st.bt];if(st.orig[id])putImg(id,st.orig[id]);};
function layRow(){
const wm=get('wm');let top=64;
['title','tag'].forEach(id=>{const d=get(id);if(!d.on)return;const h=els[id].offsetHeight;d.x=540;d.r=0;d.s=1;d.y=top+h/2;top+=h+(id==='title'?14:0);place(d);});
const B=1020,G=16,GP=20,av=960;let ft=B,y=B;
const its=['orig','qual','var','size'].filter(id=>get(id).on).map(id=>({id,w:els[id].offsetWidth,h:els[id].offsetHeight}));
const tot=its.reduce((a,t)=>a+t.w+GP,-GP),k=Math.min(1,av/tot),rows=[];
if(its.length&&k>=.75)rows.push({k,w:tot*k,h:Math.max(...its.map(t=>t.h))*k,it:its});
else{let cur=null;its.forEach(t=>{if(!cur||cur.w+GP+t.w>av){cur={k:1,w:-GP,h:0,it:[]};rows.push(cur);}cur.it.push(t);cur.w+=t.w+GP;cur.h=Math.max(cur.h,t.h);});}
for(let i=rows.length-1;i>=0;i--){const r=rows[i];let x=60;r.cy=y-r.h/2;r.it.forEach(t=>{const d=get(t.id),s=Math.min(r.k,av/t.w);d.r=0;d.s=+s.toFixed(2);d.x=x+t.w*s/2;d.y=r.cy;x+=t.w*s+GP*r.k;place(d);});ft=Math.min(ft,y-r.h);y-=r.h+G;}
const zt=top+16,zb=Math.min(ft-8,B);
const ld=SL.filter(id=>els[id].querySelector('img')),n=ld.length;
const need=n?Math.max(...ld.map((id,i)=>els[id].offsetHeight*POS[n][i][2])):els.img.offsetHeight;
const nm=Math.round((zt+zb)/2),cp=+Math.max(.2,Math.min(1,(zb-zt)/(need||1))).toFixed(2);
if(st.ready&&(Math.abs(nm-st.m)>1||cp!==st.cap)){st.m=nm;st.cap=cp;arrange();}
if(wm.on){const h=els.wm.offsetHeight;wm.s=1;wm.r=0;wm.x=540;wm.y=nm+need*Math.min(st.f,cp)/2-h/2-36;place(wm);}
}
function fitText(id,cls,max,lh,lines,min){const t=els[id].querySelector('.'+cls);let f=max;t.style.fontSize=f+'px';while(t.scrollHeight>f*lh*lines+2&&f>min){f-=2;t.style.fontSize=f+'px';}}
function fitBadge(id){const e=els[id],t=e.querySelector('.badge span:last-child');let f=40;t.style.fontSize=f+'px';while(e.offsetWidth>900&&f>22){f-=2;t.style.fontSize=f+'px';}}
function fitAll(){fitTitle();fitText('tag','tag',50,1.1,2,32);['orig','qual','size'].forEach(fitBadge);}
function minimal(q){
st.mode='min';theme();st.f=1;st.m=620;st.L=LAY[0];
D.filter(d=>d.auto).forEach(d=>removeEl(d.id));
['title','tag'].forEach((id,i)=>{const d=get(id);d.x=540;d.y=[165,310][i];d.s=1;d.r=0;place(d);});
arrange();sizeChips();
fitAll();layRow();
const dc=get('deco');dc.s=2.4;dc.r=14;dc.x=1050+st.ox;dc.y=30-st.oy;place(dc);if(!q){$('#decoOn').checked=false;decoVis();qtSync();}
chips();sel(null);if(!q)toast('Mode minimal aktif');
}
$('#minb').onclick=()=>minimal();
function setLock(id,v){const d=get(id);if(v){d.lx=d.x;d.ly=d.y;d.ls=d.s;d.lr=d.r;}d.lock=v;els[id].classList.toggle('lk',v);if(st.sel===id)sel(id);}
$('#gd').onchange=()=>{$('#gl').style.display=$('#gd').checked?'block':'none';};$('#gd').onchange();
function fitTitle(){
const t=els.title.querySelector('.title'),raw=$('[data-t="title"]').value;
const mw=()=>{t.style.width='max-content';const w=t.offsetWidth;t.style.width='';return w;};
const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const two=(a,b)=>{t.innerHTML=esc(a)+'<span style="display:block;font-size:.7em">'+esc(b)+'</span>';};
t.textContent=raw;t.style.fontSize='116px';
const nl=raw.indexOf('\n');
if(nl>=0){two(raw.slice(0,nl),raw.slice(nl+1));t.style.whiteSpace='pre';t.style.fontSize=Math.max(48,Math.floor(116*Math.min(1,960/mw())))+'px';return;}
t.style.whiteSpace='nowrap';
const k=Math.min(1,960/mw());
if(116*k>=100){t.style.fontSize=Math.floor(116*k)+'px';return;}
const w=raw.trim().split(/\s+/);
if(w.length>1){
let lo=1,hi=w.length-1;
while(lo<hi){
const mid=Math.floor((lo+hi)/2);
two(w.slice(0,mid).join(' '),w.slice(mid).join(' '));const a=mw();
two(w.slice(0,mid+1).join(' '),w.slice(mid+1).join(' '));const b=mw();
if(a<=b)hi=mid;else lo=mid+1;
}
two(w.slice(0,lo).join(' '),w.slice(lo).join(' '));
const bw=mw(),f=Math.floor(116*Math.min(1,960/bw));
if(f>=56){t.style.fontSize=f+'px';return;}
}
t.textContent=raw;t.style.whiteSpace='normal';
let g=108;t.style.fontSize=g+'px';
while(t.scrollHeight>g*2.1&&g>48){g-=4;t.style.fontSize=g+'px';}
}
if(document.fonts)document.fonts.ready.then(()=>{fitAll();if(st.mode==='min')layRow();});
function setSize(W,H,g){
st.W=W;st.H=H;
st.LW=W>=H?Math.round(1080*W/H):1080;st.LH=W>=H?1080:Math.round(1080*H/W);
st.ox=(st.LW-1080)/2;st.oy=(st.LH-1080)/2;
for(const e of[stage,scaler]){e.style.width=st.LW+'px';e.style.height=st.LH+'px';}
inner.style.left=st.ox+'px';inner.style.top=st.oy+'px';
$('#szh').textContent='Ukuran hasil '+W+' x '+H+' px.';
fit();
if(g){if(st.mode==='rand')autoDeco(st.L||LAY[0]);else minimal(1);}
}
function cvChips(c){document.querySelectorAll('#cvc .chip').forEach(x=>x.classList.toggle('on',x===c));if(c.id!=='cvx')$('#cvr').style.display='none';}
document.querySelectorAll('#cvc [data-w]').forEach(c=>c.onclick=()=>{setSize(+c.dataset.w,+c.dataset.h,1);cvChips(c);});
$('#cvx').onclick=()=>{$('#cvr').style.display='flex';cvChips($('#cvx'));};
$('#cok').onclick=()=>{const W=Math.round(+$('#cw').value),H=Math.round(+$('#ch').value);if(!(W>=200&&H>=200&&W<=3000&&H<=3000)){toast('Ukuran 200 sampai 3000 px');return;}if(Math.max(W,H)>4*Math.min(W,H)){toast('Rasio maksimal 4:1');return;}setSize(W,H,1);};
setSize(1080,1080);
function syncOn(){document.querySelectorAll('[data-on]').forEach(i=>{const d=get(i.dataset.on);d.on=i.checked;place(d);});}
function decoVis(){const v=$('#decoOn').checked;D.filter(d=>d.id==='deco'||d.id.startsWith('rnd')).forEach(d=>{d.on=v;place(d);});}
$('#decoOn').onchange=decoVis;
syncOn();decoVis();
const WM={t:'',o:.4,img:'',on:true,v:2};
let wmT;
function wmSaveNow(){try{localStorage.setItem('wm',JSON.stringify(WM));}catch(_){toast('Watermark tidak tersimpan');}}
function wmSave(){clearTimeout(wmT);wmT=setTimeout(wmSaveNow,300);}
addEventListener('pagehide',()=>{clearTimeout(wmT);wmSaveNow();});
function wmApply(){
const d=get('wm'),e=els.wm,im=e.querySelector('img');
e.querySelector('span').textContent=WM.t;
if(WM.img){im.onload=()=>{if(st.mode==='min')layRow();};im.src=WM.img;im.style.display='block';}else{im.removeAttribute('src');im.style.display='none';}
e.style.opacity=WM.o;
d.on=WM.on&&!!(WM.t||WM.img);place(d);if(st.mode==='min')layRow();
wmSave();
}
try{const sv=JSON.parse(localStorage.getItem('wm')||'{}');if(sv.v!==2)delete sv.o;Object.assign(WM,sv,{v:2});}catch(_){}
$('#wmT').value=WM.t;$('#wmO').value=WM.o;$('#wmOn').checked=WM.on;
$('#wmT').oninput=e=>{WM.t=e.target.value;wmApply();if(st.sel==='wm')showText('wm');};
$('#wmO').oninput=e=>{WM.o=+e.target.value;wmApply();};
$('#wmOn').onchange=e=>{WM.on=e.target.checked;wmApply();};
$('#wmF').onchange=e=>{const f=e.target.files[0];if(!f)return;e.target.value='';const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{WM.img=fitImage(im,600,144,'image/png');wmApply();};im.onerror=()=>toast('Format logo tidak didukung');im.src=r.result;};r.onerror=()=>toast('Gagal baca logo, coba lagi');r.readAsDataURL(f);};
$('#wmX').onclick=()=>{WM.img='';wmApply();};
wmApply();
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{
const id=b.dataset.s;
if(st.tab===id){st.tab=null;panel.classList.remove('open');}
else{st.tab=id;panel.classList.add('open');$('#ptt').textContent=b.getAttribute('aria-label');}
document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.s===st.tab));
document.querySelectorAll('.sec').forEach(s=>s.classList.toggle('on',s.id==='s-'+st.tab));
}));
function toast(t){const o=$('#toast');o.textContent=t;o.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>o.style.display='none',2400);}
function saveBlob(blob,name){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);}
async function exp(type){
sel(null);
const mime=type==='jpg'?'image/jpeg':'image/png';
try{
if(document.fonts)await document.fonts.ready;
const cv=await html2canvas(stage,{width:st.LW,height:st.LH,scale:st.W/st.LW,logging:false,useCORS:true,backgroundColor:getComputedStyle(stage).getPropertyValue('--bg').trim(),onclone:doc=>{
const n=doc.getElementById('stage');n.classList.add('exporting');
for(let p=n.parentElement;p&&p!==doc.body;p=p.parentElement){p.style.cssText='transform:none;overflow:visible;position:static;width:'+st.LW+'px;height:'+st.LH+'px;aspect-ratio:auto;border-radius:0;box-shadow:none;margin:0;padding:0;display:block;background:none';}
}});
const blob=await new Promise(r=>cv.toBlob(r,mime,.95));
saveBlob(blob,'promo-'+st.W+'x'+st.H+'.'+type);
toast('Tersimpan di Download');
}catch(err){toast('Gagal ekspor, coba lagi');}
}
$('#ePng').onclick=()=>exp('png');
$('#eJpg').onclick=()=>exp('jpg');
function syncAll(){
qtSync();
document.querySelectorAll('[data-t]').forEach(i=>setText(i.dataset.t,i.value));
syncOn();decoVis();$('#gd').onchange();fitAll();
if(st.mode==='min')layRow();
}
const QT=[['Original','[data-on=orig]'],['Berkualitas','[data-on=qual]'],['Berat','[data-on=size]'],['Varian','[data-on=var]'],['Tagline','[data-on=tag]'],['Dekor','#decoOn'],['Watermark','#wmOn']];
function qtSync(){document.querySelectorAll('#qt .chip').forEach((c,i)=>c.classList.toggle('on',$(QT[i][1]).checked));}
QT.forEach(q=>{const c=document.createElement('button');c.className='chip';c.textContent=q[0];c.onclick=()=>{const i=$(q[1]);i.checked=!i.checked;i.dispatchEvent(new Event('change'));qtSync();};$('#qt').appendChild(c);});
document.querySelectorAll('[data-on],#decoOn,#wmOn').forEach(i=>i.addEventListener('change',qtSync));
qtSync();
minimal(1);st.ready=true;layRow();
window.addEventListener('load',()=>setTimeout(syncAll,80));
window.addEventListener('pageshow',e=>{if(e.persisted)syncAll();});
