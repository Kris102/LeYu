/* LeYu clip studio (creator tools only, loaded on demand by stuOpen in LeYu.html).
   Draws a section of the open song to a canvas frame by frame and writes an MP4 (H.264 + AAC) in the browser: WebCodecs for the encoding, stuMp4 for the file. */
(()=>{
const FMT={"9x16":["9:16","Reels, TikTok, Shorts",1080,1920],"4x5":["4:5","Instagram feed",1080,1350],"1x1":["1:1","Square",1080,1080],"16x9":["16:9","YouTube, X",1920,1080]};
const URLT="kris102.github.io/LeYu",FPS=30,LOGO=new Path2D("M12 2.5c5.5 0 9.5 3.9 9.5 8.9s-4 8.9-9.5 8.9c-1.2 0-2.4-.2-3.5-.6L3.5 21.5l1.3-4.2C3.3 15.7 2.5 13.7 2.5 11.4 2.5 6.4 6.5 2.5 12 2.5zM7.2 9.9v3h1.6v-3zM9.9 8.4v6h1.6v-6zM12.6 7.4v8h1.6v-8zM15.3 8.9v5h1.6v-5z");
/* everything you can set; kept for the next clip. dim/zoom/pan are per background, pos is per shape */
const O0={fmt:"9x16",bg:"flow",flc:"",dim:{},blur:{},zoom:{},pan:{},vm:"start",vo:1,vr:1,vt:1,al:"left",font:"sys",size:1,rs:1,ts:1,ls:1,wt:700,oth:"blur",sh:1,co:"#ffffff",cr:"#ffc2dc",ct:"#ffc07a",song:"row",ss:1,brand:1,url:1,bs:1,pos:{},end:1,es:3.5,em:"play",ek:"icon",eb:"same",vq:"quick",kr:"",safe:1,gd:1,sv:0};
const O=JSON.parse(JSON.stringify(O0));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
let D=null,cv,cx,a=0,b=0,t0=0,t1=0,aud=null,audName="",audShift=0,audVid=0,img=null,photo=null,pic=null,vid=null,vShift=0,own="",gl=null,FC=flPal(""),LC=new Map,SP=new Map,playT=null,job=null,sid=null,lastUrl="",HB={},guide=null,sel="";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mmss=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+":"+(s<9.95?"0":"")+s.toFixed(1)};
const lt=i=>L[i].t+off,lineEnd=i=>i+1<L.length?lt(i+1):lt(i)+4;
const total=()=>t1-t0+(O.end?O.es:0);

/* ---------- text ---------- */
/* each style names the matching font for the song's script first, so Chinese, Japanese and Korean follow the look too */
const FONTS={sys:["Clean",'-apple-system,BlinkMacSystemFont,"SF Pro Display"',{ja:'"Hiragino Sans","Yu Gothic","Noto Sans JP"',ko:'"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR"',zh:'"PingFang SC","Microsoft YaHei","Noto Sans SC"',zt:'"PingFang TC","Microsoft JhengHei","Noto Sans TC"'}],
 round:["Rounded",'"SF Pro Rounded",ui-rounded,"Arial Rounded MT Bold"',{ja:'"Hiragino Maru Gothic ProN","Hiragino Maru Gothic Pro"',ko:'"Apple SD Gothic Neo"',zh:'"Yuanti SC","PingFang SC"',zt:'"Yuanti TC","PingFang TC"'}],
 serif:["Serif",'"New York",ui-serif,Georgia',{ja:'"Hiragino Mincho ProN","Yu Mincho"',ko:'"Nanum Myeongjo","AppleMyungjo","Batang"',zh:'"Songti SC","STSong","SimSun"',zt:'"Songti TC","LiSong Pro","PMingLiU"'}],
 hand:["Brush",'"Bradley Hand","Segoe Print"',{ja:'"Klee","YuKyokasho"',ko:'"Nanum Pen Script","Nanum Brush Script"',zh:'"Kaiti SC","STKaiti","KaiTi"',zt:'"Kaiti TC","BiauKai","DFKai-SB"'}],
 wide:["Poster",'"Dela Gothic One",Impact',{ja:'"Dela Gothic One"',ko:'"Apple SD Gothic Neo"',zh:'"Dela Gothic One","PingFang SC"',zt:'"Dela Gothic One","PingFang TC"'}],
 own:["Your font",'"LeYu clip font"',{}]};
const fam=k=>{const g=lg(song),q=g=="zh"&&zhTr()?"zt":g,F=FONTS[k||O.font]||FONTS.sys;return[F[1],F[2][q],FONTS.sys[1],FONTS.sys[2][q],'"Helvetica Neue",system-ui,sans-serif'].filter(Boolean).join(",")};
const font=(c,w,px,k)=>c.font=w+" "+px+"px "+fam(k);
/* A lyric line as words made of units {t: text, rt: reading above it} */
function lineWords(l){const g=lg(song),o=l.o||"",up=O.vr&&O.vo/* readings can only sit above lyrics that are shown */,ko=g=="ko"&&/[가-힣]/.test(o),r=ko&&O.kr!="word"?krRom(o,1):ko&&!l.r?krRom(o):l.r||"";let el=wd(o,l.w),ab=false;zcEl(el,o);
 /* Japanese: place each reading over its kanji, joining word pieces a reading runs across (見|上げ) */
 if(up&&r&&g=="ja"&&/[\u4e00-\u9fff]/.test(o)){let A=null;try{A=fgAlign(o,r)}catch(e){}if(A&&A.length){const C=[...o],cut=new Set([0,C.length]);let n=0;[...el.childNodes].forEach(k=>{cut.add(n);n+=[...k.textContent].length});if(n==C.length){A.forEach(x=>{for(let i=x.s+1;i<x.e;i++)cut.delete(i)});
  const B=[...cut].sort((x,y)=>x-y),W=[];for(let i=0;i+1<B.length;i++){const U=[];let p=B[i];A.filter(x=>x.s>=B[i]&&x.e<=B[i+1]).forEach(x=>{if(x.s>p)U.push({t:C.slice(p,x.s).join(""),rt:""});U.push({t:C.slice(x.s,x.e).join(""),rt:x.rd});p=x.e});if(p<B[i+1])U.push({t:C.slice(p,B[i+1]).join(""),rt:""});W.push(U)}return{W,ab:true,r:""}}}}
 if(up&&r&&/[\u4e00-\u9fff]/.test(o)){try{if(g=="zh")ab=zpyRuby(el,r);else if(g=="ja")ab=fgRuby(el,o,r)}catch(e){}}
 const W=[...el.childNodes].map(n=>{if(n.nodeType==3)return[{t:n.data,rt:""}];return[...n.childNodes].flatMap(k=>k.nodeName=="RUBY"?[{t:k.firstChild.data||k.firstChild.textContent,rt:k.querySelector("rt").textContent}]:[{t:k.textContent,rt:""}])});
 /* Korean: each syllable's sound above its own block, linking sounds across the whole word (한번의 → han beo nui) */
 if(up&&ko&&O.kr=="above"){const Y=[];o.replace(/[가-힣]+/g,w=>{Y.push(...krRom(w,1).split("-"))});let n=0;
  const K=W.map(U=>U.flatMap(u=>(u.t.match(/[가-힣]|[^가-힣]+/g)||[]).map(t=>({t,rt:/[가-힣]/.test(t)?Y[n++]||"":""}))));if(n==Y.length)return{W:K,ab:true,r:""}}
 return{W,ab,r:O.vr&&!ab&&r&&r.trim().toLowerCase()!=o.trim().toLowerCase()?r:""}}
/* Wrap words into rows no wider than max; each row is {w, U:[{t,rt,x,w,n0,n1}]} where n0/n1 count the sung characters before and after it */
function wrap(W,max,px,wt,rpx){const c=cx,R=[];let row={w:0,U:[]},n=0;const push=()=>{while(row.U.length&&!row.U[row.U.length-1].t.trim()){row.w-=row.U.pop().w}if(row.U.length)R.push(row);row={w:0,U:[]}};
 const mu=u=>{font(c,wt,px);let w=c.measureText(u.t).width;if(u.rt){font(c,600,rpx);w=Math.max(w,c.measureText(u.rt).width+rpx*.45)}return w};
 const cut=[];W.forEach(w=>{const S=w.map(u=>({...u,w:mu(u)})),tw=S.reduce((x,u)=>x+u.w,0);if(tw>max)S.flatMap(u=>u.w>max?[...u.t].map(ch=>({t:ch,rt:"",w:mu({t:ch})})):[u]).forEach(u=>cut.push([u]));else cut.push(S)});
 cut.forEach(S=>{const tw=S.reduce((x,u)=>x+u.w,0);if(row.w+tw>max&&S.some(u=>u.t.trim())&&row.U.length)push();S.forEach(u=>{if(!u.t.trim()&&!row.U.length)return;const k=[...u.t.replace(/\s/g,"")].length;u.x=row.w;u.n0=n;n+=k;u.n1=n;row.U.push(u);row.w+=u.w})});push();return{R,n}}
/* Vertical clips: the part Instagram leaves free, measured from real Reels on an iPhone. The video fills the height, so about 47 px are cut off each side;
   the tabs end at 215, the buttons start at x 922 / y 1184, and the account name starts at 1685 (a little more is kept free for a second row there). */
const SZ={t:240,b:1610,l:92,r:905,R:988,y:1165},safeOn=()=>!!O.safe&&O.fmt=="9x16";
const RW=()=>{const[,,W,H]=FMT[O.fmt],m=W>H?W*.06:W*.08;if(safeOn())return O.al=="center"?{x:W-SZ.r,w:2*SZ.r-W,m}:{x:SZ.l,w:SZ.r-SZ.l,m};return W>H&&O.song=="big"?{x:W*.44,w:W*.5,m}:{x:m,w:W-2*m,m}};
/* how wide the lyrics may be right now */
let LW=0;
function layout(i,room){const K=i+"/"+Math.round(room)+"/"+LW;let y=LC.get(K);if(y)return y;if(LC.size>400)LC.clear();let k=1;do{y=layoutAt(i,k);k*=.92}while(y.h>room&&k>.3);y.W=LW;y.K=K;LC.set(K,y);return y}
function layoutAt(i,k){const l=L[i],[,,W,H]=FMT[O.fmt],wide=W>H,S=(wide?84:W/H<.7?100:90)*O.size*k,max=LW,P=[],w2=Math.min(600,O.wt);
 const q=lineWords(l),tr=O.vt?trOf(l):"",sp=t=>t.split(/(\s+)/).filter(Boolean).map(t=>[{t,rt:""}]);let h=0;
 const add=(x,px,wt,rpx,col,kar,gap)=>{if(!x.R.length)return;h+=h?gap:0;x.R.forEach((r,j)=>{if(j)h+=px*(O.ls-1)*.6+(rpx?px*.08:0);const rh=(rpx?rpx*1.25:0)+px*1.24;P.push({...r,y:h,h:rh,px,wt,rpx,col,kar,n:x.n});h+=rh})};
 const R=S*.4*O.rs;if(O.vo&&l.o)add(wrap(q.W,max,S,O.wt,q.ab?R:0),S,O.wt,q.ab?R:0,O.co,1,0);
 if(q.r){const z=S*(O.vo?.48*O.rs:.8);add(wrap(sp(q.r),max,z,w2),z,w2,0,O.vo?O.cr:O.co,1,S*.1)}
 if(tr){const z=S*.46*O.ts;add(wrap(sp(tr),max,z,w2),z,w2,0,O.ct,0,S*.16)}
 if(!P.length)h=S*.6;return{P,h,gap:S*(wide?.5:.62)*O.ls,S}}
/* how much of the line is sung at song time p (0..1); lines without word timing are simply lit */
function sung(l,p){const k=l.k||KE.get(l);if(!k)return 1;const q=p-off;let s=0,n=0;for(const[x,y,i,j]of k){const m=j-i;n+=m;s+=q>=y?m:q>x&&y>x?m*(q-x)/(y-x):0}return n?s/n:1}
function drawLine(c,y,x,top,al,f){const RG={w:y.W};y.P.forEach(r=>{const x0=x+(O.al=="left"?0:O.al=="right"?RG.w-r.w:(RG.w-r.w)/2),base=top+r.y+(r.rpx?r.rpx*1.25:0)+r.px*.95,N=f*r.n;
  r.U.forEach(u=>{const x=x0+u.x;if(!u.t.trim())return;const fr=r.kar?clamp((N-u.n0)/Math.max(1,u.n1-u.n0),0,1):1,put=()=>{font(c,r.wt,r.px);c.fillStyle=y.ink||r.col;c.textAlign="center";c.fillText(u.t,x+u.w/2,base);if(u.rt){font(c,600,r.rpx);c.fillStyle=y.ink||O.cr;c.fillText(u.rt,x+u.w/2,base-r.px*.95-r.rpx*.02)}};
   if(fr<1){c.globalAlpha=al*.4;put()}if(fr>0){c.save();if(fr<1){c.beginPath();c.rect(x-1,top+r.y-r.px,u.w*fr+1,r.h+r.px*2);c.clip()}c.globalAlpha=al;put();c.restore()}})});c.globalAlpha=1}
/* blurred copy of a line: the waiting lines (as on the lyrics page) and the soft shadow behind the sung one */
function sprite(y,kind){const K=kind+y.K;let s=SP.get(K);if(s)return s;const p=70,q=document.createElement("canvas"),z=document.createElement("canvas"),px=kind=="s"?16:3.2;q.width=z.width=Math.ceil(LW+p*2);q.height=z.height=Math.ceil(y.h+p*2);
 const g=q.getContext("2d");g.textBaseline="alphabetic";drawLine(g,kind=="s"?{...y,ink:"#000"}:y,p,p,1,1);const e=z.getContext("2d");e.filter="blur("+px+"px)";e.drawImage(q,0,0);if(SP.size>60)SP.clear();s={c:z,p};SP.set(K,s);return s}

/* ---------- backgrounds ---------- */
function flow(t,W,H){if(!gl){const S=window.GLSRC;if(!S)return null;const e=document.createElement("canvas"),g=e.getContext("webgl2",{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return null;const P=g.createProgram();
  for(const[t,s]of[[g.VERTEX_SHADER,"#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.0-1.0,0.0,1.0);}"],[g.FRAGMENT_SHADER,S.F]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(P,h)}
  g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);g.bindVertexArray(g.createVertexArray());const U=n=>g.getUniformLocation(P,n);
  for(const[k,v]of Object.entries(S.CONFIG))if(typeof v!="string")g.uniform1f(U("u"+k[0].toUpperCase()+k.slice(1)),v);gl={e,g,U}}
 const{e,g,U}=gl;if(e.width!=W||e.height!=H){e.width=W;e.height=H}if(gl.p!==FC){gl.p=FC;for(const k in FC)g.uniform3f(U(k=="bgColor"?"uBg":"u"+k[0].toUpperCase()+k.slice(1)),...FC[k].map(v=>v/255))}
 g.viewport(0,0,W,H);g.uniform2f(U("iResolution"),W,H);g.uniform1f(U("iTime"),t);g.uniform2f(U("iMouse"),0,0);g.drawArrays(g.TRIANGLES,0,3);return e}
async function flowCol(){const v=O.flc;const p=await flGet(v,song&&song.cover);if(v===O.flc)FC=p}
const iw=im=>im.videoWidth||im.naturalWidth||im.width,ih=im=>im.videoHeight||im.naturalHeight||im.height;
/* fill the frame; px/py (0 to 1) choose which part shows */
function cover(c,im,W,H,z,px=.5,py=.5){const w=iw(im),h=ih(im);if(!w)return;const k=Math.max(W/w,H/h)*z;c.drawImage(im,(W-w*k)*px,(H-h*k)*py,w*k,h*k)}
let moveC=null,softC=null,grainC=null;
function moving(c,t,W,H){if(!moveC||moveC.im!==img){const n=300,s=document.createElement("canvas"),q=document.createElement("canvas");s.width=s.height=24;s.getContext("2d").drawImage(img,0,0,24,24);q.width=q.height=n;const g=q.getContext("2d");g.filter="blur(16px) saturate(1.55)";g.imageSmoothingQuality="high";g.drawImage(s,-40,-40,n+80,n+80);q.im=img;/* soft-edged copy for the pieces that drift on top */const f=document.createElement("canvas");f.width=f.height=n;const h=f.getContext("2d");h.drawImage(q,0,0);const m=h.createRadialGradient(n/2,n/2,n*.12,n/2,n/2,n*.5);m.addColorStop(0,"#000");m.addColorStop(1,"rgba(0,0,0,0)");h.globalCompositeOperation="destination-in";h.fillStyle=m;h.fillRect(0,0,n,n);q.soft=f;moveC=q}
 /* three slow copies of the blurred cover, turning past each other */
 const M=Math.hypot(W,H),put=(x,y,s,r,al,im=moveC)=>{c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(r);c.drawImage(im,-s/2,-s/2,s,s);c.restore()};c.save();c.imageSmoothingQuality="high";
 put(W/2,H/2,M*1.5,t*.07,1);put(W*(.5+.34*Math.cos(t*.23)),H*(.5+.3*Math.sin(t*.19)),M*1.5,-t*.12+2,.8,moveC.soft);put(W*(.5+.38*Math.sin(t*.17+1)),H*(.5+.34*Math.cos(t*.21+2)),M*1.35,t*.15+4,.7,moveC.soft);c.restore()}
const srcOf=()=>O.bg=="photo"?photo:O.bg=="pic"?pic:O.bg=="video"?vid&&vid.el:img;
/* how dark the picture has to be for white text to read well (7:1 on the bright parts) */
function autoDim(k,im){if(!im||!iw(im))return{flow:.18}[k]??.45;try{const c=document.createElement("canvas");c.width=c.height=24;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,24,24);const d=x.getImageData(0,0,24,24).data,P=[];for(let i=0;i<d.length;i+=4)P.push([d[i],d[i+1],d[i+2]]);P.sort((a,b)=>lum(b)-lum(a));const n=P.length>>2,q=P.slice(0,n).reduce((a,p)=>a.map((v,i)=>v+p[i]/n),[0,0,0]);
  let a=k=="move"?.12:.2;while(a<.72&&crt([255,255,255],q.map(v=>v*(1-a)))<(k=="move"?6:7))a+=.02;return Math.round(a*100)/100}catch(e){return .45}}
const AD={};const dimOf=()=>O.dim[O.bg]??(O.bg=="flow"?.18:AD[O.bg]??.45);
function setDims(){AD.move=AD.art=autoDim("move",img);AD.art=autoDim("art",img);AD.photo=autoDim("photo",photo);AD.pic=autoDim("pic",pic);if(vid)AD.video=autoDim("video",vid.el)}
function bg(c,t,W,H){c.fillStyle="#0b0a11";c.fillRect(0,0,W,H);const k=O.bg,im=srcOf();
 if(k=="flow"){const e=flow(20+t,W,H);if(e)c.drawImage(e,0,0)}else if(k=="move"&&img)moving(c,20+t,W,H);
 else if(im){const p=O.pan[k]||[.5,.5],z=(O.zoom[k]||1)*(k=="video"?1:1.02+.05*t/Math.max(8,total())),B=O.blur[k]||0;
  if(B){const q=1+B/5,w=Math.ceil(W/q),h=Math.ceil(H/q);if(!softC)softC=document.createElement("canvas");if(softC.width!=w||softC.height!=h){softC.width=w;softC.height=h}const g=softC.getContext("2d");g.filter="blur("+(B/q).toFixed(2)+"px)";cover(g,im,w,h,z*1.06,p[0],p[1]);g.filter="none";c.save();c.imageSmoothingQuality="high";c.drawImage(softC,-W*.02,-H*.02,W*1.04,H*1.04);c.restore()}
  else cover(c,im,W,H,z,p[0],p[1])}
 c.fillStyle="rgba(6,5,12,"+dimOf()+")";c.fillRect(0,0,W,H);
 if(k!="flow"){/* a little shade top and bottom, where the song and the logo sit */const g=c.createLinearGradient(0,0,0,H);[[0,.34],[.25,0],[.72,0],[1,.38]].forEach(([p,v])=>g.addColorStop(p,"rgba(4,4,10,"+v+")"));c.fillStyle=g;c.fillRect(0,0,W,H)}
 /* fine grain keeps smooth colours from showing bands after compression */
 if(k=="move"||k=="flow"){if(!grainC){grainC=document.createElement("canvas");grainC.width=grainC.height=256;const g=grainC.getContext("2d"),d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9}g.putImageData(d,0,0)}c.fillStyle=c.createPattern(grainC,"repeat");c.fillRect(0,0,W,H)}}

/* ---------- song, logo and the whole frame ---------- */
function logo(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s/24,s/24);c.fillStyle=col;c.fill(LOGO,"evenodd");c.restore()}
function fit(c,s,wt,px,max){font(c,wt,px,"sys");if(c.measureText(s).width<=max)return s;while(s.length>1&&c.measureText(s+"…").width>max)s=[...s].slice(0,-1).join("");return s+"…"}
function art(c,x,y,s){c.save();c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=s*.16;c.shadowOffsetY=s*.05;c.fillStyle="#222";c.beginPath();c.roundRect(x,y,s,s,s*.075);c.fill();c.restore();c.save();c.beginPath();c.roundRect(x,y,s,s,s*.075);c.clip();if(img)cover2(c,img,x,y,s);else{c.fillStyle="#f3b6cf";c.fillRect(x,y,s,s);logo(c,x+s*.2,y+s*.2,s*.6,"#2a1420")}c.restore()}
const cover2=(c,im,x,y,s)=>{const w=iw(im),h=ih(im),m=Math.min(w,h);c.drawImage(im,(w-m)/2,(h-m)/2,m,m,x,y,s,s)};
/* where a movable piece sits: its own spot if you dragged it (the centre, as a share of the frame), else the default */
const spot=(k,x,y,w,h,W,H)=>{const p=(O.pos[O.fmt]||{})[k];return p?[p[0]*W-w/2,p[1]*H-h/2]:[x,y]};
const alX=(w,R)=>O.al=="left"?R.x:O.al=="right"?R.x+R.w-w:R.x+(R.w-w)/2;
function songBox(c,W,H,wide,tall){const big=O.song=="big",T=(song.title||"Untitled").trim(),A=(song.artist||"").trim(),z=O.ss;
 if(big){const s=(wide?H*.46:safeOn()?W*.4:tall?W*.44:H*.27)*z,px=(wide?46:50)*z,m=wide?W*.32:W*.8,ti=fit(c,T,700,px,m),w1=c.measureText(ti).width,ar=fit(c,A,500,px*.76,m),w=Math.max(s,w1,c.measureText(ar).width),h=s+px*(ar?2.65:1.6);
  return{w,h,put(x,y){const f=q=>wide||O.al=="center"?x+(w-q)/2:O.al=="left"?x:x+w-q;art(c,f(s),y,s);c.textAlign="left";c.fillStyle="#fff";font(c,700,px,"sys");c.fillText(ti,f(w1),y+s+px*1.35);if(ar){c.fillStyle="rgba(255,255,255,.7)";font(c,500,px*.76,"sys");c.fillText(ar,f(c.measureText(ar).width),y+s+px*2.4)}}}}
 const s=(wide?104:124)*z,m=wide?W*.3:W*.62,ti=fit(c,T,700,s*.36,m),w1=c.measureText(ti).width,ar=fit(c,A,500,s*.29,m),w=s*1.22+Math.max(w1,c.measureText(ar).width);
 return{w,h:s,put(x,y){art(c,x,y,s);c.textAlign="left";c.fillStyle="#fff";font(c,700,s*.36,"sys");c.fillText(ti,x+s*1.22,y+s*(ar?.44:.62));if(ar){c.fillStyle="rgba(255,255,255,.7)";font(c,500,s*.29,"sys");c.fillText(ar,x+s*1.22,y+s*.83)}}}}
