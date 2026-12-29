/* LeYu clip studio (creator tools only, loaded on demand by stuOpen in LeYu.html).
   Draws a section of the open song to a canvas frame by frame and writes an MP4 (H.264 + AAC) in the browser: WebCodecs for the encoding, stuMp4 for the file. */
(()=>{
const FMT={"9x16":["9:16","Reels, TikTok, Shorts",1080,1920],"4x5":["4:5","Instagram feed",1080,1350],"1x1":["1:1","Square",1080,1080],"16x9":["16:9","YouTube, X",1920,1080]};
const URLT="kris102.github.io/LeYu",FPS=30,LOGO=new Path2D("M12 2.5c5.5 0 9.5 3.9 9.5 8.9s-4 8.9-9.5 8.9c-1.2 0-2.4-.2-3.5-.6L3.5 21.5l1.3-4.2C3.3 15.7 2.5 13.7 2.5 11.4 2.5 6.4 6.5 2.5 12 2.5zM7.2 9.9v3h1.6v-3zM9.9 8.4v6h1.6v-6zM12.6 7.4v8h1.6v-8zM15.3 8.9v5h1.6v-5z");
const O={fmt:"9x16",bg:"flow",vo:1,vr:1,vt:1,head:"",chip:1,brand:1,end:1,size:1};
const END=2.2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
let D=null,cv,cx,a=0,b=0,t0=0,t1=0,aud=null,audName="",audShift=0,img=null,photo=null,gl=null,LC=new Map,playT=null,job=null,sid=null,lastUrl="";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mmss=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+":"+(s<9.95?"0":"")+s.toFixed(1)};
const lt=i=>L[i].t+off,lineEnd=i=>i+1<L.length?lt(i+1):lt(i)+4;
const total=()=>t1-t0+(O.end?END:0);

/* ---------- drawing ---------- */
const fam=()=>{const g=lg(song),f={ja:'"Hiragino Sans","Yu Gothic","Noto Sans JP"',ko:'"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR"',zh:zhTr()?'"PingFang TC","Microsoft JhengHei","Noto Sans TC"':'"PingFang SC","Microsoft YaHei","Noto Sans SC"'}[g];return'-apple-system,BlinkMacSystemFont,"SF Pro Display",'+(f?f+",":"")+'"Helvetica Neue",system-ui,sans-serif'};
const font=(c,w,px)=>c.font=w+" "+px+"px "+fam();
/* A lyric line as words made of units {t: text, rt: reading above it} */
function lineWords(l){const g=lg(song),o=l.o||"",r=g=="ko"&&!l.r?krRom(o,1):l.r||"";let el=wd(o,l.w),ab=false;zcEl(el,o);
 /* Japanese: place each reading over its kanji, joining word pieces a reading runs across (見|上げ) */
 if(O.vr&&r&&g=="ja"&&/[\u4e00-\u9fff]/.test(o)){let A=null;try{A=fgAlign(o,r)}catch(e){}if(A&&A.length){const C=[...o],cut=new Set([0,C.length]);let n=0;[...el.childNodes].forEach(k=>{cut.add(n);n+=[...k.textContent].length});if(n==C.length){A.forEach(x=>{for(let i=x.s+1;i<x.e;i++)cut.delete(i)});
  const B=[...cut].sort((x,y)=>x-y),W=[];for(let i=0;i+1<B.length;i++){const U=[];let p=B[i];A.filter(x=>x.s>=B[i]&&x.e<=B[i+1]).forEach(x=>{if(x.s>p)U.push({t:C.slice(p,x.s).join(""),rt:""});U.push({t:C.slice(x.s,x.e).join(""),rt:x.rd});p=x.e});if(p<B[i+1])U.push({t:C.slice(p,B[i+1]).join(""),rt:""});W.push(U)}return{W,ab:true,r:""}}}}
 if(O.vr&&r&&/[\u4e00-\u9fff]/.test(o)){try{if(g=="zh")ab=zpyRuby(el,r);else if(g=="ja")ab=fgRuby(el,o,r)}catch(e){}}
 const W=[...el.childNodes].map(n=>{if(n.nodeType==3)return[{t:n.data,rt:""}];return[...n.childNodes].flatMap(k=>k.nodeName=="RUBY"?[{t:k.firstChild.data||k.firstChild.textContent,rt:k.querySelector("rt").textContent}]:[{t:k.textContent,rt:""}])});
 return{W,ab,r:O.vr&&!ab&&r&&r.trim().toLowerCase()!=o.trim().toLowerCase()?r:""}}
/* Wrap words into rows no wider than max; each row is {w, U:[{t,rt,x,w,n0,n1}]} where n0/n1 count the sung characters before and after it */
function wrap(W,max,px,wt,rpx){const c=cx,R=[];let row={w:0,U:[]},n=0;const push=()=>{while(row.U.length&&!row.U[row.U.length-1].t.trim()){row.w-=row.U.pop().w}if(row.U.length)R.push(row);row={w:0,U:[]}};
 const mu=u=>{font(c,wt,px);let w=c.measureText(u.t).width;if(u.rt){font(c,600,rpx);w=Math.max(w,c.measureText(u.rt).width+rpx*.45)}return w};
 const cut=[];W.forEach(w=>{const S=w.map(u=>({...u,w:mu(u)})),tw=S.reduce((x,u)=>x+u.w,0);if(tw>max)S.flatMap(u=>u.w>max?[...u.t].map(ch=>({t:ch,rt:"",w:mu({t:ch})})):[u]).forEach(u=>cut.push([u]));else cut.push(S)});
 cut.forEach(S=>{const tw=S.reduce((x,u)=>x+u.w,0);if(row.w+tw>max&&S.some(u=>u.t.trim())&&row.U.length)push();S.forEach(u=>{if(!u.t.trim()&&!row.U.length)return;const k=[...u.t.replace(/\s/g,"")].length;u.x=row.w;u.n0=n;n+=k;u.n1=n;row.U.push(u);row.w+=u.w})});push();return{R,n}}
function layout(i,room){const K=O.fmt+i+"/"+Math.round(room);let y=LC.get(K);if(y)return y;let k=1;do{y=layoutAt(i,k);k*=.9}while(y.h>room&&k>.35);LC.set(K,y);return y}
function layoutAt(i,k){let y;const l=L[i],[,,W,H]=FMT[O.fmt],wide=W>H,S=(wide?88:W/H<.7?106:96)*O.size*k,max=W*(wide?.8:.84),P=[];
 const q=lineWords(l),tr=O.vt?trOf(l):"",sp=t=>t.split(/(\s+)/).filter(Boolean).map(t=>[{t,rt:""}]);let h=0;
 const add=(x,px,wt,rpx,col,kar,gap)=>{if(!x.R.length)return;h+=h?gap:0;x.R.forEach(r=>{const rh=(rpx?rpx*1.25:0)+px*1.24;P.push({...r,y:h,h:rh,px,wt,rpx,col,kar,n:x.n});h+=rh+(rpx?px*.08:0)})};
 if(O.vo&&l.o)add(wrap(q.W,max,S,700,q.ab?S*.4:0),S,700,q.ab?S*.4:0,"#ffffff",1,0);
 if(q.r)add(wrap(sp(q.r),max,S*(O.vo?.5:.8),600),S*(O.vo?.5:.8),600,0,O.vo?"#f3b6cf":"#ffffff",1,S*.12);
 if(tr)add(wrap(sp(tr),max,S*.47,600),S*.47,600,0,"rgba(255,255,255,.82)",0,S*.2);
 if(!P.length)h=S*.6;y={P,h,gap:S*(wide?.62:.72)};return y}
/* how much of the line is sung at song time p (0..1); lines without word timing are simply lit */
function sung(l,p){const k=l.k||KE.get(l);if(!k)return 1;const q=p-off;let s=0,n=0;for(const[x,y,i,j]of k){const m=j-i;n+=m;s+=q>=y?m:q>x&&y>x?m*(q-x)/(y-x):0}return n?s/n:1}
function drawLine(c,y,cxp,top,al,f){y.P.forEach(r=>{const x0=cxp-r.w/2,base=top+r.y+(r.rpx?r.rpx*1.25:0)+r.px*.95,N=f*r.n;
  r.U.forEach(u=>{const x=x0+u.x;if(!u.t.trim())return;const fr=r.kar?clamp((N-u.n0)/Math.max(1,u.n1-u.n0),0,1):1,put=()=>{font(c,r.wt,r.px);c.fillStyle=r.col;c.textAlign="center";c.fillText(u.t,x+u.w/2,base);if(u.rt){font(c,600,r.rpx);c.fillStyle="#f3b6cf";c.fillText(u.rt,x+u.w/2,base-r.px*.95-r.rpx*.02)}};
   if(fr<1){c.globalAlpha=al*.4;put()}if(fr>0){c.save();if(fr<1){c.beginPath();c.rect(x-1,top+r.y-r.px,u.w*fr+1,r.h+r.px*2);c.clip()}c.globalAlpha=al;put();c.restore()}})});c.globalAlpha=1}
function flow(t,W,H){if(!gl){const S=window.GLSRC;if(!S)return null;const e=document.createElement("canvas"),g=e.getContext("webgl2",{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return null;const P=g.createProgram();
  for(const[t,s]of[[g.VERTEX_SHADER,"#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.0-1.0,0.0,1.0);}"],[g.FRAGMENT_SHADER,S.F]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(P,h)}
  g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);g.bindVertexArray(g.createVertexArray());const U=n=>g.getUniformLocation(P,n);
  for(const[k,v]of Object.entries(S.CONFIG)){const l=U(k=="bgColor"?"uBg":"u"+k[0].toUpperCase()+k.slice(1));if(typeof v=="string"){const x=parseInt(v.slice(1),16);g.uniform3f(l,(x>>16&255)/255,(x>>8&255)/255,(x&255)/255)}else g.uniform1f(l,v)}gl={e,g,U}}
 const{e,g,U}=gl;if(e.width!=W||e.height!=H){e.width=W;e.height=H}g.viewport(0,0,W,H);g.uniform2f(U("iResolution"),W,H);g.uniform1f(U("iTime"),t);g.uniform2f(U("iMouse"),0,0);g.drawArrays(g.TRIANGLES,0,3);return e}
function cover(c,im,W,H,z){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,k=Math.max(W/iw,H/ih)*z;c.drawImage(im,(W-iw*k)/2,(H-ih*k)/2,iw*k,ih*k)}
let blurC=null;
function bg(c,t,W,H){c.fillStyle="#08153a";c.fillRect(0,0,W,H);const z=1.04+.05*(t/Math.max(8,total()));
 if(O.bg=="art"&&img){if(!blurC||blurC.im!==img||blurC.width!=W||blurC.height!=H){blurC=document.createElement("canvas");blurC.width=W;blurC.height=H;blurC.im=img;const q=blurC.getContext("2d");q.filter="blur(70px) saturate(1.35)";cover(q,img,W,H,1.35)}cover(c,blurC,W,H,z);c.fillStyle="rgba(8,6,16,.42)";c.fillRect(0,0,W,H)}
 else if(O.bg=="photo"&&photo){cover(c,photo,W,H,z);c.fillStyle="rgba(8,6,16,.5)";c.fillRect(0,0,W,H)}
 else{const e=flow(20+t,W,H);if(e)c.drawImage(e,0,0);c.fillStyle="rgba(6,6,18,.22)";c.fillRect(0,0,W,H)}
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(4,4,12,.45)");g.addColorStop(.28,"rgba(4,4,12,0)");g.addColorStop(.72,"rgba(4,4,12,0)");g.addColorStop(1,"rgba(4,4,12,.55)");c.fillStyle=g;c.fillRect(0,0,W,H)}
function logo(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s/24,s/24);c.fillStyle=col;c.fill(LOGO,"evenodd");c.restore()}
function fit(c,s,wt,px,max){font(c,wt,px);if(c.measureText(s).width<=max)return s;while(s.length>1&&c.measureText(s+"…").width>max)s=[...s].slice(0,-1).join("");return s+"…"}
/* Text rows for the headline, balanced over up to three lines */
function headRows(c,s,px,max){font(c,800,px);const R=[];let r="";s.split(/(?<=\s)|(?=[\u3040-\u30ff\u4e00-\u9fff])/).forEach(w=>{if(r&&c.measureText((r+w).trim()).width>max){R.push(r.trim());r=w}else r+=w});if(r.trim())R.push(r.trim());return R.slice(0,3)}
/* same number of rows, but as even as they go */
function headBal(c,s,px,max){const R=headRows(c,s,px,max);if(R.length<2)return R;let best=R;for(let m=max*.96;m>max*.4;m*=.96){const q=headRows(c,s,px,m);if(q.length>R.length||q.join("").replace(/\s/g,"")!=R.join("").replace(/\s/g,""))break;best=q}return best}
/* one frame: t seconds into the clip */
function draw(c,t){const[,,W,H]=FMT[O.fmt],wide=W>H,tall=H/W>1.5,len=t1-t0,p=t0+Math.min(t,len);bg(c,t,W,H);c.textBaseline="alphabetic";
 const eo=O.end?ease((t-len+.15)/.45):0;c.save();c.globalAlpha=1;
 if(eo<1){const lay=1-eo;let top=tall?H*.135:H*(wide?.09:.075),bot=tall?H*.8:H*(wide?.85:.88);
  if(O.head.trim()){const px=wide?60:tall?72:60,R=headBal(c,O.head.trim(),px,W*.86);c.globalAlpha=lay;c.fillStyle="#fff";c.textAlign="center";R.forEach((r,i)=>{font(c,800,px);c.fillText(r,W/2,top+px*(.9+i*1.16))});top+=px*1.16*R.length+px*.5}
  const chip=(x,y,al)=>{const s=wide?84:96,ti=fit(c,(song.title||"Untitled").trim(),700,s*.42,W*(wide?.32:.6)),ar=fit(c,song.artist||"",500,s*.32,W*(wide?.32:.6));font(c,700,s*.42);const w1=c.measureText(ti).width;font(c,500,s*.32);const w=s*1.24+Math.max(w1,c.measureText(ar).width);if(al)x-=w/2;
   c.save();c.beginPath();c.roundRect(x,y,s,s,s*.2);c.clip();if(img)c.drawImage(img,x,y,s,s);else{c.fillStyle="#f3b6cf";c.fillRect(x,y,s,s);logo(c,x+s*.2,y+s*.2,s*.6,"#2a1420")}c.restore();
   c.textAlign="left";c.fillStyle="#fff";font(c,700,s*.42);c.fillText(ti,x+s*1.24,y+s*(ar?.44:.64));if(ar){c.fillStyle="rgba(255,255,255,.68)";font(c,500,s*.32);c.fillText(ar,x+s*1.24,y+s*.86)}return s};
  const brand=(x,y,al)=>{const s=wide?50:54;c.globalAlpha=lay;font(c,800,s*.86);const w1=c.measureText("LeYu").width;font(c,600,s*.52);const w=s*1.2+w1+s*.4+c.measureText(URLT).width;x=al=="c"?x-w/2:x-w;logo(c,x,y,s,"#fff");c.textAlign="left";c.fillStyle="#fff";font(c,800,s*.86);c.fillText("LeYu",x+s*1.2,y+s*.8);c.fillStyle="rgba(255,255,255,.7)";font(c,600,s*.52);c.fillText(URLT,x+s*1.2+w1+s*.4,y+s*.76)};
  c.globalAlpha=lay;
  if(wide){const y=H*.885;if(O.chip)chip(W*.05,y-20);if(O.brand)brand(W*.95,y-6,"r")}
  else{if(O.chip)top+=chip(W/2,top,1)+30;if(O.brand)brand(W/2,bot-54,"c");if(O.brand)bot-=100}
  /* lyrics: the sung line sits in the middle of the space that is left */
  let cur=-1;for(let i=a;i<=b;i++)if(lt(i)<=p+.02)cur=i;if(!wide&&(O.head.trim()||O.chip))top+=10;const room=bot-top,mid=(top+bot)/2,k=cur<a?a:cur,C=[];let y=0;for(let i=a;i<=b;i++){const q=layout(i,room);C[i]=y+q.h/2;y+=q.h+q.gap}
  const e=k>a&&cur>=a?ease((p-lt(k)+.1)/.42):1,foc=k>a?C[k-1]+(C[k]-C[k-1])*e:C[k];
  for(let i=a;i<=b;i++){const q=layout(i,room),tp=mid+C[i]-foc-q.h/2,bt=tp+q.h;if(bt<top-40||tp>bot+40)continue;const on=cur>=a?i==k?e:i==k-1?1-e:0:0,edge=clamp(Math.min(1,(tp-top+56)/56,(bot-bt+56)/56),0,1);/* gone before it reaches the headline or the link */
   drawLine(c,q,W/2,tp,lay*(.26+.74*on)*(i==k?Math.max(edge,on*on):edge),i==k&&cur>=a?sung(L[i],p):1)}}
 if(eo>0){c.globalAlpha=eo;const s=wide?150:170,y=H/2-s*1.25;logo(c,W/2-s/2,y,s,"#fff");c.textAlign="center";c.fillStyle="#fff";font(c,800,s*.62);c.fillText("LeYu",W/2,y+s*1.72);font(c,600,s*.27);c.fillStyle="rgba(255,255,255,.85)";c.fillText("Learn languages through songs",W/2,y+s*2.24);font(c,700,s*.24);c.fillStyle="#f3b6cf";c.fillText(URLT,W/2,y+s*2.75)}
 c.restore()}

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
const src=()=>aud||(typeof buf!="undefined"&&buf&&!audOff?buf:null);let audOff=false;
/* AAC starts with a little silence of its own ("priming"); the player is told to skip it. 2112 is what Apple's encoder adds, 1024/2048 others. */
async function encAudio(B,sec,on){const R=48000,N=Math.ceil(sec*R),oc=new OfflineAudioContext(2,N,R),s=oc.createBufferSource(),g=oc.createGain(),len=t1-t0,at=t0+audShift;s.buffer=B;s.connect(g);g.connect(oc.destination);
 g.gain.setValueAtTime(0,0);g.gain.linearRampToValueAtTime(1,.06);const fe=O.end?len+.9:len;g.gain.setValueAtTime(1,Math.max(.07,fe-(O.end?1.1:.35)));g.gain.linearRampToValueAtTime(0,fe);if(at>=0)s.start(0,at);else s.start(-at,0);const r=await oc.startRendering();
 const cfg={codec:"mp4a.40.2",sampleRate:R,numberOfChannels:2,bitrate:192000};if(!window.AudioEncoder||!(await AudioEncoder.isConfigSupported(cfg)).supported)return null;
 const out=[];let ad=null,er=null;const e=new AudioEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);out.push({d});if(m&&m.decoderConfig&&m.decoderConfig.description)ad=m.decoderConfig.description},error:x=>er=x});e.configure(cfg);
 const l=r.getChannelData(0),q=r.getChannelData(1);for(let i=0;i<N;i+=4800){const n=Math.min(4800,N-i),d=new Float32Array(n*2);d.set(l.subarray(i,i+n),0);d.set(q.subarray(i,i+n),n);const A=new AudioData({format:"f32-planar",sampleRate:R,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/R*1e6),data:d});e.encode(A);A.close()}
 await e.flush();e.close();if(er)throw er;const extra=out.length*1024-N;return{as:out,ad,ar:R,apr:extra>=2112?2112:extra>=2048?2048:extra>=1024?1024:0}}