function brandBox(c,wide){const s=(wide?48:52)*O.bs;font(c,800,s*.86,"sys");const w1=c.measureText("LeYu").width;font(c,600,s*.5,"sys");const w2=O.url?s*.42+c.measureText(URLT).width:0;return{w:s*1.18+w1+w2,h:s,put(x,y){logo(c,x,y,s,"#fff");c.textAlign="left";c.fillStyle="#fff";font(c,800,s*.86,"sys");c.fillText("LeYu",x+s*1.18,y+s*.8);if(O.url){c.fillStyle="rgba(255,255,255,.72)";font(c,600,s*.5,"sys");c.fillText(URLT,x+s*1.18+w1+s*.42,y+s*.77)}}}}
let layC=null;
/* the last line sung before the clip ends, when lyrics keep going during the ending */
const lastEnd=()=>{let i=b;while(i+1<L.length&&lt(i+1)<t1+O.es-.3)i++;return i};
/* the app icon: white logo on a black rounded tile, as in the browser tab */
function tile(c,x,y,s){c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=s*.22;c.shadowOffsetY=s*.07;c.fillStyle="#000";c.beginPath();c.roundRect(x,y,s,s,s*.22);c.fill();c.restore();c.save();c.strokeStyle="rgba(255,255,255,.16)";c.lineWidth=Math.max(1.5,s*.008);c.beginPath();c.roundRect(x,y,s,s,s*.22);c.stroke();c.restore();logo(c,x+s*.125,y+s*.125,s*.75,"#fff")}
function endCard(c,W,H,wide,q){const k=wide||H<=W*1.1?.84:1,s=236*k,A=(d)=>ease((q-d)/.5),icon=O.ek=="icon",gap=icon?s*.3:s*.12,nm=124*k,tg=44*k,ur=36*k,h=s+gap+nm*.8+tg*1.75+ur*3.1;let y=(safeOn()?SZ.t+SZ.b:H)/2-h/2;c.textAlign="center";
 {const e=A(0),z=.86+.14*e;c.save();c.globalAlpha=e;c.translate(W/2,y+s/2);c.scale(z,z);if(icon)tile(c,-s/2,-s/2,s);else logo(c,-s/2,-s/2,s,"#fff");c.restore();c.textAlign="center"}
 y+=s+gap+nm*.76;{const e=A(.1);c.globalAlpha=e;c.fillStyle="#fff";font(c,800,nm,"sys");try{c.letterSpacing=-nm*.025+"px"}catch(z){}c.fillText("LeYu",W/2,y+(1-e)*26);try{c.letterSpacing="0px"}catch(z){}}
 y+=tg*1.75;{const e=A(.2);c.globalAlpha=e*.78;font(c,500,tg,"sys");c.fillText("Learn languages through songs",W/2,y+(1-e)*22)}
 y+=ur*1.55;{const e=A(.32);font(c,600,ur,"sys");const w=c.measureText(URLT).width+ur*2,hh=ur*2.05,oy=(1-e)*18;c.globalAlpha=e;c.fillStyle="rgba(255,255,255,.13)";c.beginPath();c.roundRect(W/2-w/2,y+oy,w,hh,hh/2);c.fill();c.fillStyle="#fff";c.fillText(URLT,W/2,y+oy+hh*.66)}}
/* small ending for when the lyrics keep going */
function miniEnd(c,wide){const s=(wide?120:136),px=s*.44;font(c,800,px,"sys");const w1=c.measureText("LeYu").width;font(c,600,s*.27,"sys");const w=s*1.24+Math.max(w1,c.measureText(URLT).width);return{w,h:s,put(x,y){if(O.ek=="icon")tile(c,x,y,s);else logo(c,x,y,s,"#fff");c.textAlign="left";c.fillStyle="#fff";font(c,800,px,"sys");c.fillText("LeYu",x+s*1.24,y+s*.47);c.fillStyle="rgba(255,255,255,.75)";font(c,600,s*.27,"sys");c.fillText(URLT,x+s*1.24,y+s*.84)}}}
/* preview only: what Instagram draws over a Reel. Positions are a phone's own (924 wide), scaled the way it scales the video */
function appUI(c,W,H){const Z=SZ,k=.9375;c.save();c.setLineDash([]);c.fillStyle="rgba(4,4,10,.6)";c.fillRect(0,0,47,H);c.fillRect(W-47,0,47,H);
 const P=()=>{c.moveTo(Z.l,Z.t);c.lineTo(Z.R,Z.t);c.lineTo(Z.R,Z.y);c.lineTo(Z.r,Z.y);c.lineTo(Z.r,Z.b);c.lineTo(Z.l,Z.b);c.closePath()};
 c.fillStyle="rgba(243,182,207,.09)";c.beginPath();c.rect(47,0,W-94,H);P();c.fill("evenodd");c.strokeStyle="rgba(243,182,207,.75)";c.lineWidth=3;c.setLineDash([16,12]);c.beginPath();P();c.stroke();c.setLineDash([]);
 c.scale(1/k,1/k);c.translate(44.25,0);c.globalAlpha=.8;c.fillStyle=c.strokeStyle="#fff";c.textAlign="left";c.textBaseline="alphabetic";c.lineWidth=5;c.lineJoin=c.lineCap="round";
 const L=(...a)=>{c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},T=(t,x,y,w,px,al)=>{c.globalAlpha=al;font(c,w,px,"sys");c.fillText(t,x,y)};
 L([100,150],[78,171],[100,192]);T("Reels",218,190,700,54,.8);T("Friends",395,190,700,54,.45);[616,651,686].forEach(x=>{c.beginPath();c.arc(x,171,21,0,7);c.fill()});c.globalAlpha=.8;
 const X=851;c.beginPath();c.moveTo(X,1163);c.bezierCurveTo(X-70,1112,X-14,1092,X,1122);c.bezierCurveTo(X+14,1092,X+70,1112,X,1163);c.stroke();
 c.beginPath();c.arc(X,1249,25,.75,6.0);c.lineTo(X+25,1272);c.closePath();c.stroke();
 L([X-24,1364],[X-24,1356],[X-12,1344],[X+12,1344]);L([X+2,1332],[X+14,1344],[X+2,1356]);L([X+24,1360],[X+24,1368],[X+12,1382],[X-12,1382]);L([X-2,1370],[X-14,1382],[X-2,1394]);
 c.beginPath();c.moveTo(X-26,1456);c.lineTo(X+27,1456);c.lineTo(X+1,1502);c.lineTo(X-7,1478);c.closePath();c.stroke();
 L([X-21,1567],[X+22,1567],[X+22,1613],[X,1594],[X-21,1613],[X-21,1567]);L([X-22,1685],[X+22,1685]);L([X-22,1703],[X+10,1703]);
 c.beginPath();c.arc(80,1623,41,0,7);c.fill();T("your account",143,1610,600,29,.8);T("Artist · Song",181,1649,400,26,.5);T("Your caption …",39,1720,400,29,.8);
 c.globalAlpha=.4;c.fillRect(0,1777,924,5);c.restore()}
/* pieces you dragged to where the app would cover them */
const under=()=>{if(O.fmt!="9x16")return[];const P=O.pos["9x16"]||{};return["song","brand","ly"].filter(k=>{const h=HB[k];if(!h||!P[k])return 0;const[x,y,w,g]=h,z=4;return y<SZ.t-z||y+g>SZ.b+z||x<SZ.l-z||x+w>SZ.R+z||x+w>SZ.r+z&&y+g>SZ.y+(k=="ly"?100:0)})};
/* one frame: t seconds into the clip */
function draw(c,t){const[,,W,H]=FMT[O.fmt],wide=W>H,tall=H/W>1.5,len=t1-t0,p=t0+(O.end&&O.em=="lyrics"?t:Math.min(t,len)),R=RW(),big=O.song=="big";bg(c,t,W,H);c.textBaseline="alphabetic";const hb={};
 const eo=O.end?ease((t-len+.15)/.45):0,go=O.end&&O.em=="lyrics";c.save();if(eo>0&&!go){c.globalAlpha=eo*(O.eb=="black"?1:O.bg=="flow"||O.bg=="move"?.35:.55);c.fillStyle="#000";c.fillRect(0,0,W,H)}
 if(eo<1||go){const lay=go?1:1-eo,zz=go?lastEnd():b;let top=tall?H*.125:H*(wide?.09:.075),bot=tall?H*.82:H*(wide?.9:.925);if(safeOn()){top=SZ.t;bot=SZ.b}
  /* the lyrics keep clear of the song and the logo, wherever you put them: at the top, at the bottom, or (in the middle) on their own */
  const T0=top,B0=bot,room_=(k,y,h,up)=>{const g=H*.03,m=(y+h/2-T0)/(B0-T0),mv=(O.pos[O.fmt]||{})[k];if(!mv?up:m<.33)top=Math.max(top,Math.min(y+h,T0+(B0-T0)*.4)+g);else if(!mv||m>.62)bot=Math.min(bot,Math.max(y,T0+(B0-T0)*.55)-g)};
  c.globalAlpha=lay;
  if(O.song!="off"){const s=songBox(c,W,H,wide,tall),df=wide?[big?R.m+(W*.36-s.w)/2-W*.02:R.m,big?(H-s.h)/2:H*.93-s.h]:[alX(s.w,R),top],[x,y]=spot("song",...df,s.w,s.h,W,H);s.put(x,y);hb.song=[x,y,s.w,s.h];if(!wide)room_("song",y,s.h,1)}
  if(O.brand){const s=brandBox(c,wide),df=wide?[W-R.m-s.w,H*.93-s.h]:[alX(s.w,R),bot-s.h],[x,y]=spot("brand",...df,s.w,s.h,W,H);if(!go||eo<1){c.globalAlpha=lay*(go?1-eo:1);s.put(x,y);c.globalAlpha=lay}hb.brand=[x,y,s.w,s.h];if(!wide)room_("brand",y,s.h,0)}
  if(go&&eo>0){const s=miniEnd(c,wide),y=wide?H*.95-s.h:(safeOn()?SZ.b:tall?H*.84:H*.95)-s.h,x=wide?W-R.m-s.w:alX(s.w,R);c.globalAlpha=eo;s.put(x,y+(1-eo)*24);c.globalAlpha=lay;if(!wide)bot-=(bot-Math.min(bot,y-H*.025))*eo}
  if(wide&&(O.brand||O.song=="row"))bot=H*.8;
  /* lyrics: the sung line sits in the middle of the space that is left */
  /* lyrics that end above the like button may use the full width */
  const Q=safeOn()&&bot<=SZ.y+100?O.al=="center"?{x:W-SZ.R,w:2*SZ.R-W}:{x:SZ.l,w:SZ.R-SZ.l}:R;LW=Q.w;
  let cur=-1;for(let i=a;i<=zz;i++)if(lt(i)<=p+.02)cur=i;const room=bot-top,k=cur<a?a:cur,C=[];let y=0;for(let i=a;i<=zz;i++){const q=layout(i,room);C[i]=y+q.h/2;y+=q.h+q.gap}
  const q0=(O.pos[O.fmt]||{}).ly,X=Q.x+(q0?(q0[0]-.5)*W:0),dy=q0?(q0[1]-.5)*H:0;top+=dy;bot+=dy;const mid=(top+bot)/2;hb.ly=[X,top,Q.w,room];
  const e=k>a&&cur>=a?ease((p-lt(k)+.1)/.42):1,foc=k>a?C[k-1]+(C[k]-C[k-1])*e:C[k];
  /* the waiting lines go on their own layer that fades out towards the song and the logo */
  if(!layC)layC=document.createElement("canvas");if(layC.width!=W||layC.height!=H){layC.width=W;layC.height=H}const lx=layC.getContext("2d");lx.globalCompositeOperation="source-over";lx.globalAlpha=1;lx.clearRect(0,0,W,H);const sung_=[];
  for(let i=a;i<=zz;i++){const q=layout(i,room),tp=mid+C[i]-foc-q.h/2,bt=tp+q.h;if(bt<top-40||tp>bot+40)continue;const on=cur>=a?i==k?e:i==k-1?1-e:0:0
   if(on<1&&O.oth!="hide"){const v=(1-on)*.36;if(O.oth=="blur"){const s=sprite(q,"b");lx.globalAlpha=v;lx.drawImage(s.c,X-s.p,tp-s.p)}else{lx.textBaseline="alphabetic";drawLine(lx,q,X,tp,v,1)}}
   if(on>0)sung_.push(()=>{if(O.sh){const s=sprite(q,"s");c.globalAlpha=lay*on*.6;c.drawImage(s.c,X-s.p,tp-s.p+3)}drawLine(c,q,X,tp,lay*on,i==k&&cur>=a?sung(L[i],p):1)})}
  {const f=Math.min(110,room*.16),g=lx.createLinearGradient(0,top-20,0,bot+20),n=f/(room+40);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(n,"#000");g.addColorStop(1-n,"#000");g.addColorStop(1,"rgba(0,0,0,0)");lx.globalAlpha=1;lx.globalCompositeOperation="destination-in";lx.fillStyle=g;lx.fillRect(0,0,W,H);c.globalAlpha=lay;c.drawImage(layC,0,0);sung_.forEach(f=>f())}}
 if(eo>0&&!go)endCard(c,W,H,wide,t-len+.15);
 c.restore();
 /* on the preview only: what is selected, and the lines it snaps to */
 if(c===cx){HB=eo<.5?hb:{};if(O.gd&&O.fmt=="9x16"&&!job&&!rec)appUI(c,W,H);if(!playT&&sel&&HB[sel]){const[x,y,w,h]=HB[sel];c.save();c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=3;c.setLineDash([14,10]);c.beginPath();c.roundRect(x-14,y-14,w+28,h+28,16);c.stroke();c.restore()}
  if(guide){c.save();c.strokeStyle="#f3b6cf";c.lineWidth=3;guide.forEach(([k,v])=>{c.beginPath();if(k=="x"){c.moveTo(v,0);c.lineTo(v,H)}else{c.moveTo(0,v);c.lineTo(W,v)}c.stroke()});c.restore()}}}