async function render(on,ctl){if(!window.VideoEncoder)throw new Error("This browser can’t make videos. Open LeYu in Chrome or Edge.");
 const[,,W,H]=FMT[O.fmt],sec=total(),N=Math.round(sec*FPS),cfg={codec:"avc1.640028",width:W,height:H,bitrate:12e6,framerate:FPS,latencyMode:"quality",avc:{format:"avc"}};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error("This browser can’t encode H.264 video. Open LeYu in Chrome or Edge.");
 const vs=[];let vd=null,col=null,er=null;const e=new VideoEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);vs.push({d,key:k.type=="key",t:k.timestamp});if(m&&m.decoderConfig){vd=vd||m.decoderConfig.description;col=col||m.decoderConfig.colorSpace}},error:x=>er=x});e.configure(cfg);
 const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 try{for(let i=0;i<N;i++){if(ctl.stop)throw new Error("stop");if(er)throw er;draw(x,i/FPS);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});e.encode(f,{keyFrame:i%(FPS*2)==0});f.close();
   while(e.encodeQueueSize>6&&!er)await new Promise(r=>{e.addEventListener("dequeue",r,{once:true});setTimeout(r,200)});if(i%3==0){on(i/N);await new Promise(r=>{const m=new MessageChannel;m.port1.onmessage=()=>{m.port1.close();r()};m.port2.postMessage(0)})}}
  await e.flush();if(er)throw er}finally{if(e.state!="closed")e.close()}
 for(let i=1;i<vs.length;i++)if(vs[i].t<=vs[i-1].t)throw new Error("The video encoder returned frames out of order.");
 const S=src(),au=S?await encAudio(S,sec):null,P={bt709:1,bt470bg:5,smpte170m:6},T={bt709:1,smpte170m:6,"iec61966-2-1":13},M={rgb:0,bt709:1,bt470bg:5,smpte170m:6};col=col||{};
 return{blob:stuMp4({w:W,h:H,fps:FPS,vs,vd,vcol:[P[col.primaries]||1,T[col.transfer]||1,M[col.matrix]||1],...(au||{})}),mute:!!S&&!au,sound:!!au,n:vs.length,sec}}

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
#stu input.tx{width:100%;box-sizing:border-box;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#fff;border-radius:12px;padding:11px 13px;font:500 14px inherit;font-family:inherit}#stu .ft{padding:14px 20px 18px;border-top:1px solid rgba(255,255,255,.08)}#stu .go{width:100%;border:0;border-radius:14px;padding:14px;background:#f3b6cf;color:#2a1420;font:700 15px inherit;font-family:inherit;cursor:pointer;position:relative;overflow:hidden}#stu .go i{position:absolute;inset:0 auto 0 0;width:0;background:rgba(42,20,32,.18)}#stu .go span{position:relative}
#stu button:focus-visible,#stu input:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media(max-width:860px){#stu .sb{width:100vw;height:100dvh;border-radius:0;border:0;grid-template-columns:1fr;grid-template-rows:42% 1fr}#stu .sp2{border-left:0}#stu .sp1{padding:12px;gap:8px}#stu .hd{padding:12px 16px 6px}#stu .bd{padding:4px 16px 14px}#stu .ft{padding:10px 16px calc(12px + env(safe-area-inset-bottom))}}`;
const load=(u,x)=>new Promise(r=>{if(!u)return r(null);const i=new Image;if(x)i.crossOrigin="anonymous";i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
let head=0,busy=0;
const paint=()=>{if(D&&cx){draw(cx,head);D.querySelector(".sk").value=head;D.querySelector(".tm").textContent=mmss(head)+" / "+mmss(total())}};
function stop(){if(!playT)return;cancelAnimationFrame(playT.r);if(playT.s)try{playT.s.stop()}catch(e){}if(playT.m&&playing)pause();playT=null;D.querySelector(".stp").textContent="Play"}
function start(){if(playT){stop();return}if(head>=total()-.05)head=0;const P={at:performance.now(),h:head,r:0};D.querySelector(".stp").textContent="Pause";
 if(aud){const c=new(window.AudioContext||webkitAudioContext),s=c.createBufferSource(),q=t0+audShift+head;s.buffer=aud;s.connect(c.destination);s.start(q<0?-q:0,Math.max(0,q),Math.max(.01,t1-t0-head));P.s=s;s.onended=()=>c.close()}
 else if(has()&&head<t1-t0){play(t0+head);P.m=1;P.w=1}playT=P;
 const f=()=>{if(playT!==P)return;P.r=requestAnimationFrame(f);
  if(P.m){const q=pos();if(P.w){if(Math.abs(q-t0-P.h)<1.5&&playing&&q>t0+P.h+.02||performance.now()-P.at>4000)P.w=0;else return}if(q<t1&&q>=t0-1){head=q-t0;P.at=performance.now();P.h=head}else{pause();P.m=0;head=t1-t0;P.at=performance.now();P.h=head}}
  else head=P.h+(performance.now()-P.at)/1000;if(head>=total()){head=total();paint();stop();return}paint()};f()}
function sect(){t0=Math.max(0,lt(a)-.4);t1=lineEnd(b);if(t1-t0>90)t1=t0+90;head=0}
function ui(){const q=s=>D.querySelector(s);D.querySelectorAll(".fm button").forEach(x=>x.classList.toggle("on",x.dataset.f==O.fmt));D.querySelectorAll("[data-o]").forEach(x=>{x.classList.toggle("on",!!O[x.dataset.o]);x.setAttribute("aria-pressed",!!O[x.dataset.o])});D.querySelectorAll("[data-b]").forEach(x=>{x.classList.toggle("on",O.bg==x.dataset.b);x.disabled=x.dataset.b=="art"&&!img||x.dataset.b=="photo"&&!photo});D.querySelectorAll("[data-s]").forEach(x=>x.classList.toggle("on",O.size==+x.dataset.s));
 q(".ll").querySelectorAll("button").forEach(x=>{const i=+x.dataset.i;x.className=(i>=a&&i<=b?"in":"")+(i==a?" a":"")+(i==b?" z":"")});q(".ln").textContent=(t1-t0).toFixed(1)+" s";q(".ta").textContent=mmss(t0);q(".tz").textContent=mmss(t1);q(".sk").max=total();
 const S=src();q(".an").textContent=S?(aud?audName:"Your imported file"):"No sound";q(".ap").textContent=aud?"Change file":"Add audio file";q(".ax").hidden=!S;q(".as").hidden=!aud;q(".asv").textContent=(audShift>=0?"+":"")+audShift.toFixed(1)+" s";
 q(".ah").textContent=S?"":"YouTube’s sound can’t be saved into a file. Add an audio file you have, or export without sound and add the song in Instagram or TikTok, starting at "+mmss(t0).replace(/\.\d$/,"")+".";
 const[,,W,H]=FMT[O.fmt];if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}ls_("leyu_stu",JSON.stringify({...O,head:O.head}));paint()}
const reset=()=>{LC.clear();ui()};
function build(){const s=document.createElement("style");s.textContent=css;document.head.append(s);D=document.createElement("div");D.id="stu";D.setAttribute("role","dialog");D.setAttribute("aria-modal","true");D.setAttribute("aria-label","Make a clip");
 const tg=(k,t)=>`<button data-o="${k}">${t}</button>`;
 D.innerHTML=`<div class="sb"><div class="sp1"><div class="cw"><canvas></canvas></div><div class="pr cs"><button class="stp">Play</button><input class="sk" type="range" min="0" max="1" step=".01" value="0" aria-label="Position in the clip"><span class="tm"></span></div></div>
 <div class="sp2"><div class="hd"><b>Make a clip</b><button class="x" aria-label="Close">✕</button></div><div class="bd">
 <div><h4>Shape</h4><div class="fm">${Object.entries(FMT).map(([k,[n,d,w,h]])=>`<button data-f="${k}"><i style="width:${Math.round(26*Math.min(1,w/h))}px;height:${Math.round(26*Math.min(1,h/w))}px"></i>${n}<small>${d}</small></button>`).join("")}</div></div>
 <div><h4>Section <em class="ln"></em></h4><div class="ll"></div><div class="tr"><div><span>Start</span><b class="ta"></b><button data-n="a-" aria-label="Start earlier">−</button><button data-n="a+" aria-label="Start later">+</button></div><div><span>End</span><b class="tz"></b><button data-n="z-" aria-label="End earlier">−</button><button data-n="z+" aria-label="End later">+</button></div></div><p class="sth">Tap the first line, then the last line.</p></div>
 <div><h4>Headline</h4><input class="tx" maxlength="90" placeholder="Learn a language with songs you love"></div>
 <div><h4>Show</h4><div class="cs">${tg("vo","Lyrics")}${tg("vr","Reading")}${tg("vt","Translation")}${tg("chip","Song")}${tg("brand","LeYu link")}${tg("end","End card")}</div></div>
 <div><h4>Text size</h4><div class="cs"><button data-s="0.8">Small</button><button data-s="1">Medium</button><button data-s="1.25">Large</button></div></div>
 <div><h4>Background</h4><div class="cs"><button data-b="flow">Flow</button><button data-b="art">Album cover</button><button data-b="photo">Country photo</button></div></div>
 <div><h4>Sound <em class="an"></em></h4><div class="cs"><button class="ap"></button><button class="ax">No sound</button></div><div class="tr as"><div><span>Shift</span><b class="asv"></b><button data-n="s-" aria-label="Sound earlier">−</button><button data-n="s+" aria-label="Sound later">+</button></div></div><p class="sth ah"></p><input type="file" accept="audio/*,video/mp4" hidden></div>
 </div><div class="ft"><button class="go"><i></i><span>Export MP4</span></button></div></div></div>`;document.body.append(D);
 const q=s=>D.querySelector(s);cv=q("canvas");cx=cv.getContext("2d");q(".x").onclick=close;D.addEventListener("pointerdown",e=>{if(e.target===D)close()});q(".stp").onclick=start;q(".sk").oninput=e=>{stop();head=+e.target.value;paint()};
 D.querySelectorAll(".fm button").forEach(x=>x.onclick=()=>{O.fmt=x.dataset.f;reset()});D.querySelectorAll("[data-o]").forEach(x=>x.onclick=()=>{const k=x.dataset.o;O[k]=O[k]?0:1;if(!O.vo&&!O.vr&&!O.vt)O.vo=1;reset()});D.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>{O.bg=x.dataset.b;ui()});D.querySelectorAll("[data-s]").forEach(x=>x.onclick=()=>{O.size=+x.dataset.s;reset()});
 q(".tx").oninput=e=>{O.head=e.target.value;ui()};let pick=0;q(".ll").onclick=e=>{const x=e.target.closest("button");if(!x)return;stop();const i=+x.dataset.i;if(pick&&i>=a){b=i;pick=0}else{a=b=i;pick=1}sect();ui()};
 D.querySelectorAll("[data-n]").forEach(x=>x.onclick=()=>{stop();const[k,d]=x.dataset.n,s=d=="+"?1:-1;if(k=="s")audShift=Math.round((audShift+s*.1)*10)/10;else if(k=="a")t0=clamp(t0+s*.2,0,t1-1);else t1=clamp(t1+s*.2,t0+1,t0+90);head=Math.min(head,total());ui()});
 const F=q("input[type=file]");q(".ap").onclick=()=>F.click();F.onchange=async()=>{const f=F.files[0];F.value="";if(!f)return;stop();try{const c=new OfflineAudioContext(2,1,48000);aud=await c.decodeAudioData(await f.arrayBuffer());audName=f.name;audShift=0;audOff=false}catch(e){wToast("Couldn’t read that file. Try an MP3, M4A or WAV.")}ui()};q(".ax").onclick=()=>{stop();if(aud){aud=null;audShift=0;audOff=!!buf}else audOff=true;ui()};
 q(".go").onclick=run;addEventListener("keydown",e=>{if(!D.classList.contains("o"))return;const T=/INPUT/.test(e.target.tagName)&&e.target.type!="range";if(e.key=="Escape"){e.stopImmediatePropagation();close()}else if(e.key==" "&&!T&&e.target.tagName!="BUTTON"){e.preventDefault();e.stopImmediatePropagation();start()}else if(!T&&!e.metaKey&&!e.ctrlKey&&e.key!="Tab"&&e.key!="Enter")e.stopPropagation()},true)}