/* ---------- your own image behind the lyrics ---------- */
/* kept in this browser for the next clip */
const picDB=async(m,v)=>new Promise(r=>{try{const q=indexedDB.open("leyu_clip",1);q.onupgradeneeded=()=>q.result.createObjectStore("f");q.onerror=()=>r(null);q.onsuccess=()=>{const t=q.result.transaction("f",m=="get"?"readonly":"readwrite"),o=t.objectStore("f"),k=m=="get"?o.get("pic"):m=="put"?o.put(v,"pic"):o.delete("pic");t.oncomplete=()=>{q.result.close();r(k.result)};t.onerror=t.onabort=()=>r(null)}}catch(e){r(null)}});
let picN=0;
/* any picture the browser can open, turned upright and no bigger than a clip needs */
async function picSet(blob){const n=++picN,B=await createImageBitmap(blob,{imageOrientation:"from-image"}).catch(async()=>{const u=URL.createObjectURL(blob),i=await load(u);if(!i||!iw(i)){URL.revokeObjectURL(u);throw new Error("type")}return i});
 const w=iw(B),h=ih(B),k=Math.min(1,2560/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const g=c.getContext("2d");g.fillStyle="#0b0a11";g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality="high";g.drawImage(B,0,0,c.width,c.height);
 const j=await new Promise(r=>c.toBlob(r,"image/jpeg",.94)),i=await load(URL.createObjectURL(j));if(!i)throw new Error("type");if(n!=picN)return;if(pic)URL.revokeObjectURL(pic.src);pic=i;picDB("put",j);["pan","zoom","dim","blur"].forEach(k=>delete O[k].pic);stop();O.bg="pic";setDims();picTh();ui();
 return Math.min(w,h)<700?"small":"ok"}
const picTh=()=>{D.querySelector('[data-b="pic"]').style.backgroundImage=pic?`url("${pic.src}")`:""};
/* a link: straight from the site if it lets other pages read its pictures, otherwise through images.weserv.nl, a free image relay */
async function picGet(t){let u=String(t||"").trim().replace(/^<|>$/g,"");if(/^data:image\//i.test(u))return(await fetch(u)).blob();if(!/^https?:\/\//i.test(u)){if(!/^[\w-]+(\.[\w-]+)+\//.test(u))throw new Error("link");u="https://"+u}
 let U;try{U=new URL(u)}catch(e){throw new Error("link")}const q=U.searchParams.get("imgurl")||U.searchParams.get("mediaurl");if(q&&/^https?:/.test(q))u=q;
 const go=async x=>{const r=await fetch(x,{signal:AbortSignal.timeout(15000),referrerPolicy:"no-referrer",credentials:"omit"});if(!r.ok)throw 0;const b=await r.blob();if(!/^image\//.test(b.type))throw 0;return b};
 try{return await go(u)}catch(e){}try{return await go("https://images.weserv.nl/?url="+encodeURIComponent(u)+"&w=2560&h=2560&fit=inside&we&output=jpg&q=92")}catch(e){throw new Error("page")}}
async function picUse(src){const m=D.querySelector(".ium"),B=D.querySelector(".iug");m.textContent="Loading the image…";m.style.color="";B.disabled=true;
 try{const r=await picSet(typeof src=="string"?await picGet(src):src);m.textContent=r=="small"?"This image is small, so it may look soft in the video.":"";if(typeof src=="string")D.querySelector(".iu").value=""}
 catch(e){m.style.color="#ff9b9b";m.textContent=e.message=="link"?"That doesn’t look like a link. It should start with https://":e.message=="page"?"Couldn’t get a picture from that link. Right-click the picture and choose Copy image address, or copy the picture itself and paste it here.":"This browser can’t open that image. Try a JPG or PNG."}
 B.disabled=false}

/* ---------- your own video behind the lyrics ---------- */
/* "start": plays from its beginning (looping); "song": the video is the whole song, so it follows the song's time */
const vt=t=>{const d=vid&&vid.d||1;return(((O.vm=="song"?t0:0)+vShift+t)%d+d)%d};
let vsk=null;function vseek(q){const e=vid.el;if(!e.seeking&&Math.abs(e.currentTime-q)<.008&&e.readyState>1)return Promise.resolve();return new Promise(r=>{let k;const f=()=>{clearTimeout(k);e.removeEventListener("seeked",f);r()};k=setTimeout(f,5000);e.addEventListener("seeked",f);e.currentTime=Math.min(q,vid.d-.02)})}
/* while scrubbing, only the latest position is worth loading */
function vshow(){if(!vid||playT||job)return;vsk=vt(head);if(vshow.b)return;vshow.b=1;(async()=>{while(vsk!=null&&vid&&!playT&&!job){const q=vsk;vsk=null;await vseek(q)}vshow.b=0;if(!playT&&!job)paint(1)})()}
async function vload(f,rc){const u=URL.createObjectURL(f),e=document.createElement("video");e.muted=true;e.playsInline=true;e.loop=true;e.preload="auto";e.src=u;const ok=await new Promise(r=>{e.onloadeddata=()=>r(1);e.onerror=()=>r(0);setTimeout(()=>r(0),20000)});
 if(!ok||!e.videoWidth||!isFinite(e.duration)){URL.revokeObjectURL(u);throw 0}vdrop();vid={el:e,d:e.duration,name:rc?"The song’s video":f.name,u,rc};vShift=0;if(rc){vShift=-rc.from;O.vm="song";O.bg="video";await vseek(vt(0));setDims();return}
 /* about as long as the song: it is probably the music video */
 const sd=dur()||song.dur||0;O.vm=sd&&Math.abs(sd-vid.d)<8?"song":"start";O.bg="video";await vseek(vt(0));setDims();
 if(!src()&&f.size<4e8)try{const c=new OfflineAudioContext(2,1,48000);aud=await c.decodeAudioData(await f.arrayBuffer());audName="From your video";audVid=1;audOff=false}catch(e){}}
function vdrop(){if(!vid)return;vid.el.pause();vid.el.removeAttribute("src");URL.revokeObjectURL(vid.u);vid=null;if(audVid){aud=null;audVid=0}}

/* ---------- MP4 writer: two tracks, index at the front so it starts playing at once ---------- */
function stuMp4({w,h,fps,vs,vd,vcol,as,ad,ar,apr}){
 const u8=x=>new Uint8Array(x instanceof ArrayBuffer?x:x.buffer?x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength):x),cat=A=>{const n=A.reduce((x,y)=>x+y.length,0),r=new Uint8Array(n);let o=0;A.forEach(x=>{r.set(x,o);o+=x.length});return r};
 const n4=(...v)=>{const r=new Uint8Array(v.length*4),d=new DataView(r.buffer);v.forEach((x,i)=>d.setUint32(i*4,x>>>0));return r},n2=(...v)=>{const r=new Uint8Array(v.length*2),d=new DataView(r.buffer);v.forEach((x,i)=>d.setUint16(i*2,x&65535));return r},n1=(...v)=>new Uint8Array(v),st=s=>new TextEncoder().encode(s);
 const box=(t,...p)=>{const q=cat(p);return cat([n4(q.length+8),st(t),q])},full=(t,vf,...p)=>box(t,n4(vf),...p),MX=n4(65536,0,0,0,65536,0,0,0,0x40000000);
 const TS=fps*512,vdur=vs.length*512,MS=1000,ms=vdur/TS*MS,adur=as?as.length*1024:0,tkA=as?Math.min(ms,(adur-apr)/ar*MS):0;
 /* chunks: half a second of picture, then the sound that goes with it */
 const ch=[],per=Math.round(fps/2);let ai=0;for(let i=0;i<vs.length;i+=per){const v=vs.slice(i,i+per);ch.push({k:"v",s:v});if(as){const e=i+per>=vs.length?as.length:Math.min(as.length,Math.ceil(((i+per)/fps*ar+apr)/1024));if(e>ai)ch.push({k:"a",s:as.slice(ai,e)});ai=Math.max(ai,e)}}
 const tab=(k,S,delta,base)=>{const C=ch.filter(x=>x.k==k),sc=[];C.forEach((x,i)=>{if(!i||x.s.length!=C[i-1].s.length)sc.push(i+1,x.s.length,1)});return[full("stts",0,n4(1,S.length,delta)),...(k=="v"?[full("stss",0,n4(S.filter(x=>x.key).length),n4(...S.map((x,i)=>x.key?i+1:0).filter(Boolean)))]:[]),full("stsc",0,n4(sc.length/3,...sc)),full("stsz",0,n4(0,S.length),n4(...S.map(x=>x.d.length))),full("stco",0,n4(C.length),n4(...C.map(x=>base+x.o)))]};
 let o=0;ch.forEach(x=>{x.o=o;o+=x.s.reduce((q,s)=>q+s.d.length,0)});const size=o;
 const trk=(id,dur,wd,hd,vol,ts,md,hdl,mh,stsd,T,el)=>box("trak",full("tkhd",3,n4(0,0,id,0,dur,0,0),n2(0,0,vol,0),MX,n4(wd*65536,hd*65536)),box("edts",full("elst",0,n4(1,dur,el,65536))),box("mdia",full("mdhd",0,n4(0,0,ts,md),n2(0x55c4,0)),full("hdlr",0,n4(0),st(hdl),n4(0,0,0),st("LeYu\0")),box("minf",mh,box("dinf",full("dref",0,n4(1),full("url ",1))),box("stbl",full("stsd",0,n4(1),stsd),...T))));
 const des=(t,...p)=>{const q=cat(p);return cat([n1(t,0x80,0x80,0x80,q.length),q])};
 const moov=base=>{const vE=box("avc1",n4(0),n2(0,1),n4(0,0,0,0),n2(w,h),n4(0x480000,0x480000,0),n2(1),new Uint8Array(32),n2(24,65535),box("avcC",u8(vd)),box("colr",st("nclx"),n2(...vcol),n1(0)),box("pasp",n4(1,1)));
  const T=[trk(1,ms,w,h,0,TS,vdur,"vide",full("vmhd",1,n2(0,0,0,0)),vE,tab("v",vs,512,base),0)];
  if(as)T.push(trk(2,tkA,0,0,256,ar,adur,"soun",full("smhd",0,n4(0)),box("mp4a",n4(0),n2(0,1),n4(0,0),n2(2,16,0,0),n4(ar*65536),full("esds",0,des(3,n2(2),n1(0),des(4,n1(0x40,0x15,0,0,0),n4(192000,192000),des(5,u8(ad))),des(6,n1(2))))),tab("a",as,1024,base),apr));
  return box("moov",full("mvhd",0,n4(0,0,MS,ms,65536),n2(256,0),n4(0,0),MX,n4(0,0,0,0,0,0,as?3:2)),...T)};
 const f=box("ftyp",st("isom"),n4(512),st("isomiso2avc1mp41")),base=f.length+moov(0).length+8;
 return new Blob([f,moov(base),n4(size+8),st("mdat"),...ch.flatMap(x=>x.s.map(s=>s.d))],{type:"video/mp4"})}
window.stuMp4=stuMp4;

/* ---------- export ---------- */
/* Record the song as it plays in this tab (YouTube, a stream or your file) and line it up by the player's own clock.
   record(1) also films the song's YouTube video: a clean player fills the window, and only that part of the tab is kept.
   Uses the browser's tab sharing, so it asks first. Recordings live in memory only.
   Normal speed films picture and sound together. Slow (O.vq) films the picture at half speed, so a busy moment on the computer doesn't cost frames, and records the sound in a second pass. */
let rec=null;
async function record(V){if(rec){rec.stop=1;return}if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia||V&&!window.MediaStreamTrackProcessor){wToast("Recording needs Chrome or Edge on a computer");return}if(V?!song.yt:!has()){wToast(V?"This song has no video linked yet. Add one in Settings, Change video.":"This song has nothing to play yet");return}
 stop();if(playing)pause();const own=V&&isYT()||V&&!has(),wantA=!buf&&!(V&&aud&&!audVid&&(!audRec||audName!="Recorded"||audRec.from<=t0+.05&&audRec.to>=t0+sndEnd()-.3));/* sound that already covers the section stays */
 const QK=V&&O.vq!="slow"&&t0>=5.4;/* the first seconds of a song need slow filming, see below *//* own: the sound comes from the filmed video itself */
 let st;try{st=await navigator.mediaDevices.getDisplayMedia({video:V?{frameRate:{ideal:30,max:30},cursor:"never"}:true,audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,suppressLocalAudioPlayback:false},preferCurrentTab:true,selfBrowserSurface:"include",surfaceSwitching:"exclude",systemAudio:"exclude"})}catch(e){if(e.name!="NotAllowedError")wToast("Couldn’t start recording: "+e.message);return}
 const hasA=st.getAudioTracks().length>0;if(!hasA&&!V){st.getTracks().forEach(t=>t.stop());wToast("No sound was shared. Choose this tab and turn on “Also share tab audio”.");return}
 const R0=rec={stop:0,from:Math.max(0,t0-(V?QK?5.4:4:1.5)),to:t0+total()+1},r0=rate,l0=loopOn,B=D.querySelector(".rcb"),c=new AudioContext({sampleRate:48000}),wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,vok=0,sp=1,box=null,P=null,vp=()=>0,venc=null,film=null,aerr="";st.getTracks()[0].onended=()=>{R0.stop=1};
 const cv2=document.createElement("canvas"),F={n:0,vs:[],vd:null,col:null,er:null,go:0};
 try{rate=1;loopOn=0;let N=[];
  if(hasA&&wantA){const u=URL.createObjectURL(new Blob(['registerProcessor("t",class extends AudioWorkletProcessor{process(i){const a=i[0];if(a.length)this.port.postMessage([currentFrame,a[0].slice(),(a[1]||a[0]).slice()]);return true}})'],{type:"text/javascript"}));await c.audioWorklet.addModule(u);URL.revokeObjectURL(u);await c.resume();
   const s=c.createMediaStreamSource(st),n=new AudioWorkletNode(c,"t",{numberOfOutputs:1});n.port.onmessage=e=>N.push(e.data);const z=c.createGain();z.gain.value=0;s.connect(n);n.connect(z);z.connect(c.destination)}
  if(V){/* the player on its own black page, as large as fits, with a bar below that isn't filmed */
   box=document.createElement("div");box.id="stc";document.body.classList.add("stcap");box.innerHTML='<div class="v"><div></div><i></i></div><div class="r"><span>Loading the video…</span><button>Stop</button></div>';document.body.append(box);const v=box.querySelector(".v");box.querySelector("button").onclick=()=>{R0.stop=1};
   const vt_=st.getVideoTracks()[0];if((vt_.getSettings().displaySurface||"browser")!="browser")throw new Error("choose this tab in the browser’s box, not a window or screen");
   if(window.CropTarget&&vt_.cropTo)try{await vt_.cropTo(await CropTarget.fromElement(v));F.crop=1}catch(e){throw new Error("choose this LeYu tab in the browser’s box")}
   await loadYTApi();await new Promise((r,no)=>{const k=setTimeout(()=>no(new Error("the video didn’t load")),20000);P=new YT.Player(v.firstChild,{width:"100%",height:"100%",videoId:song.yt,playerVars:{origin:location.origin,playsinline:1,autoplay:0,controls:0,rel:0,modestbranding:1,disablekb:1,fs:0,iv_load_policy:3,start:Math.floor(R0.from)},events:{onReady:()=>{clearTimeout(k);r()},onError:()=>{clearTimeout(k);no(new Error("this video can’t play here"))}}})});
   let pt=-1,pw=0;vp=()=>{let q=0;try{q=P.getCurrentTime()||0}catch(e){}if(q!==pt){pt=q;pw=performance.now()}return P.getPlayerState&&P.getPlayerState()==1?q+Math.min(.5,(performance.now()-pw)/1000*sp):q};
   if(QK&&own&&hasA&&wantA){P.unMute();P.setVolume(100)}else P.mute();P.playVideo();
   /* no YouTube subtitles over the picture */
   const nocc=()=>{try{P.setOption("captions","track",{});P.unloadModule("captions")}catch(e){}};
   /* YouTube shows the title for about four seconds after every start or jump: let that pass before filming, and don't jump again.
      Right at the start of a song there is no room for that, so it plays slower still and the first clean picture stands in for the covered moment */
   const slow=QK?1:t0<2.8?.25:.5;
   for(let i=0,w=0;w<4800;i++){if(R0.stop)throw new Error("stopped");await wait(50);let on=0;try{on=P.getPlayerState()==1}catch(e){}if(on)w+=50;if(on&&i%5==0){nocc();try{if(P.getPlaybackRate()!=slow)P.setPlaybackRate(slow);sp=P.getPlaybackRate()||1}catch(e){}}if(i>700)throw new Error("the video isn’t playing")}
   F.clean=vp()+.05;R0.from=Math.min(F.clean,Math.max(0,t0-.1));
   F.put=()=>{const g=new VideoFrame(cv2,{timestamp:Math.round(F.n*1e6/FPS),duration:33333});venc.encode(g,{keyFrame:F.n%15==0});g.close();F.n++};
   film=(async()=>{const rd=new MediaStreamTrackProcessor({track:vt_}).readable.getReader(),x=cv2.getContext("2d");F.rd=rd;for(;;){const{value:f,done}=await rd.read();if(done)break;try{const q=vp()-.015*sp/* the picture arrives a moment late */;if(q<Math.max(R0.from,F.clean)||F.er||F.end)continue;
     if(!venc){F.hw="no-preference";try{if((await VideoEncoder.isConfigSupported({codec:"avc1.640033",width:1920,height:1080,bitrate:16e6,framerate:FPS,hardwareAcceleration:"prefer-hardware"})).supported)F.hw="prefer-hardware"}catch(e){}const h=Math.min(1080,f.displayHeight)&~1,r=v.getBoundingClientRect(),k=F.crop?1:f.displayWidth/innerWidth;F.src=F.crop?null:[r.left*k,r.top*k,r.width*k,r.height*k];const hh=F.src?Math.min(1080,Math.round(F.src[3]))&~1:h;cv2.height=hh;cv2.width=Math.round(hh*16/9)&~1;
      venc=new VideoEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);F.vs.push({d,key:k.type=="key"});if(m&&m.decoderConfig){F.vd=F.vd||m.decoderConfig.description;F.col=F.col||m.decoderConfig.colorSpace}},error:e=>F.er=e});venc.configure({codec:"avc1.640033",width:cv2.width,height:cv2.height,bitrate:16e6,framerate:FPS,latencyMode:"quality",hardwareAcceleration:F.hw,avc:{format:"avc"}})}
     /* a gap keeps the picture that was showing; the new one starts at its own moment */
     const k=Math.floor((q-R0.from)*FPS);while(F.on&&F.n<k)F.put();if(F.src)x.drawImage(f,...F.src,0,0,cv2.width,cv2.height);else x.drawImage(f,0,0,cv2.width,cv2.height);F.on=1;while(F.n<=k)F.put()}finally{f.close()}}})().catch(e=>{F.er=F.er||e})}
  const lab=V?box.querySelector("span"):B,left=(q,r)=>Math.max(0,Math.ceil((R0.to-q)/r));
  const one=QK&&own&&hasA&&wantA;let M=[],lp=-1;
  if(V){let mv=performance.now();const T=(R0.to-R0.from);while(!R0.stop){await wait(50);const q=vp(),w=performance.now();if(q!=lp){if(one&&w-mv<400&&q>R0.from+.4&&P.getPlayerState()==1)M.push(c.currentTime-q);mv=w;lp=q}lab.textContent=(QK?"Filming the video… ":"Filming slowly so it comes out smooth… ")+(left(q,sp)+(hasA&&wantA&&!one?Math.ceil(T+1):0))+" s";if(q>=R0.to||F.er)break;let z=0;try{z=P.getPlayerState()==0||P.getDuration()&&q>=P.getDuration()-.2}catch(e){}if(z)break;if(w-mv>15000)throw new Error("the video isn’t playing")}
   if(R0.stop)throw new Error("stopped");F.end=1;const e_=Math.min(R0.to,vp());try{P.pauseVideo()}catch(e){}try{await F.rd.cancel()}catch(e){}await film;if(F.er)throw F.er;if(!venc||F.n<FPS)throw new Error("no picture was recorded");while(F.n<(e_-R0.from)*FPS)F.put();await venc.flush();if(F.vs.length!=F.n)throw new Error("the video encoder skipped frames")}
  const useA=!own&&wantA&&has(),A_=hasA&&wantA&&(useA||own||!V),clk=useA||!V?pos:vp;
  if(A_&&!one){lp=-1;M=[];N.length=0;if(V&&own){sp=1;P.setPlaybackRate(1);P.unMute();P.setVolume(100);P.seekTo(R0.from,true);P.playVideo();for(let i=0;i<100&&Math.abs(vp()-R0.from)>1.2;i++)await wait(50)}else play(R0.from);
   let mv=performance.now();while(!R0.stop){await wait(50);const q=clk(),w=performance.now();if(q!=lp){if(w-mv<400&&q>R0.from+.4&&(V&&own?P.getPlayerState()==1:playing))M.push(c.currentTime-q);mv=w;lp=q}lab.textContent=(V?"Now the sound… ":"Recording… ")+left(q,1)+" s"+(V?"":"  ·  tap to stop");if(q>=R0.to)break;if(!V&&dur()&&q>=dur()-.15)break;if(V&&own){let z=0;try{z=P.getPlayerState()==0}catch(e){}if(z)break}if(w-mv>12000)throw new Error("the song isn’t playing")}
   if(playing)pause();try{P&&P.pauseVideo()}catch(e){}await wait(150)}
  /* sound */
  if(A_)try{if(N.length<50||M.length<10)throw new Error("nothing was recorded");
   const f0=N[0][0],len=N[N.length-1][0]+N[N.length-1][1].length-f0,b2=new AudioBuffer({length:len,numberOfChannels:2,sampleRate:c.sampleRate}),x=b2.getChannelData(0),y=b2.getChannelData(1);let pk=0;N.forEach(([f,p,q])=>{x.set(p,f-f0);y.set(q,f-f0);for(let i=0;i<p.length;i+=8)pk=Math.max(pk,Math.abs(p[i]))});
   if(pk<.002)throw new Error("the recording is silent. Turn on “Also share tab audio” and check the volume");
   /* file time = clock time − first frame; the middle value ignores the odd late reading */
   M.sort((a,b)=>a-b);aud=b2;audName="Recorded";audVid=0;audOff=false;audShift=Math.round((M[M.length>>1]-f0/c.sampleRate+.045/* the tab hears itself this much late */)*1000)/1000;audRec={from:R0.from,to:Math.min(R0.to,lp),base:audShift,spread:M[Math.floor(M.length*.9)]-M[Math.floor(M.length*.1)]};ok=1}catch(e){if(!V)throw e;aerr=e.message}
  /* picture */
  if(V){const Pm={bt709:1,bt470bg:5,smpte170m:6},Tm={bt709:1,smpte170m:6,"iec61966-2-1":13},Mm={rgb:0,bt709:1,bt470bg:5,smpte170m:6},k=F.col||{};const f=stuMp4({w:cv2.width,h:cv2.height,fps:FPS,vs:F.vs,vd:F.vd,vcol:[Pm[k.primaries]||1,Tm[k.transfer]||1,Mm[k.matrix]||1]});await vload(f,{from:R0.from,to:R0.from+F.n/FPS,yt:song.yt});vok=1}}
 catch(e){if(playing)pause();if(e.message!="stopped")wToast("Couldn’t record: "+(e.message||e))}
 if(venc&&venc.state!="closed")venc.close();try{P&&P.destroy()}catch(e){}if(box)box.remove();document.body.classList.remove("stcap");st.getTracks().forEach(t=>t.stop());c.close();rate=r0;loopOn=l0;rec=null;ui();
 if(vok)wToast(ok?"Video and sound added, already lined up":src()?"Video added":"Video added without sound"+(aerr?": "+aerr:". Turn on “Also share tab audio” to get both"));else if(ok)wToast("Sound added and lined up. Press Play to check it.")}
let audRec=null;
const src=()=>aud||(typeof buf!="undefined"&&buf&&!audOff?buf:null);let audOff=false;
/* where the sound file is at t seconds into the clip; the video's own sound follows the video */
const sndAt=t=>aud&&audVid&&vid?vt(t):t0+audShift+t,sndEnd=()=>O.end&&O.em=="fade"?t1-t0+.3:total(),fadeS=()=>O.end?O.em=="fade"?.9:Math.min(1.6,O.es*.5):.35;
/* AAC starts with a little silence of its own ("priming"); the player is told to skip it. 2112 is what Apple's encoder adds, 1024/2048 others. */
async function encAudio(B,sec,on){const R=48000,N=Math.ceil(sec*R),oc=new OfflineAudioContext(2,N,R),s=oc.createBufferSource(),g=oc.createGain(),at=sndAt(0);s.buffer=B;s.connect(g);g.connect(oc.destination);
 g.gain.setValueAtTime(0,0);g.gain.linearRampToValueAtTime(1,.06);g.gain.setValueAtTime(1,Math.max(.07,sndEnd()-fadeS()));g.gain.linearRampToValueAtTime(0,sndEnd());s.loop=!!audVid;if(at>=0)s.start(0,at);else s.start(-at,0);const r=await oc.startRendering();
 const cfg={codec:"mp4a.40.2",sampleRate:R,numberOfChannels:2,bitrate:192000};if(!window.AudioEncoder||!(await AudioEncoder.isConfigSupported(cfg)).supported)return null;
 const out=[];let ad=null,er=null;const e=new AudioEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);out.push({d});if(m&&m.decoderConfig&&m.decoderConfig.description)ad=m.decoderConfig.description},error:x=>er=x});e.configure(cfg);
 const l=r.getChannelData(0),q=r.getChannelData(1);for(let i=0;i<N;i+=4800){const n=Math.min(4800,N-i),d=new Float32Array(n*2);d.set(l.subarray(i,i+n),0);d.set(q.subarray(i,i+n),n);const A=new AudioData({format:"f32-planar",sampleRate:R,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/R*1e6),data:d});e.encode(A);A.close()}
 await e.flush();e.close();if(er)throw er;const extra=out.length*1024-N;return{as:out,ad,ar:R,apr:extra>=2112?2112:extra>=2048?2048:extra>=1024?1024:0}}
async function render(on,ctl){if(!window.VideoEncoder)throw new Error("This browser can’t make videos. Open LeYu in Chrome or Edge.");
 const[,,W,H]=FMT[O.fmt],sec=total(),N=Math.round(sec*FPS),cfg={codec:"avc1.640028",width:W,height:H,bitrate:12e6,framerate:FPS,latencyMode:"quality",avc:{format:"avc"}};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error("This browser can’t encode H.264 video. Open LeYu in Chrome or Edge.");
 const vs=[];let vd=null,col=null,er=null;const e=new VideoEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);vs.push({d,key:k.type=="key",t:k.timestamp});if(m&&m.decoderConfig){vd=vd||m.decoderConfig.description;col=col||m.decoderConfig.colorSpace}},error:x=>er=x});e.configure(cfg);
 const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 try{for(let i=0;i<N;i++){if(ctl.stop)throw new Error("stop");if(er)throw er;if(O.bg=="video"&&vid)await vseek(vt(i/FPS));draw(x,i/FPS);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});e.encode(f,{keyFrame:i%(FPS*2)==0});f.close();
   while(e.encodeQueueSize>6&&!er)await new Promise(r=>{e.addEventListener("dequeue",r,{once:true});setTimeout(r,200)});if(i%3==0){on(i/N);await new Promise(r=>{const m=new MessageChannel;m.port1.onmessage=()=>{m.port1.close();r()};m.port2.postMessage(0)})}}
  await e.flush();if(er)throw er}finally{if(e.state!="closed")e.close()}
 for(let i=1;i<vs.length;i++)if(vs[i].t<=vs[i-1].t)throw new Error("The video encoder returned frames out of order.");
 const S=src(),au=S?await encAudio(S,sec):null,P={bt709:1,bt470bg:5,smpte170m:6},T={bt709:1,smpte170m:6,"iec61966-2-1":13},M={rgb:0,bt709:1,bt470bg:5,smpte170m:6};col=col||{};
 return{blob:stuMp4({w:W,h:H,fps:FPS,vs,vd,vcol:[P[col.primaries]||1,T[col.transfer]||1,M[col.matrix]||1],...(au||{})}),mute:!!S&&!au,sound:!!au,n:vs.length,sec}}

/* ---------- words for the post ----------
   Templates use {placeholders}, filled from the song and the chosen lines. A line whose placeholder has nothing to show is left out, and so is a paragraph left with only its heading. */
const PT0={ig:"{hook}\n\n{song} by {artist}\n\nWord to steal from this one:\n{word} ({reading}) = {meaning}\n\n{line}\n{translation}\n\nLearn the rest of the song line by line on LeYu. It’s free, link in bio.\n\nWhich song should I do next?\n\n{tags}",
 tt:"{hook}\n\n{word} ({reading}) = {meaning}\n\n{song} by {artist}. Learn it line by line on LeYu, free. Link in bio.\n\n{tags}",
 yt:"{hook}\n\n{song} by {artist}\n\nWords in this clip:\n{words}\n\nLearn the whole song line by line, free: {link}\n\n{tags}",
 yh:"{song} by {artist} | Learn {language} with songs",
 bio:"Learn languages through songs you love\nTap any word for its meaning\nChinese, Japanese, Korean + 6 more\nFree, in your browser"};
const PN_={ig:"Instagram",tt:"TikTok",yt:"YouTube",bio:"Bio"},PM={ig:2200,tt:2200,yt:5000,yh:100,bio:150};
const HOOK=["Learn {language} with songs you love","How much of this did you understand?","One line of {language} you’ll actually remember","Save this for your next {language} study session","If you like {artist}, you’re already learning {language}","Listen first, then read. Did you catch it?","{language} sounds better when it’s sung","Your next {language} word is in this song"];
const PTG={zh:["learnchinese","mandopop"],ja:["learnjapanese","jpop"],ko:["learnkorean","kpop"],ne:["learnnepali","nepalisongs"],hi:["learnhindi","hindisongs"],bo:["learntibetan","tibetansongs"],th:["learnthai","thaisongs"],vi:["learnvietnamese","vpop"],tl:["learntagalog","opm"]};
let PS={pl:"ig",tpl:{}},PW=[],pw=0,ph=0,pK="",pN=0;try{const j=JSON.parse(ls_("leyu_stp")||"{}");if(PN_[j.pl])PS.pl=j.pl;if(j.tpl&&typeof j.tpl=="object")PS.tpl=j.tpl}catch(e){}
const ptG=k=>PS.tpl[k]??PT0[k],ptS=()=>ls_("leyu_stp",JSON.stringify(PS));
function pfill(t,V){t=t.replace(/ ?\(\{reading\}\)/g,V.reading?" ({reading})":"").replace(/ by \{artist\}/g,V.artist?" by {artist}":"");
 return t.split(/\n{2,}/).map(P=>{const A=P.split("\n"),K=A.filter(l=>![...l.matchAll(/\{(\w+)\}/g)].some(m=>m[1]in V&&!V[m[1]]));return K.length<A.length&&!K.some(l=>/\{\w+\}/.test(l))?"":K.join("\n")}).filter(x=>x.trim()).join("\n\n").replace(/\{(\w+)\}/g,(m,k)=>k in V?V[k]:m).trim()}
/* the first everyday sense, short enough for a caption */
const pgl=d=>{const x=String(d||"").replace(/<[^>]+>/g,"").replace(/\s*\([^)]*\)/g,"").split(/[;,]\s*/).map(v=>v.trim()).filter(v=>v&&!/^(CL|variant of|see |abbr)/i.test(v));return x.slice(0,2).join(", ").slice(0,60)};
/* words worth teaching in the chosen lines, best first */
async function pwords(){const g=lg(song),out=[],seen=new Set,sv=new Set(wbG().filter(y=>y.lang==g).map(y=>y.w));
 for(let i=a;i<=b&&i<a+8;i++){const l=L[i],o=zcLn(l.o||"");if(!o.trim())continue;let R=[];const J=(l.w||[]).filter(x=>Array.isArray(x)&&x[0]&&x[2]);
  if(!["zh","ja"].includes(g)&&J.length)R=J.map(x=>({hw:x[0],rd:x[1]||"",gl:x[2]}));
  else try{R=g=="bo"?[]/* Tibetan has no dictionary here, only guesses: use saved words */:(await wadSplit(g,g=="th"?words(o).filter(x=>/\p{L}/u.test(x)).join(" "):o)).map(r=>{const it=r.items[0];return{hw:it.hw,rd:g=="ko"?"":it.rd||"",gl:((it.defs||[]).find(d=>pgl(d[1]))||[])[1]}})}catch(e){}
  wbG().forEach(y=>{if(y.lang==g&&y.gl&&y.w&&o.includes(y.w)&&([...y.w].length>1||["zh","ja"].includes(g)))R.push({hw:y.w,rd:y.rd||"",gl:y.gl})});
  const os=o.trim().split(/\s+/),rs=(l.r||"").trim().split(/\s+/);
  R.forEach(w=>{const gl=pgl(w.gl);if(!gl||gl=="?"||seen.has(w.hw)||gl.toLowerCase()==w.hw.toLowerCase())return;seen.add(w.hw);if(!w.rd&&os.length==rs.length){const k=os.findIndex(x=>x.replace(/[^\p{L}\p{M}]/gu,"")==w.hw);if(k>=0&&rs[k]!=os[k])w.rd=rs[k]}
   if(g=="tl"||g=="vi")w.rd="";const n=[...w.hw].length;out.push({w:w.hw,rd:w.rd.split("  ·  ")[0],gl,v:(n>1?2:0)+(sv.has(w.hw)?1.5:0)+(/^(I|you|he|she|it|we|they|the|a|an|and|to be|not|of|in|at|is|be|this|that)\b/i.test(gl)?-1.5:0)+(n>2?.3:0)})})}
 return out.sort((x,y)=>y.v-x.v).slice(0,14)}
function pvals(){const g=lg(song),lang=LGE[g]||"a language",l=L.slice(a,b+1).find(x=>(x.o||"").trim()&&(!PW[pw]||zcLn(x.o).includes(PW[pw].w)))||L.slice(a,b+1).find(x=>(x.o||"").trim())||{},w=PW[pw],at=arMain(song.artist).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,"");
 const V={song:(song.title||"").trim(),artist:(song.artist||"").trim(),language:lang,word:w&&w.w||"",reading:w&&w.rd||"",meaning:w&&w.gl||"",words:PW.slice(0,5).map(x=>x.w+(x.rd?" ("+x.rd+")":"")+" = "+x.gl).join("\n"),line:zcLn(l.o||"").trim(),lineReading:(l.r||"").trim(),translation:trOf(l).trim(),/* opens this very song */link:shLink(song),
  /* five tags: Instagram and TikTok don't count more */tags:[...new Set([...(PTG[g]||[]),at,"languagelearning","leyu"])].filter(Boolean).slice(0,5).map(x=>"#"+x).join(" ")};
 V.hook=pfill(HOOK[ph%HOOK.length],V)||HOOK[1];return V}
function pshow(){const q=s=>D.querySelector(s),k=PS.pl,V=pvals();D.querySelectorAll("[data-pl]").forEach(x=>x.classList.toggle("on",x.dataset.pl==k));
 q(".pww").hidden=k=="bio";q(".phk").hidden=k=="bio";q(".pyt").hidden=k!="yt";q(".pct").textContent=k=="yt"?"Description":k=="bio"?"Profile bio":"Caption";
 q(".pwl").innerHTML=PW.length?PW.map((x,i)=>`<button data-w="${i}" class="${i==pw?"on":""}">${esc(x.w)}</button>`).join(""):"";q(".pwn").textContent=PW.length?PW[pw].w+(PW[pw].rd?" ("+PW[pw].rd+")":"")+" = "+PW[pw].gl:pN?"Looking up the words in your lines…":"No dictionary words found in these lines. The caption leaves that part out.";
 q(".pyh").value=pfill(ptG("yh"),V).slice(0,100);q(".pcap").value=pfill(ptG(k),V);q(".ptp").value=ptG(k);q(".bion").hidden=k!="bio";pcount()}
function pcount(){const q=s=>D.querySelector(s),k=PS.pl,n=[...q(".pcap").value].length;q(".pcn").textContent=n+" / "+PM[k];q(".pcn").style.color=n>PM[k]?"#ff9b9b":""}
/* fill in again when the song or the lines have changed */
async function post(){const K=song.id+"|"+a+"|"+b+"|"+ZSC()+"|"+TLG();if(K==pK)return pshow();pK=K;PW=[];pw=0;pN=1;pshow();const r=await pwords();if(K!=pK)return;PW=r;pN=0;pshow()}
async function pcopy(btn,t){let ok=1;try{await navigator.clipboard.writeText(t)}catch(e){const x=document.createElement("textarea");x.value=t;D.append(x);x.select();try{ok=document.execCommand("copy")}catch(z){ok=0}x.remove()}const o=btn.dataset.l=btn.dataset.l||btn.textContent;btn.textContent=ok?"Copied":"Couldn’t copy";setTimeout(()=>btn.textContent=o,1500)}