function close(){if(job){job.stop=1;return}stop();D.classList.remove("o")}
async function run(){const g=D.querySelector(".go"),T=g.querySelector("span"),B=g.querySelector("i");if(job){job.stop=1;return}stop();job={stop:0};T.textContent="Starting…";
 try{const r=await render(f=>{B.style.width=f*100+"%";T.textContent=Math.round(f*100)+"%  ·  tap to cancel"},job);if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(r.blob);window.stuLast=r;
  const l=document.createElement("a");l.href=lastUrl;l.download="LeYu "+(song.title||"clip").replace(/[\\/:*?"<>|]+/g," ").trim().slice(0,60)+" "+O.fmt+".mp4";l.click();wToast("Saved "+r.sec.toFixed(1)+" s, "+(r.blob.size/1048576).toFixed(1)+" MB"+(r.sound?"":r.mute?". This browser couldn’t add the sound.":", no sound"))}
 catch(e){if(e.message!="stop"){console.warn("clip:",e);wToast("Couldn’t make the video: "+e.message)}}job=null;B.style.width="0";T.textContent="Export MP4"}
window.stuRender=render;window.stuState=()=>({O,a,b,t0,t1,D,total,set:(x,y)=>{a=x;b=y;sect();reset()},aud:(B,n)=>{aud=B;audName=n;ui()},draw,cv});
window.stuStart=async()=>{if(!song||!L.some(l=>l.t!=null&&(l.o||"").trim())){wToast("Open a song with synced lyrics first");return}
 if(!D){try{const j=JSON.parse(ls_("leyu_stu")||"{}");Object.keys(O).forEach(k=>{if(k in j&&typeof j[k]==typeof O[k])O[k]=j[k]});if(!FMT[O.fmt])O.fmt="9x16"}catch(e){}build()}
 if(typeof playing!="undefined"&&playing)pause();LC.clear();blurC=null;D.querySelector(".tx").value=O.head;
 if(sid!==song.id){sid=song.id;aud=null;audOff=false;audShift=0}
 /* start with the A–B loop if there is one, else about 15 seconds from the line being sung */
 const at=i=>{let c=0;for(let j=0;j<L.length;j++)if(L[j].t!=null&&lt(j)<=i+.05)c=j;return c};if(A!=null&&B>A){a=at(A);b=Math.max(a,at(B-.3));sect();t0=A;t1=Math.min(B,A+90)}else{a=Math.max(0,cur);while(a<L.length-1&&!(L[a].o||"").trim())a++;b=a;while(b<L.length-1&&lineEnd(b)-lt(a)<13)b++;sect()}
 D.querySelector(".ll").innerHTML=L.map((l,i)=>`<button data-i="${i}"><span>${mmss(lt(i)).replace(/\.\d$/,"")}</span>${esc(zcLn(l.o||"")||"♪")}</button>`).join("");D.classList.add("o");img=photo=null;ui();const w=D.querySelector(`.ll [data-i="${a}"]`);if(w)D.querySelector(".ll").scrollTop=w.offsetTop-D.querySelector(".ll").offsetTop-40;
 const s0=song,g=lg(song),[i,p]=await Promise.all([load(cvU(song.cover,600),!/^data:|^blob:/.test(song.cover||"")),load((XBG[g]||[])[0])]);if(song!==s0)return;img=i;photo=p;if(O.bg=="art"&&!img||O.bg=="photo"&&!photo)O.bg="flow";ui()};
})();