/* ---------- panel ---------- */
const css=`#stu{position:fixed;inset:0;z-index:300;display:none;background:rgba(5,5,12,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff}#stu.o{display:grid;place-items:center}
#stu .sb{width:min(1080px,calc(100vw - 32px));height:min(760px,calc(100vh - 32px));display:grid;grid-template-columns:minmax(0,1fr) 400px;background:#14131c;border:1px solid rgba(255,255,255,.1);border-radius:24px;overflow:hidden}
#stu .sp1{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;background:#0b0a11;min-width:0;min-height:0}#stu .cw{flex:1;min-height:0;width:100%;display:grid;place-items:center}
#stu canvas,#stu video{max-width:100%;max-height:100%;border-radius:14px;min-width:0;min-height:0;background:#000}#stu .pr{display:flex;align-items:center;gap:12px;width:100%;max-width:440px;flex-wrap:nowrap!important}#stu .stp{min-width:74px}#stu .pr input{flex:1;accent-color:#f3b6cf;min-width:0}#stu .pr span{font-size:12.5px;color:rgba(255,255,255,.6);font-variant-numeric:tabular-nums;min-width:82px;text-align:right}
#stu .sp2{display:flex;flex-direction:column;min-height:0;border-left:1px solid rgba(255,255,255,.08)}#stu .hd{display:flex;align-items:center;padding:18px 20px 10px}#stu .hd b{font-size:19px;flex:1}#stu .hd button{border:0;background:rgba(255,255,255,.08);color:#fff;width:34px;height:34px;border-radius:50%;font-size:15px;cursor:pointer}
#stu .bd{flex:1;overflow-y:auto;padding:4px 20px 18px;display:flex;flex-direction:column;gap:18px}#stu h4{margin:0 0 8px;font-size:13px;font-weight:600;color:rgba(255,255,255,.62)}#stu h4 em{float:right;font-style:normal;color:#fff;font-variant-numeric:tabular-nums}
#stu .fm{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#stu .fm button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 4px;border-radius:12px;border:1px solid transparent;background:rgba(255,255,255,.06);color:#fff;font:600 13px inherit;font-family:inherit;cursor:pointer}#stu .fm i{display:block;border:2px solid currentColor;border-radius:4px;opacity:.8}#stu .fm small{font-size:10.5px;font-weight:500;color:rgba(255,255,255,.55);text-align:center;line-height:1.25}#stu .fm .on{background:#f3b6cf;color:#2a1420}#stu .fm .on small{color:rgba(42,20,32,.75)}
#stu .ll{max-height:190px;overflow-y:auto;border-radius:12px;background:rgba(255,255,255,.04);padding:4px}#stu .ll button{display:flex;gap:10px;width:100%;border:0;background:none;color:rgba(255,255,255,.6);text-align:left;padding:7px 9px;font:500 13.5px/1.3 inherit;font-family:inherit;font-size:13.5px;cursor:pointer;border-radius:8px}#stu .ll button:hover{background:rgba(255,255,255,.06)}#stu .ll span{font-size:11.5px;color:rgba(255,255,255,.4);min-width:38px;font-variant-numeric:tabular-nums;padding-top:1px}#stu .ll .in{background:rgba(243,182,207,.16);color:#fff;border-radius:0}#stu .ll .a{border-radius:8px 8px 0 0}#stu .ll .z{border-radius:0 0 8px 8px}#stu .ll .a.z{border-radius:8px}
#stu .tr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#stu .tr div{display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.06);border-radius:10px;padding:4px 6px 4px 10px;font-size:13px}#stu .tr span{color:rgba(255,255,255,.55)}#stu .tr b{flex:1;text-align:center;font-variant-numeric:tabular-nums;font-weight:600}#stu .tr button{border:0;background:rgba(255,255,255,.1);color:#fff;border-radius:7px;width:26px;height:26px;cursor:pointer;font-size:15px}
#stu .sth{margin:8px 0 0;font-size:12.5px;line-height:1.45;color:rgba(255,255,255,.55)}#stu .cs{display:flex;flex-wrap:wrap;gap:6px}#stu .cs button{border:0;background:rgba(255,255,255,.08);color:rgba(255,255,255,.8);border-radius:999px;padding:8px 13px;font:600 13px inherit;font-family:inherit;cursor:pointer}#stu .cs .on{background:#f3b6cf;color:#2a1420}#stu .cs button:disabled{opacity:.35;cursor:default}
#stu .tx{width:100%;box-sizing:border-box;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#fff;border-radius:12px;padding:11px 13px;font:500 14px inherit;font-family:inherit}#stu .ft{padding:14px 20px 18px;border-top:1px solid rgba(255,255,255,.08)}#stu .go{width:100%;border:0;border-radius:14px;padding:14px;background:#f3b6cf;color:#2a1420;font:700 15px inherit;font-family:inherit;cursor:pointer;position:relative;overflow:hidden}#stu .go i{position:absolute;inset:0 auto 0 0;width:0;background:rgba(42,20,32,.18)}#stu .go span{position:relative}
#stu textarea.tx{resize:vertical;line-height:1.45;font-size:13.5px;min-height:90px}#stu input.tx{font-size:13.5px}#stu .iml{display:flex;gap:8px}#stu .iml .tx{flex:1;min-width:0;font-size:13.5px}#stu .iug{border:0;border-radius:12px;padding:0 16px;background:#f3b6cf;color:#2a1420;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer}#stu .iug:disabled{opacity:.5}#stu .ium:empty{display:none}#stu .phk{display:flex;align-items:center}#stu .phk h4{flex:1;margin:0}#stu .lk{border:0;background:none;color:#f3b6cf;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:4px}#stu .ptd summary{cursor:pointer;font-size:13px;font-weight:600;color:rgba(255,255,255,.62);margin-bottom:8px}#stu .snr{display:flex;align-items:center;gap:8px;font-size:12.5px;color:rgba(255,255,255,.65);margin-bottom:10px}#stu .snr:has(.sna[hidden]){display:none}#stu .snr span{flex:1}#stu .sna{border:0;background:none;color:#f3b6cf;font:600 12.5px inherit;font-family:inherit;cursor:pointer;padding:4px}body.stcap>*:not(#stc){visibility:hidden!important}body.stcap>*:not(#stc) *{animation-play-state:paused!important}#stc{position:fixed;inset:0;z-index:400;background:#000;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0}#stc .v{position:relative;width:min(100vw,1920px,calc((100vh - 64px)*16/9));aspect-ratio:16/9;background:#000;isolation:isolate}#stc iframe{position:absolute;inset:0;width:100%;height:100%;border:0}#stc .v i{position:absolute;inset:0;cursor:none}#stc .r{height:64px;display:flex;align-items:center;gap:16px;font-size:14px;color:rgba(255,255,255,.75);font-variant-numeric:tabular-nums}#stc button{border:0;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;padding:8px 16px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer}
#stu .tabs{display:flex;gap:2px;padding:0 14px 12px;border-bottom:1px solid rgba(255,255,255,.08)}#stu .tabs button{flex:1 1 auto;border:0;background:none;color:rgba(255,255,255,.6);padding:8px 4px;border-radius:9px;font-weight:600;font-family:inherit;font-size:12px;cursor:pointer}#stu .tabs button:hover{color:#fff}#stu .tabs .on{background:rgba(255,255,255,.12);color:#fff}
#stu .pg{display:flex;flex-direction:column;gap:20px}#stu .pg[hidden],#stu [hidden]{display:none!important}#stu .bd{padding-top:16px}
#stu .bgs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#stu .bgs button{position:relative;height:84px;border:0;border-radius:12px;background:#24222e center/cover;color:#fff;font:600 12.5px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:flex-end;padding:8px;overflow:hidden;text-align:left}#stu .bgs button::before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(0,0,0,.65))}#stu .bgs span{position:relative}#stu .bgs .on{outline:2px solid #f3b6cf;outline-offset:2px}#stu .bgs button:disabled{opacity:.35;cursor:default}
#stu .sw{display:flex;flex-wrap:wrap;gap:9px;align-items:center}#stu .sw .flc{width:26px;height:26px}#stu .sw .fcv{width:auto;height:30px;padding:0 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;font-family:inherit;font-size:12.5px;font-weight:600}
#stu .rg{display:grid;grid-template-columns:104px 1fr 42px;align-items:center;gap:10px;font-size:13px;color:rgba(255,255,255,.75);min-height:30px}#stu .rg input[type=range]{width:100%;min-width:0;accent-color:#f3b6cf}#stu .rg b{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;color:#fff}
#stu .cl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#stu .cl label{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border-radius:10px;padding:7px 9px;font-size:12.5px;cursor:pointer}#stu .cl input{appearance:none;-webkit-appearance:none;width:20px;height:20px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;flex:none}#stu .cl input::-webkit-color-swatch-wrapper{padding:0}#stu .cl input::-webkit-color-swatch{border:1px solid rgba(255,255,255,.3);border-radius:50%}
#stu .cw canvas{cursor:grab;touch-action:none}#stu .cw canvas.dg{cursor:grabbing}#stu .hint{font-size:12px;color:rgba(255,255,255,.5);margin:0;text-align:center}
#stu button:focus-visible,#stu input:focus-visible,#stu textarea:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media(max-width:860px){#stu .sb{width:100vw;height:100dvh;border-radius:0;border:0;grid-template-columns:1fr;grid-template-rows:42% 1fr}#stu .sp2{border-left:0}#stu .sp1{padding:12px;gap:8px}#stu .hd{padding:12px 16px 6px}#stu .bd{padding:4px 16px 14px}#stu .ft{padding:10px 16px calc(12px + env(safe-area-inset-bottom))}}`;
const load=(u,x)=>new Promise(r=>{if(!u)return r(null);const i=new Image;if(x)i.crossOrigin="anonymous";i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
let head=0,busy=0;
const paint=v=>{if(D&&cx){if(O.bg=="video"&&vid&&!playT&&!job&&!v)vshow();draw(cx,head);D.querySelector(".sk").value=head;D.querySelector(".tm").textContent=mmss(head)+" / "+mmss(total())}};
function stop(){if(!playT)return;cancelAnimationFrame(playT.r);if(playT.s)try{playT.s.stop()}catch(e){}if(playT.m&&playing)pause();if(vid)vid.el.pause();playT=null;D.querySelector(".stp").textContent="Play"}
function start(){if(rec)return;if(playT){stop();return}if(head>=total()-.05)head=0;const P={at:performance.now(),h:head,r:0};D.querySelector(".stp").textContent="Pause";
 if(aud){const c=new(window.AudioContext||webkitAudioContext),s=c.createBufferSource(),g=c.createGain(),q=sndAt(head),n=Math.max(.05,sndEnd()-head),T=c.currentTime;s.buffer=aud;s.loop=!!audVid;s.connect(g);g.connect(c.destination);g.gain.setValueAtTime(1,T+Math.max(0,n-fadeS()));g.gain.linearRampToValueAtTime(0,T+n);s.start(T+(q<0?-q:0),Math.max(0,q));s.stop(T+n);P.s=s;s.onended=()=>c.close()}
 else if(!audOff&&has()&&head<sndEnd()-.1){play(t0+head);P.m=1;P.w=1}playT=P;if(vid&&O.bg=="video"){vid.el.currentTime=vt(head);vid.el.play().catch(()=>{})}
 const f=()=>{if(playT!==P)return;P.r=requestAnimationFrame(f);
  if(P.m){const q=pos();if(P.w){if(Math.abs(q-t0-P.h)<1.5&&playing&&q>t0+P.h+.02||performance.now()-P.at>4000)P.w=0;else return}if(playing&&q<t0+sndEnd()&&q>=t0-1){head=q-t0;P.at=performance.now();P.h=head}else{if(playing)pause();P.m=0;P.at=performance.now();P.h=head}}
  else head=P.h+(performance.now()-P.at)/1000;if(head>=total()){head=total();stop();paint();return}if(vid&&O.bg=="video"&&!vid.el.seeking){const w=vt(head),g=Math.abs(vid.el.currentTime-w);if(g>.3&&g<vid.d-.3)vid.el.currentTime=w}paint()};f()}
function sect(){t0=Math.max(0,lt(a)-.4);t1=lineEnd(b);if(t1-t0>90)t1=t0+90;head=0}
function ui(){const q=s=>D.querySelector(s);D.querySelectorAll(".fm button").forEach(x=>x.classList.toggle("on",x.dataset.f==O.fmt));D.querySelectorAll("[data-o]").forEach(x=>{x.classList.toggle("on",!!O[x.dataset.o]);x.setAttribute("aria-pressed",!!O[x.dataset.o])});D.querySelectorAll("[data-b]").forEach(x=>{x.classList.toggle("on",O.bg==x.dataset.b);x.disabled=(x.dataset.b=="art"||x.dataset.b=="move")&&!img||x.dataset.b=="photo"&&!photo});q(".iux").hidden=!pic;q(".iuf").textContent=pic?"Change image":"Choose an image";
 D.querySelectorAll("[data-v]").forEach(x=>{const[k,v]=x.dataset.v.split("=");const on=String(O[k])==v;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
 {let hit=0;D.querySelectorAll(".sw [data-c]").forEach(x=>{const on=O.flc==x.dataset.c;hit+=on;x.classList.toggle("on",on)});q(".sw .cu").classList.toggle("on",!hit)}
 D.querySelectorAll("[data-r]").forEach(x=>{const k=x.dataset.r,v=k=="dim"?dimOf():k=="blur"?O.blur[O.bg]||0:k=="zoom"?O.zoom[O.bg]||1:O[k];x.value=v;x.closest(".rg").querySelector("b").textContent=k=="es"?v.toFixed(1)+" s":k=="blur"?String(v):Math.round(v*100)+"%"});
 D.querySelectorAll("[data-k]").forEach(x=>x.value=O[x.dataset.k]);
 q(".fl1").hidden=O.bg!="flow";q(".vd1").hidden=O.bg!="video"||!vid;q(".pn1").hidden=!["art","photo","pic","video"].includes(O.bg);q(".vnm").textContent=vid?vid.name:"";{const v=vShift+(vid&&vid.rc?vid.rc.from:0);q(".vsv").textContent=(v>=0?"+":"")+v.toFixed(1)+" s"}q(".rst").disabled=!Object.keys(O.pos[O.fmt]||{}).length;
 q(".szr").hidden=O.fmt!="9x16";q(".krs").hidden=lg(song)!="ko"||!O.vr;q(".ess").hidden=!O.end;q(".bss").hidden=!O.brand;q(".sss").hidden=O.song=="off";
 q(".ll").querySelectorAll("button").forEach(x=>{const i=+x.dataset.i;x.className=(i>=a&&i<=b?"in":"")+(i==a?" a":"")+(i==b?" z":"")});q(".ln").textContent=(t1-t0).toFixed(1)+" s";q(".ta").textContent=mmss(t0);q(".tz").textContent=mmss(t1);q(".sk").max=total();
 const S=src(),RC=aud&&audRec&&audName=="Recorded",out=RC&&(t0<audRec.from-.05||t0+sndEnd()>audRec.to+.3);q(".rcb").textContent=RC?"Record again":"Record from the song";q(".rcb").classList.toggle("on",!S);const vout=O.bg=="video"&&vid&&vid.rc&&(t0<vid.rc.from-.05||t0+(O.end&&O.eb=="black"&&O.em!="lyrics"?t1-t0:total())>vid.rc.to+.3);q(".snw").textContent=vout?"You moved the section past the recorded video. Record it again.":out?"You moved the section past what was recorded. Record again.":S?"":"No sound yet";q(".sna").hidden=!vout&&!!S&&!out;q(".sna").textContent=vout?"Record again":"Add sound";q(".sna").dataset.g=vout?"v":"";q(".an").textContent=S?(aud?audName:"Your imported file"):"No sound in the file";q(".ap").textContent=aud?"Change file":"Add audio file";q(".ax").hidden=!S;q(".as").hidden=!aud||audVid;{const v=audShift-(RC?audRec.base:0);q(".asv").textContent=(v>=0?"+":"")+v.toFixed(2)+" s"}
 q(".ah").textContent=RC?"Recorded from the song. If it’s slightly early or late, use Shift.":S?"":"Record plays this section once in LeYu and puts the sound in the clip, already lined up. In the browser’s box, choose this tab and keep “Also share tab audio” on.";
 const[,,W,H]=FMT[O.fmt];if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}ls_("leyu_stu",JSON.stringify(O));q(".vyt").classList.toggle("on",O.bg=="video"&&!!(vid&&vid.rc));q('[data-b="video"]').classList.toggle("on",O.bg=="video"&&!!vid&&!vid.rc);q(".vyt").disabled=!song.yt;q(".vqs").hidden=!song.yt;q(".vqt").textContent=(O.vq=="slow"?"Films at half speed, then plays once more for the sound. Takes about three times as long, but a busy Mac won’t make it stutter.":"Plays the section once and films it with its sound. If it stutters, close other apps or use Slow and smooth.")+" In the browser’s box, choose this tab and keep “Also share tab audio” on.";q(".vmr").hidden=!vid||!!vid.rc;q(".vch").textContent=vid&&vid.rc?"Record again":"Change video";paint();{const u=under();q(".szw").hidden=!u.length;q(".szw span").textContent="You moved "+u.map(k=>({song:"the song",brand:"the LeYu link",ly:"the lyrics"})[k]).join(" and ")+" to where the app may cover "+(u.length>1?"them.":u[0]=="ly"?"them.":"it.")}}
const reset=()=>{LC.clear();SP.clear();ui()};
function build(){const s=document.createElement("style");s.textContent=css;document.head.append(s);D=document.createElement("div");D.id="stu";D.setAttribute("role","dialog");D.setAttribute("aria-modal","true");D.setAttribute("aria-label","Make a clip");
 const tg=(k,t)=>`<button data-o="${k}">${t}</button>`,ch=(k,A)=>'<div class="cs">'+A.map(([v,t])=>`<button data-v="${k}=${v}">${t}</button>`).join("")+"</div>",rg=(k,t,lo,hi,st)=>`<label class="rg"><span>${t}</span><input type="range" data-r="${k}" min="${lo}" max="${hi}" step="${st}"><b></b></label>`,sec=(t,h,c)=>`<div class="${c||""}"><h4>${t}</h4>${h}</div>`;
 D.innerHTML=`<div class="sb"><div class="sp1"><div class="cw"><canvas tabindex="0" aria-label="Preview. Drag pieces to move them."></canvas></div><div class="pr cs"><button class="stp">Play</button><input class="sk" type="range" min="0" max="1" step=".01" value="0" aria-label="Position in the clip"><span class="tm"></span></div><p class="hint">Drag the song, lyrics or LeYu link to move them. Double-click to put one back.</p></div>
 <div class="sp2"><div class="hd"><b>Make a clip</b><button class="x" aria-label="Close">✕</button></div>
 <div class="tabs" role="tablist">${[["clip","Clip"],["bg","Background"],["text","Text"],["lay","Song"],["end","Ending"],["snd","Sound"],["post","Post"]].map(([k,t])=>`<button role="tab" data-t="${k}">${t}</button>`).join("")}</div><div class="bd">
 <div class="pg" data-p="clip">
 <div><h4>Shape</h4><div class="fm">${Object.entries(FMT).map(([k,[n,d,w,h]])=>`<button data-f="${k}"><i style="width:${Math.round(26*Math.min(1,w/h))}px;height:${Math.round(26*Math.min(1,h/w))}px"></i>${n}<small>${d}</small></button>`).join("")}</div>
 <div class="szr"><div class="cs" style="margin-top:12px">${tg("safe","Keep clear of app buttons")}${tg("gd","Show what the app covers")}</div><p class="sth">Matched to Instagram on an iPhone, which also cuts a little off both sides. The overlay is only in the preview, never in your video.</p><p class="sth szw"><span></span> <button class="lk szf">Move back</button></p></div></div>
 <div><h4>Section <em class="ln"></em></h4><div class="ll"></div><div class="tr"><div><span>Start</span><b class="ta"></b><button data-n="a-" aria-label="Start earlier">−</button><button data-n="a+" aria-label="Start later">+</button></div><div><span>End</span><b class="tz"></b><button data-n="z-" aria-label="End earlier">−</button><button data-n="z+" aria-label="End later">+</button></div></div><p class="sth">Tap the first line, then the last line.</p></div>
 </div><div class="pg" data-p="bg">
 <div class="bgs">${[["flow","Flow"],["move","Moving cover blur"],["art","Album cover"],["photo","Country photo"],["pic","Your image"],["video","Your video"]].map(([k,t])=>`<button data-b="${k}"><span>${t}</span></button>`).join("")}<button class="vyt"><span>The song’s video</span></button></div>
 <div class="im1"><h4>Your image</h4><div class="iml"><input class="tx iu" type="text" inputmode="url" placeholder="Paste an image link" aria-label="Image link" autocomplete="off" spellcheck="false"><button class="iug">Use</button></div><div class="cs" style="margin-top:8px"><button class="iuf">Choose an image</button><button class="iux">Remove</button></div><p class="sth ium"></p><input class="if" type="file" accept="image/*" hidden></div>
 ${sec("Flow colour",`<div class="sw">${FLC.map(([v,c,n])=>`<button class="flc" data-c="${v}" style="background:${c}" title="${n}" aria-label="${n}"></button>`).join("")}<label class="flc cu" title="Pick a colour"><input type="color" value="#7a3ff2" aria-label="Pick a colour"></label><button class="flc fcv" data-c="cover">From cover</button></div>`,"fl1")}
 <div class="vd1"><h4>Video</h4><p class="sth vnm" style="margin:0 0 8px"></p><div class="vmr">${ch("vm",[["start","Play from its start"],["song","Follow the song’s time"]])}</div><div class="tr"><div><span>Shift</span><b class="vsv"></b><button data-n="v-" aria-label="Video earlier">−</button><button data-n="v+" aria-label="Video later">+</button></div></div><div class="cs" style="margin-top:8px"><button class="vch">Change video</button><button class="vrm">Remove</button></div></div>
 ${sec("Adjust",rg("dim","Darken",0,.9,.01)+'<div class="pn1">'+rg("blur","Blur",0,40,1)+rg("zoom","Zoom",1,2.5,.01)+'<p class="sth">Drag an empty part of the picture to choose what shows.</p></div>')}
 <div class="vqs">${sec("Filming the song’s video",ch("vq",[["quick","Normal speed"],["slow","Slow and smooth"]])+'<p class="sth vqt"></p>')}</div><input class="vf" type="file" accept="video/*" hidden></div>
 <div class="pg" data-p="text">
 ${sec("Show",`<div class="cs">${tg("vo","Lyrics")}${tg("vr","Reading")}${tg("vt","Translation")}</div>`)}
 ${sec("Romanization",ch("kr",[["word","Whole words"],["dash","Split by syllable"],["above","Above each syllable"]]),"krs")}
 ${sec("Alignment",ch("al",[["left","Left"],["center","Centre"],["right","Right"]]))}
 ${sec("Font",ch("font",Object.entries(FONTS).filter(([k])=>k!="own").map(([k,f])=>[k,f[0]])).replace(/<\/div>$/,'<button class="own" data-v="font=own">Your font…</button></div>')+'<input class="ff" type="file" accept=".ttf,.otf,.woff,.woff2" hidden>')}
 ${sec("Weight",ch("wt",[[500,"Regular"],[600,"Medium"],[700,"Bold"],[900,"Heavy"]]))}
 ${sec("Size",rg("size","Lyrics",.5,1.8,.05)+rg("rs","Reading",.6,1.6,.05)+rg("ts","Translation",.6,1.6,.05)+rg("ls","Spacing",.5,2,.05))}
 ${sec("Colours",`<div class="cl">${[["co","Lyrics"],["cr","Reading"],["ct","Translation"]].map(([k,t])=>`<label><input type="color" data-k="${k}">${t}</label>`).join("")}</div><div class="cs" style="margin-top:8px"><button class="cma">Match cover</button><button class="cmr">Back to LeYu colours</button></div>`)}
 ${sec("Other lines",ch("oth",[["blur","Blurred"],["fade","Faded"],["hide","Hidden"]]))}
 ${sec("Extra",`<div class="cs">${tg("sh","Soft shadow")}</div>`)}</div>
 <div class="pg" data-p="lay">
 ${sec("Song",ch("song",[["row","Small cover"],["big","Big cover"],["off","Off"]])+'<div class="sss" style="margin-top:8px">'+rg("ss","Size",.5,1.8,.05)+"</div>")}
 ${sec("LeYu logo",`<div class="cs">${tg("brand","Logo")}${tg("url","Link")}</div>`+'<div class="bss" style="margin-top:8px">'+rg("bs","Size",.5,2.2,.05)+"</div>")}
 ${sec("Positions",'<div class="cs"><button class="rst">Put everything back</button></div>')}</div>
 <div class="pg" data-p="end">
 ${sec("End card",`<div class="cs">${tg("end","Show at the end")}</div>`+'<div class="ess" style="margin-top:8px">'+rg("es","Length",1.5,12,.5)+'<h4 style="margin-top:12px">During the ending</h4>'+ch("em",[["play","Music plays on"],["lyrics","Music and lyrics go on"],["fade","Music fades out"]])+'<h4 style="margin-top:14px">Look</h4>'+ch("ek",[["icon","App icon"],["plain","Logo only"]])+'<div style="height:6px"></div>'+ch("eb",[["same","Same background"],["black","Black"]])+'</div>')}</div>
 <div class="pg" data-p="snd">
 <div><h4>Sound <em class="an"></em></h4><div class="cs"><button class="rcb"></button><button class="ap"></button><button class="ax">No sound</button></div><div class="tr as"><div><span>Shift</span><b class="asv"></b><button data-n="s-" aria-label="Sound earlier">−</button><button data-n="s+" aria-label="Sound later">+</button></div></div><p class="sth ah"></p><input class="af" type="file" accept="audio/*,video/mp4" hidden></div>
 </div>
 <div class="pg" data-p="post">
 <div class="cs">${Object.entries(PN_).map(([k,t])=>`<button data-pl="${k}">${t}</button>`).join("")}</div>
 <div class="phk"><h4>Opening line</h4><button class="lk phn">Try another</button></div>
 <div class="pww"><h4>Word to teach</h4><div class="cs pwl"></div><p class="sth pwn"></p></div>
 <div class="pyt"><h4>Title</h4><input class="tx pyh" maxlength="100" aria-label="YouTube title"><div class="cs" style="margin-top:8px"><button class="pc1">Copy title</button></div></div>
 <div><h4><span class="pct">Caption</span> <em class="pcn"></em></h4><textarea class="tx pcap" rows="11" aria-label="Text for the post"></textarea><p class="sth bion">Put the link in Instagram’s Links field, because links in the bio text can’t be tapped.</p><div class="cs" style="margin-top:8px"><button class="on pc2">Copy</button></div></div>
 <details class="ptd"><summary>Edit the template</summary><textarea class="tx ptp" rows="9" aria-label="Template"></textarea><p class="sth">LeYu fills in: {hook} {song} {artist} {language} {word} {reading} {meaning} {words} {line} {lineReading} {translation} {link} {tags}</p><div class="cs" style="margin-top:8px"><button class="ptr">Back to LeYu’s template</button></div></details></div>
 </div><div class="ft"><div class="snr"><span class="snw"></span><button class="sna">Add sound</button></div><button class="go"><i></i><span>Export MP4</span></button></div></div></div>`;document.body.append(D);
 const q=s=>D.querySelector(s);cv=q("canvas");cx=cv.getContext("2d");q(".x").onclick=close;D.addEventListener("pointerdown",e=>{if(e.target===D)close()});q(".stp").onclick=start;q(".sk").oninput=e=>{stop();head=+e.target.value;paint()};
 D.querySelectorAll(".fm button").forEach(x=>x.onclick=()=>{O.fmt=x.dataset.f;reset()});D.querySelectorAll("[data-o]").forEach(x=>x.onclick=()=>{const k=x.dataset.o;O[k]=O[k]?0:1;if(!O.vo&&!O.vr&&!O.vt)O.vo=1;reset()});D.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>{if(x.dataset.b=="video"&&(!vid||vid.rc)){q(".vf").click();return}if(x.dataset.b=="pic"&&!pic){q(".if").click();return}stop();O.bg=x.dataset.b;ui()});
 const tab=k=>{D.querySelectorAll(".tabs button").forEach(x=>{const on=x.dataset.t==k;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});D.querySelectorAll(".pg").forEach(x=>x.hidden=x.dataset.p!=k);q(".bd").scrollTop=0;if(k=="post")post()};D.querySelectorAll(".tabs button").forEach(x=>x.onclick=()=>tab(x.dataset.t));tab("clip");
 D.querySelectorAll("[data-v]").forEach(x=>x.onclick=async()=>{const[k,v]=x.dataset.v.split("=");if(k=="font"&&v=="own"){q(".ff").click();return}O[k]=typeof O0[k]=="number"?+v:v;if(k=="vm"||k=="em")stop();if(k=="font"&&v=="wide")try{await document.fonts.load('400 40px "Dela Gothic One"',L.map(l=>l.o||"").join("").slice(0,1500)+"Aa")}catch(e){}if(k=="em"||k=="ek"||k=="eb")head=Math.min(total(),t1-t0+1.3);reset()});
 D.querySelectorAll("[data-r]").forEach(x=>x.oninput=()=>{const k=x.dataset.r,v=+x.value;if(k=="dim"||k=="blur"||k=="zoom"){O[k][O.bg]=v;ui()}else{O[k]=v;if(k=="es")head=Math.min(head,total());reset()}});
 D.querySelectorAll("[data-k]").forEach(x=>x.oninput=()=>{O[x.dataset.k]=x.value;reset()});
 const flw=async v=>{O.flc=v;await flowCol();ui()};D.querySelectorAll(".sw [data-c]").forEach(x=>x.onclick=()=>flw(x.dataset.c));q(".sw .cu input").oninput=e=>flw(e.target.value);
 q(".cma").onclick=async()=>{const p=song.cover&&await palette(song.cover,0);if(!p){wToast("This song has no cover to read colours from");return}const h=(c,d,l)=>{const[a,s]=rgb2hsl(c);return"#"+hsl2rgb((a+d+360)%360,Math.min(.9,Math.max(.12,s)),l).map(v=>Math.round(v).toString(16).padStart(2,"0")).join("")};O.co="#ffffff";O.cr=h(p.acc||p.avg,0,.8);O.ct=h(p.acc2||p.acc||p.avg,p.acc2?0:35,.74);reset()};
 q(".cmr").onclick=()=>{O.co=O0.co;O.cr=O0.cr;O.ct=O0.ct;reset()};q(".szf").onclick=()=>{const P=O.pos["9x16"]||{};under().forEach(k=>delete P[k]);O.safe=1;sel="";reset()};q(".rst").onclick=()=>{delete O.pos[O.fmt];sel="";ui()};
 q(".ff").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{const F=new FontFace("LeYu clip font",await f.arrayBuffer());await F.load();document.fonts.forEach(x=>{if(x.family.includes("LeYu clip font"))document.fonts.delete(x)});document.fonts.add(F);own=f.name;O.font="own";reset()}catch(e){wToast("Couldn’t read that font. Try a TTF, OTF or WOFF file.")}};
 D.querySelectorAll("[data-pl]").forEach(x=>x.onclick=()=>{PS.pl=x.dataset.pl;ptS();pshow()});q(".pwl").onclick=e=>{const x=e.target.closest("[data-w]");if(x){pw=+x.dataset.w;pshow()}};q(".phn").onclick=()=>{ph++;pshow()};
 q(".pc1").onclick=e=>pcopy(e.target,q(".pyh").value);q(".pc2").onclick=e=>pcopy(e.target,q(".pcap").value);q(".pcap").oninput=pcount;q(".ptp").oninput=e=>{const v=e.target.value;if(v==PT0[PS.pl])delete PS.tpl[PS.pl];else PS.tpl[PS.pl]=v;ptS();q(".pcap").value=pfill(v,pvals());pcount()};q(".ptr").onclick=()=>{delete PS.tpl[PS.pl];ptS();pshow()};
 {const F=q(".if"),U=q(".iu"),use=()=>{if(U.value.trim())picUse(U.value);else U.focus()};q(".iuf").onclick=()=>F.click();F.onchange=()=>{const f=F.files[0];F.value="";if(f)picUse(f)};q(".iug").onclick=use;U.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();use()}};
  q(".iux").onclick=()=>{picN++;stop();if(pic)URL.revokeObjectURL(pic.src);pic=null;picDB("del");picTh();q(".ium").textContent="";if(O.bg=="pic")O.bg="flow";ui()};
  /* paste a copied picture anywhere in the clip maker, or a link; or drop either on it */
  const from=T=>{const f=[...T.files||[]].find(f=>/^image\//.test(f.type));if(f)return f;const u=(T.getData("text/uri-list")||T.getData("text/plain")||"").trim().split(/\s*\n/)[0];return/^(https?:\/\/\S+|data:image\/\S+)$/i.test(u)?u:null},take=x=>{D.querySelector('[data-t="bg"]').click();picUse(x)};
  document.addEventListener("paste",e=>{if(!D.classList.contains("o")||job||rec)return;const x=from(e.clipboardData);if(!x||typeof x=="string"&&/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target!==U)return;e.preventDefault();take(x)});
  D.addEventListener("dragover",e=>e.preventDefault());D.addEventListener("drop",e=>{e.preventDefault();e.stopPropagation();if(job||rec)return;const x=from(e.dataTransfer);if(x)take(x);else if([...e.dataTransfer.files].length)wToast("Drop a picture here. For a video, use Your video.")})}
 const VF_=q(".vf");q(".vch").onclick=()=>vid&&vid.rc?record(1):VF_.click();q(".vyt").onclick=()=>{if(vid&&vid.rc){stop();O.bg="video";ui()}else record(1)};q(".vrm").onclick=()=>{stop();vdrop();O.bg="flow";ui()};VF_.onchange=async()=>{const f=VF_.files[0];VF_.value="";if(!f)return;stop();const s=q('[data-b="video"] span');s.textContent="Loading…";try{await vload(f)}catch(e){wToast("This browser can’t play that video. Try an MP4.")}s.textContent="Your video";ui()};
 /* drag: the piece under the pointer, or the picture itself on an empty spot */
 {let g=null;const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height]},hit=([x,y])=>["brand","song","ly"].find(k=>{const h=HB[k];return h&&x>h[0]-24&&x<h[0]+h[2]+24&&y>h[1]-24&&y<h[1]+h[3]+24})||(["art","photo","pic","video"].includes(O.bg)?"bg":"");
  const put=(k,X,Y,snap)=>{const[W,H]=[cv.width,cv.height],h=HB[k],R=RW();guide=[];if(k=="bg"){const im=srcOf(),z=O.zoom[O.bg]||1,s=Math.max(W/iw(im),H/ih(im))*z,ox=iw(im)*s-W,oy=ih(im)*s-H;O.pan[O.bg]=[ox>1?clamp(g.p0[0]-X/ox,0,1):.5,oy>1?clamp(g.p0[1]-Y/oy,0,1):.5];return}
   let x=X,y=Y;const w=h[2],hh=h[3];if(snap){const S=[[W/2,W/2,0],[R.m+w/2,R.m,0],[W-R.m-w/2,W-R.m,0]];if(safeOn())S.splice(1,2,[SZ.l+w/2,SZ.l,0],[SZ.r-w/2,SZ.r,0]);for(const[c,l]of S)if(Math.abs(x-c)<22){x=c;guide.push(["x",l]);break}const T=[[H/2,H/2]];if(safeOn())T.unshift([SZ.t+hh/2,SZ.t],[SZ.b-hh/2,SZ.b]);for(const[c,l]of T)if(Math.abs(y-c)<22){y=c;guide.push(["y",l]);break}}
   x=clamp(x,0,W);y=clamp(y,0,H);const P=O.pos[O.fmt]=O.pos[O.fmt]||{};P[k]=k=="ly"?[.5+(x-g.d0[0])/W,.5+(y-g.d0[1])/H]:[x/W,y/H]};
  /* the lyrics' own spot is measured from where they sit by default */
  const grab=k=>{const h=HB[k],p=(O.pos[O.fmt]||{})[k]||[.5,.5];if(k=="bg")return{p0:O.pan[O.bg]||[.5,.5]};const c=[h[0]+h[2]/2,h[1]+h[3]/2];return{c,d0:k=="ly"?[c[0]-(p[0]-.5)*cv.width,c[1]-(p[1]-.5)*cv.height]:null}};
  cv.onpointerdown=e=>{const p=at(e),k=hit(p);if(playT)stop();sel=k=="bg"?"":k;if(k){g={k,p,...grab(k)};cv.setPointerCapture(e.pointerId);cv.classList.add("dg")}paint()};
  cv.onpointermove=e=>{const p=at(e);if(!g){cv.style.cursor=hit(p)?"":"default";return}const dx=p[0]-g.p[0],dy=p[1]-g.p[1];if(!g.mv&&Math.hypot(dx,dy)<6)return;g.mv=1;if(g.k=="bg")put("bg",dx,dy);else put(g.k,g.c[0]+dx,g.c[1]+dy,1);paint()};
  cv.onpointerup=cv.onpointercancel=()=>{if(!g)return;g=null;guide=null;cv.classList.remove("dg");ui()};
  cv.ondblclick=e=>{const k=hit(at(e));if(k=="bg")delete O.pan[O.bg];else if(k&&O.pos[O.fmt])delete O.pos[O.fmt][k];ui()};
  cv.onkeydown=e=>{const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!v||!sel||!HB[sel])return;e.preventDefault();const s=e.shiftKey?20:4;g=grab(sel);put(sel,g.c[0]+v[0]*s,g.c[1]+v[1]*s);g=null;guide=null;ui()}}

 let pick=0;q(".ll").onclick=e=>{const x=e.target.closest("button");if(!x)return;stop();const i=+x.dataset.i;if(pick&&i>=a){b=i;pick=0}else{a=b=i;pick=1}sect();ui()};
 D.querySelectorAll("[data-n]").forEach(x=>x.onclick=()=>{stop();const[k,d]=x.dataset.n,s=d=="+"?1:-1;if(k=="v")vShift=Math.round((vShift+s*.2)*10)/10;else if(k=="s")audShift=Math.round((audShift+s*.05)*1000)/1000;else if(k=="a")t0=clamp(t0+s*.2,0,t1-1);else t1=clamp(t1+s*.2,t0+1,t0+90);head=Math.min(head,total());ui()});
 const F=q(".af");q(".rcb").onclick=()=>record();q(".sna").onclick=()=>{if(q(".sna").dataset.g){record(1);return}D.querySelector('[data-t="snd"]').click()};q(".ap").onclick=()=>F.click();F.onchange=async()=>{const f=F.files[0];F.value="";if(!f)return;stop();try{const c=new OfflineAudioContext(2,1,48000);aud=await c.decodeAudioData(await f.arrayBuffer());audName=f.name;audShift=0;audVid=0;audRec=null;audOff=false}catch(e){wToast("Couldn’t read that file. Try an MP3, M4A or WAV.")}ui()};q(".ax").onclick=()=>{stop();if(aud){aud=null;audShift=0;audVid=0;audOff=!!buf}else audOff=true;ui()};
 q(".go").onclick=run;addEventListener("keydown",e=>{if(!D.classList.contains("o"))return;const T=/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!="range"&&e.target.type!="color";if(e.key=="Escape"){e.stopImmediatePropagation();rec?rec.stop=1:close()}else if(e.key==" "&&!T&&e.target.tagName!="BUTTON"){e.preventDefault();e.stopImmediatePropagation();start()}else if(e.target===cv&&/^Arrow/.test(e.key))return;else if(!T&&!e.metaKey&&!e.ctrlKey&&e.key!="Tab"&&e.key!="Enter")e.stopPropagation()},true)}
function close(){if(rec){rec.stop=1}if(job){job.stop=1;return}stop();D.classList.remove("o");applyBg()}
async function run(){if(rec)return;const g=D.querySelector(".go"),T=g.querySelector("span"),B=g.querySelector("i");if(job){job.stop=1;return}stop();job={stop:0};T.textContent="Starting…";
 try{const r=await render(f=>{B.style.width=f*100+"%";T.textContent=Math.round(f*100)+"%  ·  tap to cancel"},job);if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(r.blob);window.stuLast=r;
  const l=document.createElement("a");l.href=lastUrl;l.download="LeYu "+(song.title||"clip").replace(/[\\/:*?"<>|]+/g," ").trim().slice(0,60)+" "+O.fmt+".mp4";l.click();wToast("Saved "+r.sec.toFixed(1)+" s, "+(r.blob.size/1048576).toFixed(1)+" MB"+(r.sound?"":r.mute?". This browser couldn’t add the sound.":", no sound")+". The words for your post are ready here.");D.querySelector('[data-t="post"]').click()}
 catch(e){if(e.message!="stop"){console.warn("clip:",e);wToast("Couldn’t make the video: "+e.message)}}job=null;B.style.width="0";T.textContent="Export MP4";vshow()}
window.stuRender=render;window.stuState=()=>({O,a,b,t0,t1,D,total,vid:()=>vid,vload:async f=>{await vload(f);ui()},hb:()=>HB,snd:()=>({aud,audVid,audName,audShift,audRec}),set:(x,y)=>{a=x;b=y;sect();reset()},aud:(B,n)=>{aud=B;audName=n;ui()},draw,cv});
window.stuStart=async()=>{if(!song||!L.some(l=>l.t!=null&&(l.o||"").trim())){wToast("Open a song with synced lyrics first");return}
 if(!D){try{const j=JSON.parse(ls_("leyu_stu")||"{}");Object.keys(O).forEach(k=>{if(k in j&&typeof j[k]==typeof O[k])O[k]=j[k]});if(!FMT[O.fmt])O.fmt="9x16";if(!["row","big","off"].includes(O.song))O.song="row";if(!FONTS[O.font]||O.font=="own")O.font="sys"}catch(e){}build()}
 if(typeof playing!="undefined"&&playing)pause();if(!["word","dash","above"].includes(O.kr))O.kr=KRD()?"dash":"word";/* start as the lyrics page is set */if(O.sv!=2){O.sv=2;Object.values(O.pos).forEach(p=>delete p.ly)}LC.clear();SP.clear();moveC=null;sel="";if(O.font=="wide")document.fonts.load('400 40px "Dela Gothic One"',L.map(l=>l.o||"").join("").slice(0,1500)+"Aa").then(reset,()=>{});
 if(sid!==song.id){sid=song.id;aud=null;audVid=0;audOff=false;audShift=0;vdrop();vShift=0}
 /* start with the A–B loop if there is one, else about 15 seconds from the line being sung */
 const at=i=>{let c=0;for(let j=0;j<L.length;j++)if(L[j].t!=null&&lt(j)<=i+.05)c=j;return c};if(A!=null&&B>A){a=at(A);b=Math.max(a,at(B-.3));sect();t0=A;t1=Math.min(B,A+90)}else{a=Math.max(0,cur);while(a<L.length-1&&!(L[a].o||"").trim())a++;b=a;while(b<L.length-1&&lineEnd(b)-lt(a)<13)b++;sect()}
 D.querySelector(".ll").innerHTML=L.map((l,i)=>`<button data-i="${i}"><span>${mmss(lt(i)).replace(/\.\d$/,"")}</span>${esc(zcLn(l.o||"")||"♪")}</button>`).join("");D.classList.add("o");if(!D.querySelector('[data-p="post"]').hidden)post();glOn=false;img=photo=null;const want=O.bg=="video"&&!vid?"flow":O.bg;O.bg="flow";ui();flowCol().then(()=>{if(O.bg=="flow")paint()});const w=D.querySelector(`.ll [data-i="${a}"]`);if(w)D.querySelector(".ll").scrollTop=w.offsetTop-D.querySelector(".ll").offsetTop-40;
 const s0=song,g=lg(song),[i,p]=await Promise.all([(async()=>{const u=cvU(song.cover,600),x=!/^data:|^blob:/.test(u||""),g=/mzstatic\.com/.test(u||"")?u.replace(/\/\d+x\d+bb\./,"/1500x1500bb."):u;return await load(g,x)||(g!=u?load(u,x):null)})(),load((XBG[g]||[])[0])]);if(!pic){const b=await picDB("get");if(b)pic=await load(URL.createObjectURL(b))}if(song!==s0)return;img=i;photo=p;picTh();if(!((want=="art"||want=="move")&&!img||want=="photo"&&!photo||want=="pic"&&!pic))O.bg=want;setDims();
 const th=(k,u)=>{const x=D.querySelector(`[data-b="${k}"]`);x.style.backgroundImage=u?`url("${u}")`:""};th("art",img&&img.src);th("photo",photo&&photo.src);D.querySelector(".vyt").style.backgroundImage=song.yt?`url("https://i.ytimg.com/vi/${song.yt}/mqdefault.jpg")`:"";{const e=flow(24,300,180);if(e)th("flow",e.toDataURL("image/jpeg",.8))}if(img)try{const c=document.createElement("canvas");c.width=200;c.height=120;moving(c.getContext("2d"),24,200,120);th("move",c.toDataURL("image/jpeg",.8))}catch(e){}ui()};
})();
