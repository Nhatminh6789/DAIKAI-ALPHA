const mkI=b=>{const i=new Image();i.src=b;return i};const CHS=[{k:1.0562,fy:0.4259,im:[_A('assets/images/char_hachi_idle.png'),_A('assets/images/char_hachi_right.png'),_A('assets/images/char_hachi_left.png')].map(mkI)},{k:1.05,fy:0.4285,im:[_A('assets/images/char_sanyo_idle.png'),_A('assets/images/char_sanyo_right.png'),_A('assets/images/char_sanyo_left.png')].map(mkI),ov:[_A('assets/images/char_sanyo_ov_idle.png'),_A('assets/images/char_sanyo_ov_right.png'),_A('assets/images/char_sanyo_ov_left.png')].map(mkI)},{k:1.05,fy:0.4285,im:[_A('assets/images/char_jin_idle.png'),_A('assets/images/char_jin_right.png'),_A('assets/images/char_jin_left.png')].map(mkI)}];const W=384,H=448,cv=document.getElementById('c'),ctx=cv.getContext('2d');
const EMJ=new Image();EMJ.src=_A('assets/images/emj.png');
const LF_S=new Image(),LF_B=new Image();LF_S.src=_A('assets/images/leaf_s.png');LF_B.src=_A('assets/images/leaf_b.png');
const ITI={p:new Image(),s:new Image(),m:new Image()};ITI.p.src=_A('assets/images/it_p.png');ITI.s.src=_A('assets/images/it_s.png');ITI.m.src=_A('assets/images/it_m.png');const ITH={p:22,s:22,m:28};
const BGI=new Image();BGI.src=_A('assets/images/bgi.png');
const BOSS1I=new Image();BOSS1I.src=_A('assets/images/boss1i.png');
const BOSS1P=[0,1,2,3,4,5].map(i=>{const m=new Image();m.src=_A('assets/images/boss1_'+i+'.png');return m});
const HAMIN=new Image();HAMIN.src=_A('assets/images/hamin.png');
const B2P=[0,1,2,3].map(i=>{const m=new Image();m.src=_A('assets/images/b2_'+i+'.png');return m}),B3P=[0,1,2].map(i=>{const m=new Image();m.src=_A('assets/images/b3_'+i+'.png');return m});
const BOSSI=new Image();BOSSI.src=_A('assets/images/bossi.png');
const T2_B1=61,T2_END1=82,T2_B2=120,T_B1=50,T_B1_END=65,T_B2=98,BG_SPEED=1.2,BG_DARK=.38;
const STG_B64='assets/sounds/stage.m4a';
const aud=new Audio(STG_B64);aud.preload='auto';
let audN=1,sg2=0,ret2=0;const STG2='assets/sounds/stage2.mp3',STG3='assets/sounds/stage3.mp3';function setAud(n){if(audN===n)return;audN=n;aud.src=n===5?TOUR_MP3:n>=3?STG3:n>=2?STG2:STG_B64;aud.load()}
const aud2=new Audio('assets/sounds/boss_stage2.mp3');aud2.loop=true;aud2.preload='auto';
const aud3=new Audio('assets/sounds/boss_stage3.mp3');aud3.loop=true;aud3.preload='auto';let sg3=0,ret3=0;
let paused=false,pbShown=false;const pz=document.getElementById('pz'),pauseB=document.getElementById('pauseB');
function setPause(v){if(upgOn||(v&&state!=='play'))return;paused=v;pz.style.display=v?'flex':'none'}
pauseB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();setPause(true)});
document.getElementById('pzR').addEventListener('click',()=>setPause(false));
document.getElementById('pzS').addEventListener('click',()=>{setPause(false);start()});
document.getElementById('pzQ').addEventListener('click',()=>{setPause(false);over()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
const AC_Y=120;let rlM=60;let s2cg=null;let stg=1,s2t=0,s2i=0,s2bn=0,s2b1=0,s2b2=0,s2bw=0;
const CH_SPD=[.8,1.25,1],CH_HB=[.68,1.43,1];
let hbS=1,spdM=1;let zn=[],fbs=[],rk=[],ths=[],idleT=0,edgeT=0,burn=0,wet=0,icy=0,ancX=-999,ancY=-999,thCd=0;let gt=0,b1s=0,b2s=0,b1Left=0,retryA=0,b2Mana=0,toast=null,lz=[],lf=[];
const PW_LOSS=10,DB_FRAMES=30,PHASE_TIME=1800;
const BM_B64='assets/sounds/boss_phase2.mp3';
const bm=(()=>{let ctx=null,buf=null,src=null,gain=null,loading=0,susp=false,mv=1;const XF=2.0;
async function load(){if(loading)return;loading=1;try{const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();
const u=new Uint8Array(await(await fetch(BM_B64)).arrayBuffer());
const b=await new Promise((res,rej)=>{const p=ctx.decodeAudioData(u.buffer,res,rej);if(p&&p.catch)p.catch(rej)});
const sr=b.sampleRate,N=b.length,ch=b.numberOfChannels;let S=0;
outer:for(;S<N;S++)for(let c=0;c<ch;c++)if(Math.abs(b.getChannelData(c)[S])>.004)break outer;
const Xs=Math.round(XF*sr),Ls=N-S-Xs;buf=ctx.createBuffer(ch,Ls,sr);
for(let c=0;c<ch;c++){const d=b.getChannelData(c),o=buf.getChannelData(c);
for(let i=Ls-1;i>=Xs;i--)o[i]=d[S+i];
for(let i=0;i<Xs;i++){const t=i/Xs*Math.PI/2;o[i]=d[S+i]*Math.sin(t)+d[S+Ls+i]*Math.cos(t)}}
}catch(e){buf=null}}
function stopNow(){if(!src)return;try{src.stop()}catch(e){}src=null}
return{load,setVol(v){mv=v;if(gain&&src&&ctx){try{gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setValueAtTime(.7*mv,ctx.currentTime)}catch(e){}}},
reset(){stopNow();if(ctx&&susp){susp=false;try{ctx.resume()}catch(e){}}},
resume(){if(ctx)try{ctx.resume()}catch(e){}},
sync(want,run){if(!ctx||!buf)return;
if(!run){if(!susp){susp=true;try{ctx.suspend()}catch(e){}}return}
if(susp){susp=false;try{ctx.resume()}catch(e){}}
const now=ctx.currentTime;
if(want&&!src){gain=ctx.createGain();gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.7*mv,now+.4);
src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(gain);gain.connect(ctx.destination);src.start()}
else if(!want&&src){const sx=src,g=gain;src=null;try{g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+.8)}catch(e){}setTimeout(()=>{try{sx.stop()}catch(e){}},900)}}}})();
let stgBase=.7,sg=0;
function stgVol(v){stgBase=Math.min(1,.7*v);bm.setVol(v)}
function stgClock(){if(!aud.paused&&aud.readyState>=2&&!aud.error){gt=aud.currentTime;}else gt+=1/60}
function stgSync(run){const boss=!!bs&&!bs.lv&&bs.ph===2,b2=boss&&stg===2,b3=boss&&stg===3;bm.sync(boss&&!b2&&stg!==3&&mus.isOn(),run);
if(!run){if(!aud.paused)aud.pause();if(!aud2.paused)aud2.pause();if(!aud3.paused)aud3.pause();return}
if(b2){sg2=Math.min(1,sg2+1/20);aud2.muted=!mus.isOn();if(aud2.paused&&--ret2<=0){ret2=60;const p=aud2.play();if(p&&p.catch)p.catch(()=>{})}}else{sg2=Math.max(0,sg2-1/20);if(sg2===0&&!aud2.paused)aud2.pause()}
if(b3){sg3=Math.min(1,sg3+1/20);aud3.muted=!mus.isOn();if(aud3.paused&&--ret3<=0){ret3=60;const p=aud3.play();if(p&&p.catch)p.catch(()=>{})}}else{sg3=Math.max(0,sg3-1/20);if(sg3===0&&!aud3.paused)aud3.pause()}
if(!boss&&!clr){if(aud.paused&&--retryA<=0){retryA=60;try{if(Math.abs(aud.currentTime-gt)>.3)aud.currentTime=gt}catch(e){}aud.muted=!mus.isOn();const p=aud.play();if(p&&p.catch)p.catch(()=>{})}sg=Math.min(1,sg+1/20)}
else{sg=Math.max(0,sg-1/20);if(sg===0&&!aud.paused)aud.pause()}
const sv=(a,v)=>{v=Math.min(1,v);if(Math.abs(a.volume-v)>.004)a.volume=v};sv(aud,stgBase*sg);sv(aud2,stgBase*sg2);sv(aud3,stgBase*sg3)}
function spawnOK(){return gt<T_B1||(b1Left&&gt<T_B2)}
let bs=null,bossDone=0,clr=0,endT=0;
const mkBoss=ph=>({x:W/2,y:-70,t:0,hp:ph===1?480:336,max:ph===1?480:336,on:0,sp:0,ph,bar:0,bars:ph===1?1:5,inv:0,lv:0,pt:0,clean:1,txt:0,mph:0,amp:100,my:0,tx:W/2,lim:1800,sd:0,rs:12345,ci:0});
let bombQ=0;const K={shoot:0,slow:0,bomb:0},kb={l:0,r:0,u:0,d:0},dp={x:0,y:0};
const RC=new Map(),rectOf=el=>{let r=RC.get(el);if(!r){r=el.getBoundingClientRect();RC.set(el,r)}return r};
addEventListener('resize',()=>RC.clear());addEventListener('orientationchange',()=>RC.clear());
const pad=document.getElementById('dpad'),ps=[...pad.querySelectorAll('i')],jk=pad.querySelector('.jk');
function dpUpdate(e){const r=rectOf(pad),R=r.width/2,x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-r.height/2)/(r.height/2);
if(ST.joy){const d=Math.hypot(x,y)||1e-6,g=.6+.8*ST.sens,a=d>.12?Math.min(1,(d-.12)/.88*g):0;dp.x=x/d*a;dp.y=y/d*a;const o=Math.min(d,1)*R*.58;jk.style.setProperty('--jx',x/d*o+'px');jk.style.setProperty('--jy',y/d*o+'px');jk.classList.add('on');return}
const t=.28*(1.5-ST.sens);dp.x=Math.abs(x)>t?Math.sign(x):0;dp.y=Math.abs(y)>t?Math.sign(y):0;
ps[0].classList.toggle('on',dp.y<0);ps[1].classList.toggle('on',dp.y>0);ps[2].classList.toggle('on',dp.x<0);ps[3].classList.toggle('on',dp.x>0)}
function dpEnd(){dp.x=dp.y=0;ps.forEach(p=>p.classList.remove('on'));jk.classList.remove('on');jk.style.setProperty('--jx','0px');jk.style.setProperty('--jy','0px')}
pad.addEventListener('pointerdown',e=>{RC.delete(pad);pad.setPointerCapture(e.pointerId);dpUpdate(e);e.preventDefault()});
pad.addEventListener('pointermove',e=>{if(pad.hasPointerCapture(e.pointerId))dpUpdate(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>pad.addEventListener(n,dpEnd));
const bt=document.getElementById('btns'),bEl={bomb:document.querySelector('[data-k=bomb]'),shoot:document.querySelector('[data-k=shoot]'),slow:document.querySelector('[data-k=slow]')},fing=new Map();
function hitB(x,y){let best=null,bd=1.05;for(const k in bEl){const r=rectOf(bEl[k]),d=Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)/(r.width/2);if(d<bd){bd=d;best=k}}return best}
function bUpdate(){const wasB=K.bomb;K.shoot=K.slow=K.bomb=0;for(const f of fing.values()){if(f.o==='shoot'){K.shoot=1;if(f.c==='slow')K.slow=1}else if(f.o==='slow')K.slow=1;else if(f.o==='bomb'&&f.c==='bomb')K.bomb=1}if(K.bomb&&!wasB&&state==='play'&&!paused)bombQ=1;for(const k in bEl)bEl[k].classList.toggle('on',!!K[k])}
bt.addEventListener('pointerdown',e=>{if(!fing.size)for(const k in bEl)RC.delete(bEl[k]);const h=hitB(e.clientX,e.clientY);if(!h)return;bt.setPointerCapture(e.pointerId);fing.set(e.pointerId,{o:h,c:h});bUpdate();e.preventDefault()});
bt.addEventListener('pointermove',e=>{const f=fing.get(e.pointerId);if(f){f.c=hitB(e.clientX,e.clientY);bUpdate()}});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>bt.addEventListener(n,e=>{fing.delete(e.pointerId);bUpdate()}));
document.addEventListener('contextmenu',e=>e.preventDefault());
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('selectstart',e=>e.preventDefault());
document.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('touchstart',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
let _lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-_lt<350&&!(e.target.closest&&e.target.closest('button')))e.preventDefault();_lt=n},{passive:false});
addEventListener('scroll',()=>{if(scrollX||scrollY)scrollTo(0,0)});
document.addEventListener('touchmove',e=>{const t=e.target,x=t&&t.closest?t.closest('.scy'):null;if(x&&x.scrollHeight>x.clientHeight+1)return;e.preventDefault()},{passive:false});
const km={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'};
const ISPC=matchMedia('(hover:hover) and (pointer:fine)').matches;document.body.classList.toggle('pc',ISPC);
const KBD={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',shoot:'KeyZ',bomb:'KeyX',slow:'ShiftLeft',pause:'KeyP'},KBM={...KBD},KPLAY={tgS:0,tgW:0};
let kbCap=null;
addEventListener('keydown',e=>{if(!kbCap)return;e.stopImmediatePropagation();e.preventDefault();kbCap(e)},true);
const kcode=e=>e.code==='ShiftRight'?'ShiftLeft':e.code.replace('Numpad','Digit'),kact=e=>{const c=kcode(e);for(const a in KBM)if(KBM[a]===c)return a;return null};
const KDIR={up:'u',down:'d',left:'l',right:'r'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const a=kact(e);
if(a){if(KDIR[a])kb[KDIR[a]]=1;
else if(a==='shoot'){if(!e.repeat)K.shoot=KPLAY.tgS?(K.shoot?0:1):1}
else if(a==='slow'){if(!e.repeat)K.slow=KPLAY.tgW?(K.slow?0:1):1}
else if(a==='bomb'){if(!K.bomb&&state==='play'&&!paused)bombQ=1;K.bomb=1}
else if(a==='pause'&&state==='play'&&!e.repeat)setPause(!paused)}
if(e.key==='Escape'&&state==='play'&&!e.repeat)setPause(!paused);
if(e.key==='Enter'&&state!=='play'&&stage==='menu'&&!editing&&msel.style.display!=='flex')openCsel();
if(a||e.key.startsWith('Arrow')||e.key===' '||e.key==='Enter'||e.key==='Escape')e.preventDefault()});
addEventListener('keyup',e=>{const a=kact(e);if(!a)return;if(KDIR[a])kb[KDIR[a]]=0;else if(a==='shoot'){if(!KPLAY.tgS)K.shoot=0}else if(a==='slow'){if(!KPLAY.tgW)K.slow=0}else if(a==='bomb')K.bomb=0});
addEventListener('blur',()=>{kb.l=kb.r=kb.u=kb.d=0;K.bomb=0;if(!KPLAY.tgS)K.shoot=0;if(!KPLAY.tgW)K.slow=0});
const ov=document.getElementById('ov'),msg=document.getElementById('msg');
const HBK=new Image(),HBR=new Image();HBK.src=_A('assets/images/hbk.png');HBR.src=_A('assets/images/hbr.png');
const WGH=new Image();WGH.src=_A('assets/images/wing_sanyo_holo.png');const WGM=new Image();WGM.src=_A('assets/images/wing_sanyo_metal.png');
function drawWings(c,x,y,dh,pose){if(!WGH.complete||!WGH.naturalWidth||!WGM.complete||!WGM.naturalWidth)return;
const tt=typeof t==='number'?t:0,ww=dh*1.18,wh=ww*WGH.naturalHeight/WGH.naturalWidth,fl=Math.sin(tt/9),
al=.5+.08*Math.sin(tt/5)+(tt%113<3?-.18:0);
c.save();c.translate(x,y-dh*.03);c.rotate(pose===1?.12:pose===2?-.12:0);c.scale(1+.05*fl,1+.03*fl);
c.globalAlpha=Math.max(.2,al);c.drawImage(WGH,-ww/2,-wh/2,ww,wh);
c.globalCompositeOperation=ST.low?'source-over':'lighter';c.globalAlpha=.16+.05*Math.sin(tt/6);c.drawImage(WGH,-ww/2,-wh/2,ww,wh);
c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(WGM,-ww/2,-wh/2,ww,wh);c.restore()}
const SPR_H=48,HBFY=.4249;function drawChar(c,ch,x,y,pose,ax){const S=CHS[ch],im=S.im[pose];if(!im.complete||!im.naturalWidth)return;const dh=SPR_H*S.k,dw=dh*im.naturalWidth/im.naturalHeight,X=x-dw/2,Y=y-dh*S.fy;if(ch===1)drawWings(c,x,y,dh,pose);c.drawImage(im,X,Y,dw,dh);if(ax&&S.ov&&S.ov[pose].complete)c.drawImage(S.ov[pose],X,Y,dw,dh)}
const HB_H=SPR_H,HB_A=.28;
const MAG=30,JIN_DMG=33/36,JIN_IV=60/11/6;
let CH=0,axs=[],axH=1,axT=0,axTg=0,axLast=0;let state='title',P,pb,eb,en,fx,t,score,spawnT,bombT,lastBomb=0,shotT,rc=0,RY=64,G0=10,ammo=MAG,rl=0;
let tr=[],sprayI=0,sprayT=99,mvg=0,mvB=0,spB=0,dr=0,drOff=0,dying=0,items=[],lvP=0,lvS=0;
function spread(){return mvB+spB}
function ivl(){return lvS<=50?9-3*lvS/50:6-2*(lvS-50)/50}
function pmul(){return lvP<=50?.667+.333*lvP/50:1+.5*(lvP-50)/50}
const EHX={1:2.5,2:2.5,3:3.5};
function drop(e){const mk=k=>items.push({x:e.x+(Math.random()-.5)*16,y:e.y,vy:-2-Math.random(),k}),ok=k=>(k==='p'?lvP:lvS)<100;
if(e.ty){for(let i=0;i<2;i++){if(ok('p'))mk('p');if(ok('s'))mk('s')}}
else if(Math.random()<.6){const k=Math.random()<.5?'p':'s',o=k==='p'?'s':'p';if(ok(k))mk(k);else if(ok(o))mk(o)}
}
function pickup(k){if(k==='st'){score+=100;return}if(k==='m'){if(P.mana<P.mx)P.mana=Math.min(P.mx,P.mana+30);else score+=100}else if(k==='p'){if(lvP<100)lvP++;else score+=100}else{if(lvS<100)lvS++;else score+=100}}
function start(){K.shoot=K.slow=0;contLeft=3;ctE.style.display='none';paused=false;pz.style.display='none';menu.style.display='none';csel.style.display='none';axReset();mus.stop();state='play';ov.style.display='none';P={x:W/2,y:H-50,inv:90,mana:CH===2?60:100,mx:CH===2?60:100,soul:15};pb=[];tr=[];upReset();sprayI=0;sprayT=99;mvB=spB=dr=drOff=dying=0;bombQ=0;items=[];lvP=lvS=0;eb=[];en=[];fx=[];t=0;score=0;stg=1;s3reset();s3bn=stg===3?200:0;s2t=0;s2i=0;s2reset();s2bn=stg===2?150:0;spawnT=30;bombT=0;shotT=0;rc=0;ammo=MAG;rl=0;bs=null;bossDone=0;clr=0;endT=0;gt=0;b1s=0;b2s=0;b1Left=0;retryA=0;i1=0;i2=0;b1LT=0;g1=0;g2=0;b2Mana=0;toast=null;lz=[];lf=[];setAud(stg);aud.loop=false;aud2.pause();try{aud2.currentTime=0}catch(e){}sg2=0;aud3.pause();try{aud3.currentTime=0}catch(e){}sg3=0;try{aud.currentTime=0}catch(e){}stgVol(mixV(ST.vm,ST.vu));aud.muted=!mus.isOn();sg=0;bm.reset();bm.load();bm.resume();hbS=CH_HB[CH]||1;spdM=CH_SPD[CH]||1;icy=0;if(GM==='tour')toInit()}
let contLeft=3;const ctE=document.getElementById('ct');
function showCont(){state='cont';paused=false;document.getElementById('ctT').innerHTML='Còn '+contLeft+' lượt hồi sinh<br>Hồi đầy mana, soul, power và speed · điểm về 0';ctE.style.display='flex'}
document.getElementById('ctY').addEventListener('click',()=>{if(state!=='cont')return;contLeft--;ctE.style.display='none';state='play';P.mana=P.mx;if(CH===2)P.soul=30;lvP=lvS=100;score=0;P.inv=150;P.x=W/2;P.y=H-50;eb=[];lz=[];lf=[];s3fl=[];dying=0;bombT=0;bombQ=0;if(bs)bs.clean=0});
document.getElementById('ctN').addEventListener('click',()=>{ctE.style.display='none';over()});
function over(){if(GM==='camp'&&typeof profCamp==='function')profCamp();else if(GM==='tour')toProf();ctE.style.display='none';state='over';paused=false;pz.style.display='none';scE.textContent=GM==='tour'?'TOURNAMENT · '+score:(clr?'STAGE '+stg+' CLEAR!':'');menu.style.display='flex';mus.start()}
function ebul(x,y,a,s,c,w){eb.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:c||0,w:w||0})}
const SPD=2.0;
function mkPath(P){const pts=P.map(q=>[q[0]*W,q[1]*H]),out=[];
for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];
for(let k=0;k<16;k++){const t=k/16,t2=t*t,t3=t2*t,f=n=>.5*(2*b[n]+(-a[n]+c[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t2+(-a[n]+3*b[n]-3*c[n]+d[n])*t3);out.push([f(0),f(1)])}}
out.push(pts[pts.length-1]);const cum=[0];for(let i=1;i<out.length;i++)cum.push(cum[i-1]+Math.hypot(out[i][0]-out[i-1][0],out[i][1]-out[i-1][1]));
return{pts:out,cum,len:cum[cum.length-1]}}
function pathAt(pa,d){if(d>=pa.len)return null;const c=pa.cum;let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<=d)lo=m;else hi=m}
const f=(d-c[lo])/Math.max(1e-6,c[hi]-c[lo]),a=pa.pts[lo],b=pa.pts[hi];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
const offP=(pa,dx)=>{if(!dx)return pa;const c=pa._o||(pa._o={});return c[dx]||(c[dx]={pts:pa.pts.map(q=>[q[0]+dx,q[1]]),cum:pa.cum,len:pa.len})};
const SM_HP=6,ROW2=[-16,16],ROW3=[-30,0,30];
const secTo=(pa,test)=>{for(let i=0;i<pa.pts.length;i++)if(test(pa.pts[i]))return pa.cum[i]/SPD/60;return pa.len/SPD/60};
const P1=mkPath([[.304,-.08],[.304,.127],[.307,.374],[.325,.475],[.371,.59],[.441,.683],[.531,.748],[.83,.97],[1.15,1.1]]);
const P2=mkPath([[.808,-.08],[.808,.209],[.826,.319],[.826,.466],[.797,.577],[.732,.712],[.627,.816],[.536,.869],[.30,1],[0,1.15]]);
const P3L=[[.142,-.08],[.142,.058],[.142,.284],[.169,.363],[.2,.448],[.231,.496],[.293,.562],[.356,.599],[.444,.617],[.6,.66],[.85,.78],[1.12,.92]];
const P3a=mkPath(P3L),P3b=mkPath(P3L.map(q=>[1-q[0],q[1]]));
const P5=mkPath([[1.02,-.04],[.907,.048],[.706,.188],[.487,.402],[.252,.667],[.05,.885],[-.1,1]]);
const P6=mkPath([[.19,-.06],[.285,.118],[.397,.261],[.45,.374],[.51,.496],[.6,.626],[.772,.817],[.95,.99],[1.1,1.1]]);
function buildSC(list,abs0){const L=[],dd=a=>1+(abs0+a)/40;let cg=false,gb=null,rw=ROW2,wi=0,np=0;
const S=(at,pa,fm,fa)=>{for(const dx of rw)L.push({at,k:'s',pa:offP(pa,dx),fm,fa:fa||0,d:dd(at),gate:cg,rel:cg?at-gb:0})};
const B=(at,x,y,fm,off,hold)=>L.push({at,k:'b',x,y,fm,off:off||0,hold:hold||8,d:dd(at),gate:cg,rel:cg?at-gb:0});
for(const f of list){const a=f[1];cg=false;np=[3,4,7,8,9,10].includes(f[0])?1:0;rw=np?ROW2:(wi++%2?ROW2:ROW3);
if(f[0]===1||f[0]===2){const pa=f[0]===1?P1:P2,n=7,gap=.5;for(let i=0;i<n;i++)S(a+i*gap,pa,'s');
B(a+(n-1)*gap+secTo(pa,q=>q[1]>=H/2),f[0]===1?.71:.41,f[0]===1?.21:.276,'t')}
else if(f[0]===3){const fa=P3a.cum[P3a.pts.findIndex(q=>Math.abs(q[0]-W/2)<50)];for(let i=0;i<6;i++){S(a+i*.55,P3a,'m',fa);S(a+i*.55,P3b,'m',fa)}}
else if(f[0]===4){B(a,.116,.27,'r',0,9);B(a,.53,.28,'t',0,9);B(a,.93,.27,'r',54,9)}
else if(f[0]===5||f[0]===6){const pa=f[0]===5?P5:P6;for(let b=0;b<3;b++)for(let i=0;i<4;i++)S(a+b*2.2+i*.45,pa,'s')}
else if(f[0]===8){for(let i=0;i<5;i++){S(a+i*.45,P5,'s');S(a+.2+i*.45,P6,'s')}}
else if(f[0]===9){const fa=P3a.cum[P3a.pts.findIndex(q=>Math.abs(q[0]-W/2)<50)];for(let i=0;i<4;i++){S(a+i*.5,P3a,'m',fa);S(a+i*.5,P3b,'m',fa)}}
else if(f[0]===10){for(let i=0;i<5;i++){S(a+i*.45,P1,'s');S(a+.2+i*.45,P2,'s')}}
else if(f[0]===7){B(a,.128,.273,'r',0,9);B(a,.80,.268,'r',36,9);B(a,.521,.602,'r',72,9)}}
return L.sort((x,y)=>x.at-y.at)}
const SC1=buildSC([[1,1.5],[10,8],[2,14],[9,20.5],[3,26],[8,32.5],[4,38],[10,43.5]],0),SC2=buildSC([[5,1],[8,8],[6,14],[9,20.5],[7,26],[10,29.5]],T_B1_END);
let i1=0,i2=0,b1LT=0,g1=0,g2=0;const noBig=()=>!en.some(e=>e.ty===1&&e.hp>0&&!e.gone);
function spawnEv(v){const d=v.d;
if(v.k==='s'){const pa=v.pa;en.push({x:pa.pts[0][0],y:pa.pts[0][1],t:0,hp:8,sm:1,ty:0,pa,dist:0,fm:v.fm,fa:v.fa,d,ba:1.5708,ph:v.at*3.7})}
else en.push({x:v.x*W,y:-24,t:0,hp:14,ty:1,yt:v.y*H,hold:v.hold*60,hf:0,st:0,fm:v.fm,off:v.off,d,ba:1.5708,ph:v.at*2.3})}
const ES2={};ES2.fire=new Image();ES2.fire.src=_A('assets/images/es2_fire.png');ES2.thunder=new Image();ES2.thunder.src=_A('assets/images/es2_thunder.png');ES2.earth=new Image();ES2.earth.src=_A('assets/images/es2_earth.png');ES2.water=new Image();ES2.water.src=_A('assets/images/es2_water.png');
const BG2=new Image();BG2.src=_A('assets/images/bg2.png');
const mir=L=>L.map(q=>[1-q[0],q[1]]);
const L_F=[[.164,-.08],[.17,.11],[.19,.18],[.26,.285],[.34,.366],[.46,.384],[.7,.4],[1.12,.45]];
const L_E=[[.778,-.08],[.787,.21],[.811,.307],[.811,.44],[.756,.563],[.62,.643],[.39,.667],[-.12,.67]];
const L_T=[[1.1,0],[.872,.069],[.731,.155],[.627,.224],[.522,.304],[.45,.384],[.25,.6],[-.12,.8]];
const L_W=[[-.06,.25],[.134,.401],[.274,.562],[.392,.677],[.457,.757],[.535,.854],[.627,.94],[.75,1.12]];
const L_A=[[.089,1.12],[.084,.506],[.14,.387],[.205,.312],[.279,.258],[.391,.228],[.54,.224],[.624,.242],[.726,.307],[.81,.484],[.821,.603],[.8,1.12]];
const PF=mkPath(L_F),PFm=mkPath(mir(L_F)),PE=mkPath(L_E),PEm=mkPath(mir(L_E)),PT=mkPath(L_T),PTm=mkPath(mir(L_T)),PW=mkPath(L_W),PWm=mkPath(mir(L_W)),PA=mkPath(L_A),PAm=mkPath(mir(L_A));
const VX=[.117,.475,.825].map(x=>mkPath([[x,-.08],[x,.3],[x,.7],[x,1.12]]));
const SC_S2=(()=>{const L=[],A=(at,ek,o)=>L.push(Object.assign({at,ek},o));
let gi=0;const g=(at,ek,pa,n,gap)=>{const rw=(ek==='fire'||ek==='earth')&&(gi++%2===0)?ROW3:ROW2,nn=rw===ROW3?Math.max(3,n-1):n;for(const dx of rw)for(let i=0;i<nn;i++)A(at+i*(gap||.7),ek,{pa:offP(pa,dx),sm:1})};
const vx=(at,n,gap)=>{for(let i=0;i<n;i++)VX.forEach((p,j)=>A(at+i*(gap||1.3)+j*.35,'water',{pa:p,sm:1}))};
const SA=[a=>g(a,'fire',PF,5,.8),a=>g(a,'earth',PEm,5,.8),a=>g(a,'thunder',PT,4,1),a=>g(a,'water',PW,5,.9),a=>vx(a,2,1.5),
a=>{g(a,'earth',PA,4,1);g(a+.5,'earth',PAm,4,1)},a=>g(a,'fire',PFm,5,.8),a=>g(a,'thunder',PTm,4,1),a=>{g(a,'earth',PE,4,.9);g(a+.4,'earth',PEm,4,.9)},
a=>g(a,'water',PWm,5,.9),a=>{g(a,'fire',PF,3,.9);g(a+.4,'fire',PFm,3,.9)},a=>vx(a,2,1.5),a=>{g(a,'thunder',PT,3,1);g(a+.5,'water',PW,4,.9)},
a=>g(a,'earth',PAm,5,1),a=>{g(a,'fire',PF,4,.8);g(a+.6,'earth',PE,4,.9)},a=>{g(a,'thunder',PTm,4,1);g(a+.5,'water',PWm,4,.9)}];
const SB=[a=>{g(a,'fire',PF,4,.8);g(a+.4,'fire',PFm,4,.8)},a=>vx(a,3,1.4),a=>{g(a,'earth',PE,4,.9);g(a+.5,'thunder',PTm,3,1)},a=>{g(a,'water',PW,5,.9);g(a+.4,'water',PWm,5,.9)},
a=>{g(a,'earth',PA,4,1);g(a+.5,'earth',PAm,4,1)},a=>{g(a,'thunder',PT,4,1);g(a+.4,'thunder',PTm,4,1)},a=>{g(a,'fire',PF,4,.8);g(a+.5,'earth',PE,4,.9);g(a+1,'water',PW,3,.9)},
a=>vx(a,3,1.4),a=>{g(a,'earth',PE,4,.9);g(a+.4,'earth',PEm,4,.9)},a=>{g(a,'fire',PFm,4,.8);g(a+.6,'thunder',PT,4,1)},a=>{g(a,'water',PWm,4,.9);g(a+.5,'earth',PA,4,1)}];
SA.forEach((f,i)=>f(2+i*3.3));SB.forEach((f,i)=>f(85+i*3));
return L.sort((x,y)=>x.at-y.at)})();
const S2_END=SC_S2[SC_S2.length-1].at+2;
function spawnS2(v){const k=v.ek,e={t:0,ek:k,d:1.3,ba:1.5708,ph:v.at*3.1,off:0,st:0,hf:0,ty:0};if(v.sm)e.sm=1;
if(v.pa)Object.assign(e,{pa:v.pa,dist:0,sp:.9,x:v.pa.pts[0][0],y:v.pa.pts[0][1],hp:k==='earth'?10:8});
else if(k==='water')Object.assign(e,{x:v.x*W,y:-24,hp:10});
else Object.assign(e,{x:v.x*W,y:-24,yt:v.y*H,hp:14,hold:v.hold*60});
en.push(e)}
function mkPuddle(x,y){const w=zn.filter(z=>z.k==='w');if(w.length>=14)zn.splice(zn.indexOf(w[0]),1);zn.push({k:'w',x,y,r:34,t:0,life:420})}

const AR_K=[[[-0.967,-0.286,-4.548,-1.031,-6.605,0.265,0.167,2.468,0.075,0.02,-0.065],[1.138,0.881,3.941,-1.128,6.808,0.929,0.896,2.954,-0.07,-0.082,0.056]],[[-0.956,-0.44,-4.929,-2.104,-7.022,-0.941,0.028,1.386,0.05,0.04,-0.049],[1.281,0.079,3.983,-3.249,7.687,-3.607,0.959,1.958,-0.014,-0.1,0.034]],[[-0.005,0.067,-2.177,-4.193,-4.436,-4.144,-0.459,-0.056,0.03,-0.021,-0.02],[0.756,-0.731,2.143,-4.806,3.579,-5.089,1.137,1.539,-0.09,-0.021,0.051]],[[-0.764,-0.449,-4.408,-1.859,-6.467,-0.893,0.107,2.244,0.096,0.011,-0.055],[0.979,0.976,4.1,-0.75,6.698,1.61,0.789,2.83,-0.073,-0.084,0.052]]];
const AR_SEQ=[2,1,0,3,0,1],AR_BE=[[-2.9,1.6,1.9,3.075],[-2.35,1.525,1.45,2.725],[-2.3,0.75,1.675,2.175],[-3.025,1.0,1.525,3.125]],AR_O=new Array(11).fill(0);
const AR_BODY=new Image();AR_BODY.src=_A('assets/images/archer_body.png');const AR_ARW=new Image();AR_ARW.src=_A('assets/images/archer_arrow.png');
const AR_RG=6,AR_CY=270,AR_LIFE=1100,AR_NOCK=60,AR_DRAW=70,AR_HOLD=160,AR_LOCK=190,AR_REL=205,AR_RECOV=24,AR_FLAP=.42;
let s3t=0,s3bn=0;
let s3ph=0,s3i=0,s3fl=[],s3buff=0,s3cap=0;
const S3_T1=80,S3_E1=100,S3_T2=150,S3_WARN=3;
function mkPx(a){return mkPath(a.filter((q,i)=>i%3===0||i===a.length-1).map(q=>[q[0]/W,q[1]/H]))}
const S3PR={"arch":[[43.4,484.7],[42.2,476.8],[40.9,468.9],[39.7,461.0],[38.4,453.1],[37.2,445.2],[35.9,437.3],[34.7,429.4],[32.4,421.7],[30.6,413.9],[30.1,405.8],[29.7,397.8],[29.7,389.7],[29.7,381.6],[29.7,373.5],[29.7,365.5],[29.7,357.4],[29.7,349.3],[30.1,341.3],[30.6,333.2],[31.8,325.3],[33.0,317.3],[33.6,309.3],[34.0,301.2],[34.4,293.2],[35.2,285.1],[35.2,277.1],[35.8,269.0],[36.7,261.0],[37.2,253.0],[38.9,245.1],[40.6,237.2],[42.4,229.4],[43.3,221.3],[43.9,213.3],[43.9,205.2],[43.9,197.2],[44.2,189.1],[45.3,181.1],[47.8,173.5],[51.4,166.3],[55.0,159.1],[58.7,151.9],[62.8,145.0],[66.6,137.9],[70.3,130.7],[75.2,124.3],[81.3,119.1],[87.6,114.0],[93.6,108.7],[99.9,103.6],[106.4,98.8],[113.0,94.3],[119.6,89.6],[126.6,85.5],[133.5,81.4],[140.3,77.0],[147.3,73.1],[154.9,70.4],[162.7,68.2],[170.6,66.7],[178.6,65.8],[186.7,65.6],[194.7,65.6],[202.8,65.6],[210.9,65.6],[218.9,66.0],[226.9,67.1],[234.6,69.5],[242.0,72.6],[249.4,75.9],[256.5,79.7],[263.6,83.5],[270.9,87.1],[278.1,90.7],[285.4,94.1],[292.7,97.5],[299.0,102.5],[303.7,108.9],[306.9,116.4],[309.9,123.9],[313.5,131.0],[317.0,138.3],[320.5,145.6],[323.8,152.9],[326.8,160.4],[329.7,168.0],[331.9,175.7],[334.0,183.5],[336.0,191.3],[337.8,199.2],[339.3,207.1],[340.8,215.0],[342.1,223.0],[343.1,231.0],[343.9,239.0],[344.3,247.0],[344.8,255.1],[345.2,263.1],[345.9,271.2],[347.2,279.1],[349.0,287.0],[350.6,294.9],[351.9,302.8],[352.8,310.8],[352.8,318.9],[352.8,327.0],[352.8,335.1],[352.8,343.1],[352.8,351.2],[352.8,359.3],[352.8,367.3],[352.8,375.4],[352.8,383.5],[352.8,391.6],[353.1,399.6],[353.9,407.6],[353.9,415.7],[353.9,423.8],[353.7,431.8],[353.9,439.8],[354.0,447.8],[354.2,455.8],[354.3,463.8],[354.5,471.8],[354.6,479.8],[354.8,487.8]],"wave":[[-36.2,182.5],[-30.2,177.3],[-24.1,172.1],[-18.0,166.8],[-12.0,161.6],[-5.9,156.4],[0.2,151.2],[5.8,145.4],[11.9,140.1],[18.1,134.9],[24.7,130.1],[31.2,125.2],[38.1,121.1],[45.3,117.2],[52.5,113.5],[59.8,110.0],[67.6,108.0],[75.6,106.5],[83.7,105.5],[91.8,105.2],[99.9,105.1],[108.0,105.6],[116.0,106.8],[123.9,108.4],[131.8,110.4],[139.4,113.1],[147.3,115.0],[155.1,117.1],[162.9,119.3],[170.6,121.8],[178.1,125.0],[185.6,128.1],[192.9,131.5],[200.0,135.4],[207.1,139.4],[214.3,143.2],[221.4,147.0],[228.4,151.2],[235.2,155.6],[242.0,160.0],[249.0,164.1],[256.0,168.1],[262.9,172.4],[270.1,176.1],[277.3,179.8],[284.8,182.9],[292.9,184.0],[301.0,184.0],[308.9,182.7],[316.1,178.9],[322.6,174.0],[329.0,169.0],[335.3,163.9],[341.4,158.6],[347.4,153.1],[353.4,147.7],[359.3,142.1],[364.9,136.3],[370.2,130.1],[374.7,123.4],[378.4,116.2],[382.6,109.3],[387.0,102.6],[391.4,95.9],[395.8,89.2],[400.2,82.5],[404.6,75.8],[409.0,69.1]],"w1":[[-40.3,150.5],[-33.6,146.3],[-26.8,142.0],[-20.0,137.7],[-13.3,133.4],[-6.5,129.2],[0.3,124.9],[6.9,120.3],[13.6,115.8],[20.3,111.2],[27.6,107.6],[34.6,103.6],[41.5,99.3],[48.7,95.7],[56.7,94.5],[64.9,94.5],[73.0,94.5],[81.1,94.9],[89.1,95.9],[96.8,98.5],[104.1,102.0],[111.4,105.4],[118.5,109.3],[125.5,113.4],[132.6,117.3],[139.8,121.0],[146.8,125.1],[153.7,129.4],[160.5,133.8],[167.6,137.7],[174.3,142.2],[180.7,147.3],[187.5,151.7],[194.4,155.8],[201.4,159.9],[208.5,163.9],[215.8,167.5],[223.2,170.8],[230.9,172.9],[239.0,173.4],[247.1,173.4],[255.2,173.4],[263.3,173.4],[271.4,172.9],[279.5,172.2],[287.6,171.3],[295.6,170.0],[303.0,166.9],[308.3,160.8],[313.1,154.3],[317.5,147.5],[322.3,140.9],[326.8,134.2],[331.0,127.3],[335.1,120.3],[339.1,113.2],[343.5,106.4],[348.1,99.7],[352.6,93.0],[357.3,86.4],[362.1,79.8],[367.3,73.6],[372.9,67.7],[378.7,62.0],[383.5,55.7],[388.8,49.7],[394.2,43.7],[399.5,37.7],[404.8,31.7],[410.1,25.7],[415.4,19.7]],"w2":[[408.0,142.0],[403.9,148.9],[399.8,155.8],[395.8,162.7],[391.7,169.6],[387.6,176.4],[383.5,183.3],[380.1,190.6],[375.9,197.4],[371.5,204.2],[367.2,211.0],[362.8,217.8],[358.4,224.6],[353.6,231.1],[348.2,237.1],[342.3,242.5],[336.0,247.5],[329.3,252.2],[322.4,256.3],[315.3,260.0],[307.8,263.0],[300.1,265.5],[292.4,267.8],[284.5,269.7],[276.6,270.8],[268.5,271.0],[260.4,271.0],[252.3,271.0],[244.3,270.3],[236.3,269.7],[228.3,268.7],[220.7,265.9],[213.4,262.4],[206.5,258.3],[200.1,253.3],[193.8,248.3],[187.7,243.0],[181.8,237.6],[175.8,232.1],[169.7,226.8],[163.2,222.0],[156.5,217.5],[149.5,213.6],[142.3,209.8],[135.1,206.3],[127.7,203.1],[120.1,200.4],[112.2,198.8],[104.2,198.6],[96.1,198.3],[88.0,198.3],[80.0,199.1],[72.1,200.7],[64.3,202.9],[56.8,205.6],[49.4,208.9],[42.1,212.3],[34.9,216.1],[27.7,219.7],[20.5,223.2],[13.4,227.2],[6.5,231.3],[0.2,236.2],[-6.7,240.3],[-13.6,244.4],[-20.5,248.5],[-27.3,252.6],[-34.2,256.7],[-41.1,260.8]],"u":[[59.0,-44.5],[58.1,-36.6],[57.2,-28.6],[56.3,-20.7],[55.4,-12.7],[54.5,-4.8],[53.6,3.2],[52.7,11.1],[51.8,19.1],[50.9,27.0],[50.0,35.0],[49.1,42.9],[48.2,50.9],[46.8,58.7],[46.0,66.7],[45.1,74.6],[44.7,82.6],[44.2,90.6],[43.8,98.6],[43.7,106.6],[43.7,114.6],[43.7,122.6],[43.7,130.6],[43.7,138.6],[43.7,146.6],[43.7,154.6],[43.7,162.6],[43.7,170.6],[43.7,178.6],[43.7,186.6],[44.1,194.6],[46.0,202.4],[48.6,209.9],[51.4,217.4],[54.4,224.8],[57.1,232.4],[60.2,239.7],[63.7,246.9],[67.0,254.2],[70.6,261.3],[73.5,268.7],[77.1,275.9],[80.0,283.3],[83.4,290.6],[86.7,297.9],[91.1,304.6],[95.6,311.2],[101.1,316.9],[106.4,322.9],[111.8,328.8],[117.4,334.5],[123.1,340.2],[129.1,345.5],[135.1,350.6],[142.1,354.6],[149.8,356.6],[157.7,357.7],[165.7,357.7],[173.7,357.7],[181.7,357.7],[189.7,357.7],[197.7,357.7],[205.7,357.2],[213.5,355.6],[221.3,353.9],[229.1,351.8],[236.8,349.7],[244.3,346.9],[251.8,344.2],[258.7,340.3],[264.9,335.3],[271.3,330.6],[277.2,325.2],[282.5,319.2],[287.4,312.9],[291.8,306.2],[296.6,299.8],[300.9,293.1],[304.4,285.9],[307.9,278.7],[311.2,271.4],[314.3,264.1],[316.6,256.4],[319.4,248.9],[321.3,241.2],[323.5,233.5],[325.9,225.9],[327.4,218.0],[329.2,210.2],[330.3,202.3],[331.8,194.5],[333.5,186.7],[335.0,178.8],[335.9,170.9],[336.4,162.9],[336.6,154.9],[336.6,146.9],[336.6,138.9],[336.6,130.9],[336.6,122.9],[336.6,114.9],[336.6,106.9],[336.6,98.9],[336.6,90.9],[336.6,82.9],[336.6,74.9],[336.6,66.9],[337.6,59.1],[337.9,51.1],[338.2,43.1],[338.4,35.1],[338.7,27.1],[339.0,19.1],[339.2,11.1],[339.5,3.1],[339.8,-4.9],[340.0,-12.9],[340.3,-20.9],[340.6,-28.9],[340.8,-36.9],[341.1,-44.9]],"d1":[[-22.6,90.7],[-16.9,96.3],[-11.2,101.9],[-5.5,107.5],[0.2,113.1],[5.9,118.7],[11.6,124.3],[15.9,128.5],[20.2,132.7],[24.6,136.9],[28.8,141.1],[33.0,145.5],[37.0,149.9],[41.0,154.4],[44.8,159.1],[48.4,163.9],[52.0,168.7],[55.5,173.6],[59.0,178.5],[62.5,183.4],[66.1,188.2],[69.8,192.9],[73.7,197.5],[78.2,201.5],[83.0,205.1],[87.9,208.5],[92.8,212.0]],"d2":[[397.8,106.8],[391.1,111.2],[384.4,115.6],[377.7,120.0],[371.1,124.4],[364.4,128.8],[357.7,133.2],[352.0,135.7],[347.1,139.4],[342.1,143.0],[337.2,146.7],[332.2,150.4],[327.3,154.2],[322.6,158.2],[318.2,162.4],[314.0,167.0],[309.8,171.5],[305.6,176.0],[301.4,180.6],[297.0,184.9],[292.5,189.1],[288.1,193.5]],"x1":[[99.9,-11.1],[99.3,-3.2],[98.8,4.8],[98.2,12.8],[97.6,20.8],[97.0,28.7],[96.5,36.7],[95.9,44.7],[95.3,52.7],[94.7,60.7],[94.2,68.6],[93.6,76.6],[93.0,84.6],[92.4,92.6],[91.9,100.6],[90.8,108.6],[90.7,116.7],[90.2,124.7],[89.5,132.8],[89.4,140.9],[89.4,149.0],[89.4,157.1],[89.5,165.2],[91.3,173.0],[95.3,180.0],[100.6,186.1],[106.8,191.4],[113.0,196.5],[119.6,201.2],[126.4,205.7],[132.8,210.6],[139.4,215.3],[146.5,219.1],[153.9,222.4],[161.1,226.0],[168.5,229.3],[176.2,232.0],[183.8,234.6],[191.5,237.2],[199.1,239.9],[206.8,242.5],[214.5,245.1],[222.0,248.0],[229.2,251.6],[236.3,255.5],[243.1,259.9],[249.8,264.4],[256.0,269.7],[261.7,275.4],[267.1,281.4],[272.9,287.1],[279.1,292.2],[284.7,298.1],[289.1,304.9],[291.8,312.5],[295.0,319.9],[298.8,327.1],[302.4,334.3],[304.8,342.0],[306.6,349.9],[308.7,357.7],[311.4,365.3],[313.5,373.2],[314.4,381.2],[314.7,389.3],[314.7,397.4],[314.7,405.5],[314.7,413.6],[315.3,421.6],[316.5,429.6],[318.0,437.6],[320.4,445.3],[323.0,452.9],[325.4,460.7],[327.4,468.5],[327.9,476.5],[323.5,483.0],[323.6,491.0],[323.7,499.0],[323.8,507.0],[323.9,515.0]],"x2":[[243.6,-35.6],[245.4,-27.8],[247.2,-20.0],[249.0,-12.2],[250.8,-4.4],[252.6,3.4],[254.3,11.2],[256.1,19.0],[257.9,26.8],[259.7,34.6],[261.5,42.4],[263.3,50.2],[265.1,58.0],[266.9,65.8],[268.6,73.6],[271.0,81.3],[272.8,89.1],[274.8,96.9],[275.8,104.9],[276.1,113.0],[276.6,121.0],[277.0,129.1],[277.2,137.1],[276.6,145.1],[273.8,152.6],[269.1,159.2],[264.0,165.5],[258.4,171.2],[252.9,177.1],[247.5,183.1],[242.2,189.2],[236.6,194.9],[230.8,200.5],[224.8,205.8],[219.2,211.6],[213.5,217.3],[207.2,222.4],[200.8,227.3],[194.4,232.1],[188.0,237.0],[181.5,241.9],[175.1,246.7],[168.5,251.3],[161.9,255.9],[155.5,260.8],[149.2,265.8],[143.0,271.0],[137.0,276.4],[131.7,282.4],[126.4,288.5],[121.2,294.7],[116.9,301.5],[112.4,308.1],[108.1,315.0],[104.0,321.9],[100.4,329.1],[97.4,336.6],[94.4,344.1],[92.1,351.8],[90.7,359.7],[89.4,367.7],[88.5,375.7],[88.0,383.7],[87.4,391.7],[86.8,399.8],[86.0,407.8],[84.6,415.7],[83.7,423.7],[82.3,431.6],[81.6,439.6],[81.6,447.7],[81.6,455.8],[81.6,463.8],[81.8,471.9],[81.8,479.9],[81.8,487.9],[81.9,495.9],[81.9,503.9]]};
const S3PS={"a2":[[127.0,131.2],[265.7,125.9],[76.0,191.7],[190.4,200.1],[309.1,201.1],[116.0,278.8],[255.0,274.8]],"w4":[[139.5,119.1],[199.8,118.9],[270.1,120.1]],"b8":[[74.7,73.7],[199.2,58.3],[319.3,60.3],[131.7,163.2],[263.3,172.6]],"a8":[[131.3,50.6],[255.7,50.8],[67.1,164.6],[200.1,164.8],[316.6,155.5]],"w8":[[58.6,258.1],[129.6,257.4],[263.9,260.3],[319.0,259.0]],"a9":[[181.6,135.5],[281.4,211.7],[90.4,239.8]],"w10":[[139.6,85.8],[263.4,83.4],[196.9,90.2],[160.9,171.6],[239.3,164.8]],"a10":[[102.4,166.1],[299.6,167.8],[193.1,238.3]]};
const S3P={};for(const k in S3PR)S3P[k]=mkPx(S3PR[k]);
const S3_GA=[{at:2,k:'b',p:'arch',n:8,gap:26,sp:1.15,f1:.5,dvE:4,dv:.72},{at:22,k:'a',pos:'a2',life:760},{at:44,k:'b',p:'wave',n:9,gap:24,sp:1.15,f1:.45,dvE:4,dv:.72},{at:62,k:'w',pos:'w4',life:800},{at:62.6,k:'a',p:'d1',n:1,gap:1,sp:1.2},{at:62.6,k:'a',p:'d2',n:1,gap:1,sp:1.2},{at:9,k:'w',p:'w1',n:4,gap:40,sp:1},{at:13,k:'b',p:'x1',n:5,gap:30,sp:1.15,f1:.4,dvE:3,dv:.65},{at:31,k:'b',p:'u',n:6,gap:28,sp:1.2,f1:.35,dvE:3,dv:.6},{at:34,k:'a',pos:'a8',life:700},{at:37,k:'w',pos:'w8',life:700},{at:52,k:'b',p:'x2',n:6,gap:28,sp:1.15,f1:.4,dvE:3,dv:.65},{at:54,k:'a',pos:'a9',life:700},{at:66,k:'w',p:'w2',n:4,gap:40,sp:1},{at:69,k:'b',p:'arch',n:5,gap:26,sp:1.15,f1:.5,dvE:4,dv:.72},{at:72,k:'a',pos:'a10',life:560}];
const S3_GB=[{at:102,k:'w',p:'w1',n:5,gap:44,sp:1},{at:102.4,k:'w',p:'w2',n:5,gap:44,sp:1},{at:113,k:'b',pos:'b8'},{at:113.4,k:'a',pos:'a8',life:700},{at:113.8,k:'w',pos:'w8',life:700},{at:125,k:'b',p:'x1',n:6,gap:30,sp:1.15,f1:.35,dvE:3,dv:.6},{at:125.5,k:'b',p:'x2',n:6,gap:30,sp:1.15,f1:.35,dvE:3,dv:.6},{at:126,k:'a',pos:'a9',life:700},{at:137,k:'b',p:'u',n:7,gap:28,sp:1.2,f1:.3,dvE:3,dv:.6},{at:137.5,k:'w',pos:'w10',life:560},{at:138,k:'a',pos:'a10',life:560},{at:107,k:'b',p:'arch',n:6,gap:26,sp:1.15,f1:.5,dvE:3,dv:.7},{at:119,k:'a',pos:'a2',life:700},{at:120,k:'w',pos:'w4',life:700},{at:131,k:'w',p:'w1',n:5,gap:40,sp:1},{at:131.5,k:'w',p:'w2',n:5,gap:40,sp:1},{at:142,k:'b',p:'wave',n:7,gap:24,sp:1.15,f1:.4,dvE:3,dv:.65},{at:143,k:'a',pos:'a10',life:520}];
let s3ri=0;function buildQ(G){const q=[];for(const g of G){if(g.p){const pa0=S3P[g.p],bm=g.k==='b',rws=bm?(s3ri++%2?ROW2:ROW3):[0],nn=bm&&rws.length===3?Math.max(3,g.n-2):g.n;rws.forEach((dx,ri)=>{const pa=offP(pa0,dx);for(let i=0;i<nn;i++)q.push({at:g.at+i*g.gap/60,k:g.k,pa,sp:g.sp,f1:g.f1?g.f1+ri*.07:g.f1,pel:ri?5:9,dv:(ri===0&&g.dvE&&i%g.dvE===g.dvE-1)?g.dv:0,x:pa.pts[0][0],y:pa.pts[0][1]})})}else S3PS[g.pos].forEach((p,i)=>q.push({at:g.at+i*.25,k:g.k,x:p[0],y:p[1],life:g.life}))}return q.sort((a,b)=>a.at-b.at)}
function s3Hard(G,m){m=m||1.35;return G.map(g=>g.p?Object.assign({},g,{n:Math.ceil(g.n*m),gap:Math.max(14,Math.round(g.gap*.82)),sp:+(g.sp*1.1).toFixed(3),dvE:g.dvE?Math.max(2,g.dvE-1):g.dvE}):g)}
const S3_XA=[{at:5,k:'w',p:'w2',n:5,gap:36,sp:1.05},{at:17,k:'b',p:'wave',n:7,gap:22,sp:1.2,f1:.4,dvE:3,dv:.65},{at:26,k:'b',p:'arch',n:7,gap:22,sp:1.2,f1:.45,dvE:3,dv:.7},{at:28,k:'w',pos:'w10',life:600},{at:40,k:'b',pos:'b8'},{at:41,k:'a',pos:'a10',life:600},{at:48,k:'b',p:'u',n:7,gap:22,sp:1.25,f1:.35,dvE:3,dv:.6},{at:58,k:'a',pos:'a2',life:560},{at:59,k:'b',p:'x1',n:7,gap:22,sp:1.2,f1:.35,dvE:3,dv:.6},{at:74,k:'b',p:'x2',n:4,gap:22,sp:1.2,f1:.35,dvE:2,dv:.6}];
const S3_XB=[{at:110,k:'a',pos:'a9',life:600},{at:115,k:'b',p:'wave',n:6,gap:22,sp:1.2,f1:.35,dvE:3,dv:.6},{at:123,k:'w',pos:'w10',life:560},{at:134,k:'b',pos:'b8'},{at:134.5,k:'a',pos:'a8',life:560},{at:139,k:'b',p:'x2',n:6,gap:22,sp:1.25,f1:.3,dvE:3,dv:.6}];
function s3Even(G,t0,t1){const gs=G.slice().sort((a,b)=>a.at-b.at),cl=[];
for(const g of gs){const c=cl[cl.length-1];if(c&&g.at-c.last<=1){c.g.push(g);c.last=g.at}else cl.push({g:[g],last:g.at})}
for(const c of cl){c.a0=c.g[0].at;let w=0;c.dur=0;for(const g of c.g){const n=g.p?g.n:S3PS[g.pos].length;w+=g.p?n:n*1.6;c.dur=Math.max(c.dur,g.at-c.a0+(g.p?n*g.gap/60:n*.25))}c.slot=Math.max(c.dur+1,w*.42)}
const last=cl[cl.length-1],S=cl.reduce((a,c)=>a+c.slot,0)-last.slot,k=Math.max(.5,(t1-t0-last.dur)/Math.max(1,S));let t=t0;
return cl.flatMap(c=>{const f=Math.min(1.7,Math.max(1,c.slot*k*.9/c.dur));
const o=c.g.map(g=>Object.assign({},g,{at:+(t+(g.at-c.a0)*f).toFixed(3)},g.p?{gap:g.gap*f}:{}));t+=c.slot*k;return o})}
const S3_A=buildQ(s3Even(s3Hard(S3_GA).concat(S3_XA),2,75.5)),S3_B=buildQ(s3Even(s3Hard(S3_GB,1).concat(S3_XB),102,145.5));
function s3spawn(v){const ph=v.at*1.7;
if(v.k==='b'){if(v.pa)spawnBomber(v.x,v.y,ph,{st:4,pa:v.pa,dist:0,psp:v.sp,f1:v.f1,dv:v.dv,hp:20,pel:v.pel||9,sm:1});else spawnBomber(v.x,v.y,ph,{hp:20,pel:9,sm:1})}
else if(v.k==='w'){if(v.pa)spawnWitch(v.x,v.y,ph,{st:4,pa:v.pa,dist:0,psp:v.sp,nf:2,x:v.x,y:v.y,hp:32});else spawnWitch(v.x,v.y,ph,{home:1,hx:v.x,hy:v.y,life:v.life||720,hp:32,nf:3,wg:130})}
else{if(v.pa)spawnArcher(v.x,v.y,ph,{st:5,pa:v.pa,dist:0,psp:v.sp,life:900,x:v.x,y:v.y,hp:26});else spawnArcher(v.x,v.y,ph,{home:1,hx:v.x,hy:v.y,life:v.life||760,hp:26})}}
const arCR=(a,b,c,d,t)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
function arWing(s,u){u=((u%6)+6)%6;const i=Math.floor(u),t=u-i,a=AR_K[AR_SEQ[(i+5)%6]][s],b=AR_K[AR_SEQ[i]][s],c=AR_K[AR_SEQ[(i+1)%6]][s],d=AR_K[AR_SEQ[(i+2)%6]][s];for(let j=0;j<11;j++)AR_O[j]=arCR(a[j],b[j],c[j],d[j],t)}
function spawnArcher(x,yt,ph,o){const e={t:0,ek:'archer',hp:18,x,y:-46,yt,ph,st:0,fu:Math.random()*6,cyc:0,pull:0,ka:1,aim:1.5708,fl:0,d:1.3,n:0,b1:0,b2:0,bwt:0,bob:0,wp:{k:'cyc',u:0},rel:0,cc:0,tx:x,ty:yt};en.push(e);if(o)Object.assign(e,o);return e}
const BG3F=new Image(),BG3G=new Image(),BG3H=new Image();BG3F.src=_A('assets/images/bg3_forest.png');BG3G.src=_A('assets/images/bg3_gate.png');BG3H.src=_A('assets/images/bg3_hall.png');
const BG3_GH=896;
let s3scf=0,s3g0=-1,s3arm=0;
const _pcm=new Map();function pc(im,w,h){let c=_pcm.get(im);if(!c||c.width!==w||c.height!==h){c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);_pcm.set(im,c)}return c}
function drawBG3(){const sc=Math.floor(s3scf),o=sc%H,gt0=s3g0>=0?sc-s3g0:-1,yt=gt0-BG3_GH;
if(!(s3g0>=0&&yt>=H)){{const q=pc(BG3F,W,H);ctx.drawImage(q,0,o-H);ctx.drawImage(q,0,o)}}
if(s3g0>=0&&gt0>0&&yt<H&&BG3G.complete&&BG3G.naturalWidth)ctx.drawImage(pc(BG3G,W,BG3_GH),0,yt);
if(s3g0>=0&&yt>0&&BG3H.complete&&BG3H.naturalWidth){const oh=((yt%H)+H)%H;ctx.save();ctx.beginPath();ctx.rect(0,0,W,Math.min(H,yt));ctx.clip();{const q=pc(BG3H,W,H);ctx.drawImage(q,0,oh-H);ctx.drawImage(q,0,oh)};ctx.restore()}}
function s3reset(){s3buff=0;s3cap=0;s3scf=0;s3g0=-1;s3arm=0;s3t=0;s3ph=0;s3i=0;s3fl=[];s3fx=[]}
function mkB3(ph){return{x:W/2,y:-70,t:0,hp:ph===1?S3_P1HP:PH_HP3[0],max:ph===1?S3_P1HP:PH_HP3[0],on:0,sp:0,ph,bar:0,bars:ph===1?1:6,inv:0,lv:0,pt:0,clean:1,txt:0,mph:0,amp:100,my:0,tx:W/2,lim:ph===1?1800:PH_T3[0],sd:0,rs:12345,ci:0}}
function s3boss(ph){for(const e of en)for(let i=0;i<6;i++)fx.push({x:e.x,y:e.y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,l:25,c:'#ffa040'});en=[];eb=[];lz=[];s3fl=[];s3buff=0;s3cap=0;bs=mkB3(ph);s3ph=ph===1?1:3;if(ph===2){try{aud3.currentTime=0}catch(e){}sg3=0}}
function s3warn(){return !bs&&!clr&&((s3ph===0&&gt>=S3_T1-S3_WARN)||(s3ph===2&&gt>=S3_T2-S3_WARN))}
function s3upd(){s3t++;{const pf=Math.floor(s3scf/H);s3scf+=BG_SPEED;if(s3arm&&s3g0<0&&Math.floor(s3scf/H)>pf){s3g0=Math.floor(s3scf/H)*H;s3arm=0}}if(s3bn>0)s3bn--;for(const f of s3fx)f.t++;s3fx=s3fx.filter(f=>f.t<22);
if(!bs&&s3ph!==3){if(s3ph===1){s3ph=2;s3i=0;s3arm=1}
if(s3ph===0||s3ph===2){const L=s3ph===0?S3_A:S3_B;
while(s3i<L.length&&L[s3i].at<=gt&&gt<(s3ph===0?S3_T1:S3_T2)-S3_WARN)s3spawn(L[s3i++]);
if(s3ph===0&&gt>=S3_T1)s3boss(1);else if(s3ph===2&&gt>=S3_T2)s3boss(2)}}
flameUpd()}
const arEase=x=>x<=0?0:x>=1?1:x*x*(3-2*x),arLerp=(a,b,t)=>a+(b-a)*t;
function arWingSeq(s,q){q=Math.max(0,Math.min(3,q));const i=Math.min(2,Math.floor(q)),t=q-i,a=AR_K[Math.max(0,i-1)][s],b=AR_K[i][s],c=AR_K[i+1][s],d=AR_K[Math.min(3,i+2)][s];for(let j=0;j<11;j++)AR_O[j]=arCR(a[j],b[j],c[j],d[j],t)}
function arWingLin(s,a,b,w){const A=AR_K[a][s],B=AR_K[b][s];for(let j=0;j<11;j++)AR_O[j]=A[j]+(B[j]-A[j])*w}
function arPull(e){if(e.rel>0){const t=18-e.rel;return t<3?1-t/3*1.35:-.35*Math.cos((t-3)*.8)*(e.rel/15)}return e.pull}
function arGeo(e){const G=AR_RG,b1=AR_BE[e.b1],b2=AR_BE[e.b2],w=e.bwt||0,sg=e.fl?-1:1,ax=arLerp(b1[0],b2[0],w)*G,ay=arLerp(b1[1],b2[1],w)*G,bx=arLerp(b1[2],b2[2],w)*G,by=arLerp(b1[3],b2[3],w)*G,mx=(ax+bx)/2,my=(ay+by)/2,dx=sg*Math.cos(e.aim),dy=Math.sin(e.aim),pl=arPull(e)*1.15*G,nx=mx-dx*pl,ny=my-dy*pl,L=3.9*G;
return{G,sg,ax,ay,bx,by,nx,ny,dx,dy,L,hx:e.x,hy:e.y-1.7*G+e.bob*G}}
const AR_SPD=7.6,AR_SHOW=26,AR_MIN=84,AR_REDRAW=26,AR_MOVE=.11,AR_RUN=6;
function arDrawn(e){e.b1=e.b2=2;e.bwt=0;e.pull=1+.02*Math.sin(e.t*.9);e.ka=1;e.wp={k:'seq',q:2+.02*Math.sin(e.t*.7)}}
function arAim(e){e.aim=Math.atan2(P.y-(e.y+22),P.x-e.x);if(Math.abs(P.x-e.x)>12)e.fl=P.x>e.x?1:0}
function arPick(e){if(e.home){e.tx=Math.max(34,Math.min(W-34,e.hx+(Math.random()-.5)*90));e.ty=Math.max(40,e.hy+(Math.random()-.5)*50);return}let tx=e.x,ty=e.y;for(let i=0;i<8;i++){tx=40+Math.random()*(W-80);ty=56+Math.random()*80;if(Math.abs(tx-e.x)>=100)break}e.tx=tx;e.ty=ty}
function arShoot(e){e.pull=1;e.b1=e.b2=2;e.bwt=0;e.rel=0;
const g=arGeo(e),hx=g.hx+g.sg*(g.nx+g.dx*g.L),hy=g.hy+g.ny+g.dy*g.L,vol=(s3buff||++e.n%3===0)?[-.2,0,.2]:[0];
for(const o of vol){const a=e.aim+o;eb.push({x:hx,y:hy,vx:Math.cos(a)*AR_SPD,vy:Math.sin(a)*AR_SPD,c:-1,w:0,ar:1,k:1})}
for(let q=0;q<7;q++)fx.push({x:hx,y:hy,vx:Math.cos(e.aim)*(1+Math.random()*2)+(Math.random()-.5)*2,vy:Math.sin(e.aim)*(1+Math.random()*2)+(Math.random()-.5)*2,l:11,c:'#fff'});
e.rel=18;e.cyc=-1;e.st=1;arPick(e)}
function mvArcher(e){
if(e.rel>0)e.rel--;
e.fu=(e.fu+(e.st===1?AR_FLAP:AR_FLAP*1.3))%6;e.wp={k:'cyc',u:e.fu};
if(e.st===0){
e.y+=(e.yt-e.y)*.05+.7;e.bob=.07*Math.cos(e.fu/6*6.2832);arAim(e);arDrawn(e);
if(e.y>=(e.home?e.yt-6:AR_SHOW))arShoot(e)}
else if(e.st===5){e.fu=(e.fu+AR_FLAP*1.3)%6;e.bob=.07*Math.cos(e.fu/6*6.2832);arAim(e);arDrawn(e);e.dist+=SPD*e.psp;const q=pathAt(e.pa,e.dist);if(q){e.x=q[0];e.y=q[1]}else{e.st=1;e.cyc=AR_MIN-34;e.home=1;e.hx=e.x;e.hy=e.y;e.tx=e.x;e.ty=e.y}}
else if(e.st===1){
e.x+=Math.max(-AR_RUN,Math.min(AR_RUN,(e.tx-e.x)*AR_MOVE));e.y+=Math.max(-AR_RUN,Math.min(AR_RUN,(e.ty-e.y)*AR_MOVE));e.x=Math.max(30,Math.min(W-30,e.x));
const tr=++e.cyc,dist=Math.hypot(e.tx-e.x,e.ty-e.y);e.cc=tr;
let b1=0,b2=0,bw=0,pull=0,bob=.07*Math.cos(e.fu/6*6.2832),wp;
const ka=tr<22?0:tr<34?arEase((tr-22)/12):1;
if(tr<3){wp={k:'lin',a:2,b:3,w:arEase(tr/3)};b1=b2=tr<1?2:3}
else if(tr<10){wp={k:'lin',a:3,b:3,w:0};b1=b2=3}
else if(tr<10+AR_RECOV){const w=arEase((tr-10)/AR_RECOV);wp={k:'lin',a:3,b:0,w};b1=3;b2=0;bw=w;bob=-.08*(1-w)}
else if(tr<10+AR_RECOV+AR_REDRAW){arAim(e);const p=arEase((tr-10-AR_RECOV)/AR_REDRAW),q=2*p;pull=p;wp={k:'seq',q};
if(q<1){b1=0;b2=1;bw=arEase((q-.35)/.3)}else{b1=1;b2=2;bw=arEase((q-1.35)/.3)}}
else{arAim(e);pull=1+.02*Math.sin(tr*.9);wp={k:'seq',q:2+.02*Math.sin(tr*.7)};b1=b2=2;
if(tr>=AR_MIN&&(dist<10||tr>=AR_MIN+45)){e.wp=wp;arShoot(e);return}}
e.wp=wp;e.b1=b1;e.b2=b2;e.bwt=bw;e.pull=pull;e.ka=ka;e.bob=bob;
if(!e.keep&&e.t>(e.life||AR_LIFE))e.st=2}
else{e.b1=e.b2=0;e.bwt=0;e.pull=0;e.ka=1;e.bob=.07*Math.cos(e.fu/6*6.2832);e.y-=3.2;e.rel=0;if(e.y<-70)e.gone=1}}
function drawArcher(e){
const g=arGeo(e),G=g.G,S=G/40,sg=g.sg,c=e.cc||0,wp=e.wp;
ctx.save();ctx.translate(g.hx,g.hy);if(e.fl)ctx.scale(-1,1);
ctx.lineJoin='round';ctx.lineWidth=Math.max(1,.1*G);ctx.strokeStyle='#111';ctx.fillStyle='rgba(255,255,255,.88)';
for(let s=0;s<2;s++){if(wp.k==='cyc')arWing(s,wp.u);else if(wp.k==='seq')arWingSeq(s,wp.q);else arWingLin(s,wp.a,wp.b,wp.w);
const p=AR_O;let ax=p[0]*G,ay=p[1]*G;ctx.beginPath();ctx.moveTo(ax,ay);
for(let q=0;q<3;q++){const bx=p[2*q+2]*G,by=p[2*q+3]*G,tx=bx-ax,ty=by-ay,L=Math.hypot(tx,ty)||1,bb=p[8+q]*L*2;ctx.quadraticCurveTo((ax+bx)/2-ty/L*bb,(ay+by)/2+tx/L*bb,bx,by);ax=bx;ay=by}
ctx.closePath();ctx.fill();ctx.stroke()}
if(AR_BODY.complete&&AR_BODY.naturalWidth){const dw=(i,al)=>{ctx.globalAlpha=al;ctx.drawImage(AR_BODY,i*260,0,260,360,-130*S,-90*S,260*S,360*S)};
if(e.b1===e.b2||!e.bwt)dw(e.b1,1);else{dw(e.b1,1-e.bwt);dw(e.b2,e.bwt)}ctx.globalAlpha=1}
ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(g.ax,g.ay);ctx.lineTo(g.nx,g.ny);ctx.lineTo(g.bx,g.by);ctx.stroke();
if(e.ka>0&&AR_ARW.complete&&AR_ARW.naturalWidth){const L=g.L,h=L*AR_ARW.naturalHeight/AR_ARW.naturalWidth;ctx.save();ctx.globalAlpha=e.ka;ctx.translate(g.nx,g.ny);ctx.rotate(Math.atan2(g.dy,g.dx));ctx.strokeStyle='#fff';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L,0);ctx.stroke();ctx.drawImage(AR_ARW,0,-h/2,L,h);ctx.restore()}
ctx.restore()}
function drawArrowB(b){const L=24,h=L*AR_ARW.naturalHeight/AR_ARW.naturalWidth||2;ctx.save();if(b.ill)ctx.globalAlpha=(b.y<60?1:Math.max(.05,1-(b.y-60)/300))*(Math.sin(t*.18+b.ph)>-.2?1:.12);ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(0,0);ctx.stroke();if(AR_ARW.complete&&AR_ARW.naturalWidth)ctx.drawImage(AR_ARW,-L,-h/2,L,h);ctx.restore()}

const BM_IMG=new Image();BM_IMG.src=_A('assets/images/bomber.png');
const BM_SHOT=120,BM_N=3,BM_FIRST=70,BM_WAIT=45,BM_CHARGE=40,BM_HP=14,BM_FRAG=7;
let s3fx=[];
function spawnBomber(x,yt,ph,o){const e={t:0,ek:'bomber',hp:BM_HP,x,y:-40,yt,ph,st:0,sh:0,hc:0,d:1.3,ang:0,sp:0,ft:0,pop:0};en.push(e);if(o)Object.assign(e,o);return e}
function boomB(e){const a0=Math.random()*6.2832;
for(let i=0;i<BM_FRAG;i++)ebul(e.x,e.y,a0+i*6.2832/BM_FRAG+(Math.random()-.5)*.35,2.1+Math.random()*1,0);
s3fx.push({x:e.x,y:e.y,t:0});
for(let i=0;i<18;i++){const a=Math.random()*6.2832,v=1+Math.random()*3.5;fx.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:22,c:i%2?'#ffb020':'#ff5a30'})}
if(P.inv<=0&&bombT<=0&&dying<=0&&Math.hypot(P.x-e.x,P.y-e.y)<30)hit()}
const BM_PEL=7,BM_SPREAD=.8;
function bmShotgun(e){const a0=Math.atan2(P.y-e.y,P.x-e.x);const pn=e.pel||BM_PEL;for(let i=0;i<pn;i++){const o=(i/(pn-1)-.5)*BM_SPREAD+(Math.random()-.5)*.1;ebul(e.x,e.y+6,a0+o,2.3+Math.random()*1.1,1)}
for(let q=0;q<6;q++){const a=a0+(Math.random()-.5)*.9,v=1+Math.random()*2;fx.push({x:e.x,y:e.y+6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:10,c:'#ffd27a'})}}
function mvBomber(e){
if(e.pop>0)e.pop--;
if(e.st===4){e.dist+=SPD*e.psp;const q=pathAt(e.pa,e.dist);if(!q){e.gone=1;return}e.x=q[0];e.y=q[1];const f=e.dist/e.pa.len;if(e.f1&&!e.fd&&f>=e.f1){e.fd=1;bmShotgun(e);e.pop=10}if(e.dv&&f>=e.dv){e.st=2;e.ft=BM_CHARGE-22}return}
if(e.st===0){e.y+=(e.yt-e.y)*.06+.6;if(e.yt-e.y<2){e.y=e.yt;e.st=1;e.hc=0}}
else if(e.st===1){e.x+=Math.sin(e.t*.03+e.ph)*.7;e.x=Math.max(26,Math.min(W-26,e.x));e.y+=Math.sin(e.t*.06+e.ph)*.2;e.hc++;
if(e.sh<BM_N&&e.hc===BM_FIRST+e.sh*BM_SHOT){bmShotgun(e);e.sh++;e.pop=10}
if(e.sh>=BM_N&&e.hc>BM_FIRST+(BM_N-1)*BM_SHOT+BM_WAIT){e.st=2;e.ft=0}}
else if(e.st===2){e.ft++;e.x+=(Math.random()-.5)*1.6;e.y+=(Math.random()-.5)*1.2;
if(e.ft>=BM_CHARGE){e.ang=Math.atan2(P.y-e.y,P.x-e.x);e.sp=1.2;e.st=3;e.ft=0}}
else{e.ft++;e.sp=Math.min(6.2,e.sp+.16);const ta=Math.atan2(P.y-e.y,P.x-e.x);let d=ta-e.ang;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;e.ang+=Math.max(-.035,Math.min(.035,d));
e.x+=Math.cos(e.ang)*e.sp;e.y+=Math.sin(e.ang)*e.sp;
if(Math.hypot(P.x-e.x,P.y-e.y)<17||e.y>H-8||e.ft>170||e.x<-8||e.x>W+8){e.sd=1;e.hp=0}}}
function drawBomber(e){
if(!BM_IMG.complete||!BM_IMG.naturalWidth)return;
const Wd=44*(1+(e.pop>0?e.pop*.012:0)),Hd=Wd*BM_IMG.naturalHeight/BM_IMG.naturalWidth,cx=.4616*Wd,cy=.614*Hd,ch=e.st===2,dv=e.st===3;
if(dv){for(let i=3;i>=1;i--){ctx.save();ctx.globalAlpha=.12*(4-i);ctx.translate(e.x-Math.cos(e.ang)*e.sp*i*2.2,e.y-Math.sin(e.ang)*e.sp*i*2.2);ctx.drawImage(BM_IMG,-cx,-cy,Wd,Hd);ctx.restore()}}
if(ch||dv){ctx.save();ctx.globalAlpha=(.18+.17*Math.sin(e.t*(ch?.9:.6)))*(ch?1:.8);ctx.fillStyle='#ff6a3a';ctx.beginPath();ctx.arc(e.x,e.y,Wd*(ch?.62+e.ft/BM_CHARGE*.15:.6),0,6.2832);ctx.fill();ctx.restore()}
ctx.save();ctx.translate(e.x,e.y);ctx.rotate(dv?Math.cos(e.ang)*.18:Math.sin(e.t*.07+e.ph)*.07);ctx.drawImage(BM_IMG,-cx,-cy,Wd,Hd);
for(let i=0;i<2;i++){const px=(i?302:33)/320*Wd-cx,py=(i?18:27.5)/320*Wd-cy,f=.5+.5*Math.sin(e.t*(ch?1.3:.5)+i*2);ctx.fillStyle='rgba(255,235,130,'+(.35+.65*f)+')';ctx.beginPath();ctx.arc(px,py,(ch?2.8:1.8)*(.7+f*.6),0,6.2832);ctx.fill()}
ctx.restore()}
function drawS3hud(){drawFlames();for(const f of s3fx){const k=f.t/22;ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.arc(f.x,f.y,6+f.t*1.6,0,6.2832);ctx.fill();ctx.globalAlpha=(1-k)*.9;ctx.strokeStyle='#ff6a30';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,10+f.t*2.6,0,6.2832);ctx.stroke();ctx.restore()}
if(s3bn>0){ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,s3bn/30,(200-s3bn)/20));ctx.textAlign='center';ctx.font='bold 30px sans-serif';ctx.lineWidth=4;ctx.strokeStyle='#000b';ctx.fillStyle='#fff';ctx.strokeText('STAGE 3',W/2,H/2-60);ctx.fillText('STAGE 3',W/2,H/2-60);ctx.restore()}}
const WT_IMG=new Image();WT_IMG.src=_A('assets/images/witch.png');
const WT_HP=24,WT_FIRST=45,WT_GAP=170,WT_N=2,WT_STAY=840,WT_CAST=34;
const FL_LIFE=480,FL_IGN=26,FL_SPD=1.35,FL_MAX=12,FL_R=6;
const FL_SPR=(()=>{const c=document.createElement('canvas');c.width=40;c.height=56;const x=c.getContext('2d');
const tear=()=>{x.beginPath();x.moveTo(20,2);x.bezierCurveTo(24,15,36,26,36,39);x.bezierCurveTo(36,50,29,55,20,55);x.bezierCurveTo(11,55,4,50,4,39);x.bezierCurveTo(4,26,16,15,20,2);x.closePath()};
tear();const g=x.createRadialGradient(20,42,2,20,40,20);g.addColorStop(0,'#ffe9a0');g.addColorStop(.45,'#ff8a1f');g.addColorStop(1,'#e0261a');x.fillStyle=g;x.fill();x.lineWidth=2;x.strokeStyle='#4a0a14';x.stroke();
x.save();x.translate(20,43);x.scale(.5,.5);x.translate(-20,-43);tear();x.fillStyle='#fff2b8';x.fill();x.restore();return c})();
function spawnWitch(x,yt,ph,o){const e={t:0,ek:'witch',hp:WT_HP,x,y:-40,yt,ty:yt,tx:x,ph,st:0,hc:0,cast:0,d:1.3};en.push(e);if(o)Object.assign(e,o);return e}
function flPick(f){f.tx=rf(18,W-18);f.ty=rf(30,H-30);f.wt=70+Math.random()*70|0}
function spawnFlame(e,ox){if(s3fl.length>=(s3cap||FL_MAX))s3fl.shift();const f={x:e.x+ox,y:e.y+10,vx:ox*.03,vy:.5,t:0,life:FL_LIFE+(Math.random()*80|0),sd:Math.random()*6.2832,o:e};flPick(f);s3fl.push(f)}
function witchCast(e){{const n=e.nf||(s3buff?5:WT_N);for(let i=0;i<n;i++)spawnFlame(e,(i-(n-1)/2)*26)}for(let q=0;q<10;q++){const a=Math.random()*6.2832,v=.8+Math.random()*2;fx.push({x:e.x,y:e.y+8,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:16,c:q&1?'#ff8a2a':'#ffd27a'})}}
function witchDie(e){for(const f of s3fl)if(f.o===e)f.life=Math.min(f.life,f.t+150);for(let i=0;i<14;i++){const a=Math.random()*6.2832,v=1+Math.random()*3;fx.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:24,c:i%2?'#ff3b1f':'#ff9a2a'})}}
function mvWitch(e){if(e.cast>0){e.cast--;if(e.cast===WT_CAST-16)witchCast(e)}
if(e.t%9===0)fx.push({x:e.x+(Math.random()-.5)*14,y:e.y+10,vx:(Math.random()-.5)*.6,vy:-.8,l:18,c:'#ff8a2a'});
if(e.st===4){e.dist+=SPD*e.psp;const q=pathAt(e.pa,e.dist);if(!q){e.gone=1;return}e.x=q[0];e.y=q[1];e.hc++;if(e.hc%80===40&&e.y>10&&e.y<H-60)e.cast=WT_CAST;return}
const WL=e.keep?1e9:(e.life||WT_STAY);
if(e.st===0){e.y+=(e.yt-e.y)*.06+.6;if(e.yt-e.y<2){e.y=e.yt;e.st=1;e.hc=0}}
else if(e.st===1){e.hc++;if(e.hc%160===1){if(e.home){e.tx=Math.max(34,Math.min(W-34,e.hx+(Math.random()-.5)*60));e.ty=e.hy+(Math.random()-.5)*36}else{e.tx=40+Math.random()*(W-80);e.ty=58+Math.random()*64}}
e.x+=Math.max(-1.1,Math.min(1.1,(e.tx-e.x)*.02));e.y+=Math.max(-.8,Math.min(.8,(e.ty-e.y)*.02));e.x=Math.max(26,Math.min(W-26,e.x));
if(e.hc>=WT_FIRST&&(e.hc-WT_FIRST)%(e.wg||(s3buff?130:WT_GAP))===0&&e.hc<WL-30)e.cast=WT_CAST;
if(e.hc>=WL)e.st=2}
else{e.y-=2.4;if(e.y<-60)e.gone=1}}
function drawWitch(e){if(!WT_IMG.complete||!WT_IMG.naturalWidth)return;
const hh=46,ww=hh*WT_IMG.naturalWidth/WT_IMG.naturalHeight,c=e.cast>0?Math.sin(Math.PI*(1-e.cast/WT_CAST)):0,bob=Math.sin(e.t*.06+e.ph)*2.2;
if(c>0){ctx.save();ctx.globalCompositeOperation=ST.low?'source-over':'lighter';ctx.globalAlpha=.4*c;ctx.fillStyle='#ff4a1a';ctx.beginPath();ctx.arc(e.x,e.y+bob,hh*(.5+.25*c),0,6.2832);ctx.fill();ctx.restore()}
ctx.save();ctx.translate(e.x,e.y+bob);ctx.rotate(Math.sin(e.t*.04+e.ph)*.06);const s=1+.1*c;ctx.scale(s,s);ctx.drawImage(WT_IMG,-ww/2,-hh/2-3*c,ww,hh);ctx.restore()}
function flameUpd(){for(const f of s3fl){f.t++;
if(f.t>FL_IGN){if(--f.wt<=0||Math.hypot(f.tx-f.x,f.ty-f.y)<14)flPick(f);const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy)||1,sp=FL_SPD*(.75+.25*Math.sin(f.t*.05+f.sd));f.vx+=(dx/d*sp-f.vx)*.035;f.vy+=(dy/d*sp-f.vy)*.035}
else{f.vx*=.92;f.vy*=.92}
f.x=Math.max(8,Math.min(W-8,f.x+f.vx));f.y=Math.max(8,Math.min(H-8,f.y+f.vy));
if(f.t>FL_IGN&&f.t<f.life-14&&Math.hypot(P.x-f.x,P.y-f.y)<FL_R*hbS+2)hit();
if(f.t%7===0)fx.push({x:f.x+(Math.random()-.5)*8,y:f.y-4,vx:(Math.random()-.5)*.5,vy:-.9,l:14,c:'#ff9a2a'})}
s3fl=s3fl.filter(f=>f.t<f.life)}
function drawFlames(){for(const f of s3fl){const k=f.t<FL_IGN?f.t/FL_IGN:1,fd=Math.max(0,Math.min(1,(f.life-f.t)/40))*(f.t<FL_IGN?.55:1),fl=1+.08*Math.sin(f.t*.45+f.sd),s=.62*k*fl;
ctx.save();ctx.translate(f.x,f.y);ctx.globalCompositeOperation=ST.low?'source-over':'lighter';ctx.globalAlpha=.3*fd;ctx.fillStyle='#ff6a1a';ctx.beginPath();ctx.arc(0,0,17*k*fl,0,6.2832);ctx.fill();
ctx.globalCompositeOperation='source-over';ctx.globalAlpha=fd;ctx.rotate(.1*Math.sin(f.t*.13+f.sd*2));ctx.drawImage(FL_SPR,-20*s,-40*s,40*s,56*s);ctx.restore()}}
function mvS2(e){const k=e.ek;if(k==='archer'){mvArcher(e);return}if(k==='bomber'){mvBomber(e);return}if(k==='witch'){mvWitch(e);return}
if(e.pa){e.dist+=SPD*(e.sp||1);const q=pathAt(e.pa,e.dist);if(!q){e.gone=1;return}e.x=q[0];e.y=q[1]}
else if(k==='water'){
if(e.st===0){e.y+=2.6;if(e.y>=54){e.y=54;e.st=1}}
else if(e.st===1){e.x+=Math.sin(e.t*.9)*.8;e.hf++;if((e.hf===6||e.hf===30)){const a0=Math.atan2(P.y-e.y,P.x-e.x);for(let q=-1;q<=1;q++)ebul(e.x,e.y,a0+q*.22,2.3,1)}
if(e.hf>=54){e.tx=P.x;e.ty=Math.min(H-24,P.y);const a=Math.atan2(e.ty-e.y,e.tx-e.x);e.vx=Math.cos(a)*6;e.vy=Math.sin(a)*6;e.st=2}}
else{e.x+=e.vx;e.y+=e.vy;if(Math.hypot(e.tx-e.x,e.ty-e.y)<=6||e.y>H+20||e.x<-30||e.x>W+30){if(e.y<=H)mkPuddle(e.tx,e.ty);e.gone=1}}}
else{
if(e.st===0){e.y+=3.2;if(e.y>=e.yt){e.y=e.yt;e.st=1}}
else if(e.st===1){if(++e.hf>=e.hold)e.st=2}
else{e.y-=3.4;if(e.y<-45)e.gone=1}}}
function fireS2(e){const k=e.ek,u=e.t-11;
if(k==='water'){if(e.pa&&u>=20&&(u-20)%80===0){const a0=Math.atan2(P.y-e.y,P.x-e.x);for(let q=-1;q<=1;q++)ebul(e.x,e.y,a0+q*.22,2.3,1)}}
else if(k==='fire'){if(u>=24&&(u-24)%140===0){const tx=Math.max(24,Math.min(W-24,P.x)),ty=Math.min(H-30,P.y),a=Math.atan2(ty-e.y,tx-e.x);fbs.push({x:e.x,y:e.y,vx:Math.cos(a)*2.7,vy:Math.sin(a)*2.7,tx,ty})}}
else if(k==='earth'){if(u>=20&&(u-20)%150===0)mkRock(e.x,e.y+10,Math.atan2(P.y-e.y,P.x-e.x),1.5,17)}
else if(k==='thunder'){if(e.pa){if(u>=20&&(u-20)%120===0)lz.push({x:e.x,y:e.y,a:Math.atan2(P.y-e.y,P.x-e.x),tel:46,on:14,w:9,t:0,aim:1,lock:40,cx:e.x,cy:e.y,off:0});return}if(e.st!==1)return;if(e.hf%110===(e.x<W/2?20:75))lz.push({x:e.x,y:e.y,a:Math.atan2(P.y-e.y,P.x-e.x),tel:46,on:14,w:9,t:0,aim:1,lock:40,cx:e.x,cy:e.y,off:0})}
}
function mkRock(x,y,a,s,r){const p=[];for(let i=0;i<8;i++)p.push(.78+Math.random()*.3);rk.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r,a:Math.random()*6,va:(Math.random()-.5)*.05,p})}
function shatter(r){r.dead=1;if(r.bb){mkPuddle(r.x,r.y);for(let k=0;k<10;k++)fx.push({x:r.x,y:r.y,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,l:16,c:'#9fd4ff'});return}for(let i=0;i<9;i++){const a=Math.random()*6.2832,sp=1.3+Math.random()*1.5;mkRock(r.x,r.y,a,sp,4.5+Math.random()*1.5);rk[rk.length-1].f=1}for(let k=0;k<8;k++)fx.push({x:r.x,y:r.y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,l:14,c:'#a8734f'})}
function s2reset(){s2cg=null;s2b1=0;s2b2=0;s2bw=0;zn=[];fbs=[];rk=[];ths=[];idleT=0;edgeT=0;burn=0;wet=0;ancX=-999;ancY=-999;thCd=0}
function s2upd(){
if(s2cg){const c=s2cg,ins=P.x>=c.x&&P.x<=c.x+c.w&&P.y>=c.y&&P.y<=c.y+c.h;if(bombT<=0&&c.was&&!ins){P.x=Math.max(c.x+8,Math.min(c.x+c.w-8,P.x));P.y=Math.max(c.y+8,Math.min(c.y+c.h-8,P.y))}else c.was=ins}
for(const f of fbs){f.x+=f.vx;f.y+=f.vy;const ph=Math.hypot(P.x-f.x,P.y-f.y)<10*hbS,ar=Math.hypot(f.tx-f.x,f.ty-f.y)<=3;
if(ph)hit();if(ph||ar){f.done=1;zn.push({k:'f',x:f.x,y:f.y,r:30,t:0,life:360})}else if(f.x<-12||f.x>W+12||f.y>H+12)f.done=1}
fbs=fbs.filter(f=>!f.done);
let inF=0,inW=0;for(const z of zn){z.t++;const d=Math.hypot(P.x-z.x,P.y-z.y);if(z.k==='f'){if(z.t>20&&d<z.r-3)inF=1}else if(d<z.r)inW=1}
zn=zn.filter(z=>z.t<z.life);wet=inW;
if(inF&&P.inv<=0&&bombT<=0&&dying<=0){if(++burn>=36){burn=0;hit()}}else burn=Math.max(0,burn-2);
for(const r of rk){if(r.dead)continue;r.x+=r.vx;r.y+=r.vy;r.a+=r.va;if(Math.hypot(P.x-r.x,P.y-r.y)<r.r+3*hbS)hit()}
rk=rk.filter(r=>!r.dead&&r.x>-40&&r.x<W+40&&r.y>-40&&r.y<H+40);
const th=en.some(e=>e.ek==='thunder'&&e.hp>0&&e.y>10);
if(!th){idleT=0;edgeT=0;ancX=-999}
else{if(thCd>0)thCd--;
if(Math.hypot(P.x-ancX,P.y-ancY)>14){ancX=P.x;ancY=P.y;idleT=0}else idleT++;
if(idleT>=180&&thCd<=0){ths.push({x:P.x,y:P.y,t:0,tel:0,on:10});idleT=0;ancX=-999;thCd=90}
const bad=P.x<24||P.x>W-24||P.y<70;edgeT=bad?edgeT+1:Math.max(0,edgeT-2);
if(edgeT>=60&&thCd<=0){ths.push({x:P.x,y:P.y,t:0,tel:0,on:10});thCd=120;edgeT=30}}
for(const s of ths){s.t++;if(s.t>=s.tel&&s.t<s.tel+s.on&&Math.hypot(P.x-s.x,P.y-s.y)<26)hit()}
ths=ths.filter(s=>s.t<s.tel+s.on+8)}
function drawS2g(){for(const z of zn){const f=Math.min(1,z.t/20,(z.life-z.t)/40);ctx.save();
if(z.k==='f'){ctx.globalAlpha=f*.6;const g=ctx.createRadialGradient(z.x,z.y,2,z.x,z.y,z.r);g.addColorStop(0,'#ffd040');g.addColorStop(.6,'#ff5a14');g.addColorStop(1,'#a01800');ctx.fillStyle=g;ctx.beginPath();ctx.arc(z.x,z.y,z.r+Math.sin(t/4+z.x)*2,0,7);ctx.fill();
if(z.t<=20){ctx.globalAlpha=.6;ctx.strokeStyle='#ff9a30';ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.stroke()}}
else{ctx.globalAlpha=f*.5;ctx.fillStyle='#2a7bff';ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.8,0,0,7);ctx.fill();ctx.globalAlpha=f*.8;ctx.strokeStyle='#9fd4ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*(.55+.1*Math.sin(t/12+z.y)),z.r*.45,0,0,7);ctx.stroke()}
ctx.restore()}}
function drawS2f(){
if(s2cg){const c=s2cg;ctx.save();ctx.shadowColor='#ffd400';ctx.shadowBlur=ST.low?0:(12);ctx.strokeStyle='#ffd91a';ctx.lineWidth=4;ctx.strokeRect(c.x,c.y,c.w,c.h);ctx.restore()}
for(const f of fbs){ctx.save();ctx.globalAlpha=.4;ctx.strokeStyle='#ff9a30';ctx.setLineDash([3,4]);ctx.beginPath();ctx.arc(f.tx,f.ty,30,0,7);ctx.stroke();ctx.restore();
ctx.fillStyle='#ff5a14';ctx.beginPath();ctx.arc(f.x,f.y,7,0,7);ctx.fill();ctx.fillStyle='#ffd040';ctx.beginPath();ctx.arc(f.x,f.y,3.8,0,7);ctx.fill()}
for(const r of rk){if(r.bb){ctx.save();ctx.strokeStyle='#8fd8ff';ctx.lineWidth=3;ctx.fillStyle='#4aa8ff44';ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,7);ctx.fill();ctx.stroke();ctx.restore();continue}ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);ctx.beginPath();r.p.forEach((q,i)=>{const an=i/r.p.length*6.2832;ctx.lineTo(Math.cos(an)*r.r*q,Math.sin(an)*r.r*q)});ctx.closePath();ctx.fillStyle=r.f?'#a8734f':'#6b4a3a';ctx.fill();ctx.strokeStyle='#2a1a12';ctx.lineWidth=2.5;ctx.stroke();
ctx.fillStyle='#8a6450';ctx.beginPath();ctx.moveTo(-r.r*.5,-r.r*.4);ctx.lineTo(r.r*.1,-r.r*.6);ctx.lineTo(r.r*.2,-r.r*.1);ctx.lineTo(-r.r*.4,0);ctx.closePath();ctx.fill();ctx.restore()}
for(const s of ths){if(s.t<s.tel){const fl=(s.t>s.tel-20&&(s.t>>1)&1);ctx.save();ctx.globalAlpha=.35+(fl?.4:0);ctx.strokeStyle='#ffe14d';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(s.x,0);ctx.lineTo(s.x,s.y);ctx.stroke();ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(s.x,s.y,26,0,7);ctx.stroke();ctx.restore()}
else{const f=1-Math.max(0,s.t-s.tel-s.on)/8;ctx.save();ctx.globalAlpha=f;ctx.strokeStyle='#fffbd0';ctx.lineWidth=7;ctx.shadowColor='#ffe14d';ctx.shadowBlur=ST.low?0:(14);ctx.beginPath();ctx.moveTo(s.x+3,0);for(let y=14;y<s.y;y+=16)ctx.lineTo(s.x+((y*7)%13)-6,y);ctx.lineTo(s.x,s.y);ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle='#fff';ctx.stroke();ctx.fillStyle='#ffe14d55';ctx.beginPath();ctx.arc(s.x,s.y,26,0,7);ctx.fill();ctx.restore()}}
if(burn>0){ctx.fillStyle='#ff300045';ctx.beginPath();ctx.arc(P.x,P.y,12+burn/5,0,7);ctx.fill()}
if(wet){ctx.strokeStyle='#7fc4ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,13,0,7);ctx.stroke()}if(icy){ctx.strokeStyle='#6ff3ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,15,0,7);ctx.stroke()}}
function startS2(){stg=2;s2t=0;s2i=0;s2reset();s2bn=150;en=[];eb=[];lz=[];lf=[];bs=null;clr=0;endT=0;dying=0;bombT=0;P.inv=Math.max(P.inv,180);P.x=W/2;P.y=H-50;
gt=0;sg=0;retryA=0;setAud(2);try{aud.currentTime=0}catch(e){}}
function startS3(){stg=3;s2reset();s3reset();s3bn=200;en=[];eb=[];lz=[];lf=[];bs=null;clr=0;endT=0;dying=0;bombT=0;P.inv=Math.max(P.inv,180);P.x=W/2;P.y=H-50;
aud3.pause();try{aud3.currentTime=0}catch(e){}sg3=0;gt=0;sg=0;retryA=0;b1Left=0;setAud(3);aud.loop=false;try{aud.currentTime=0}catch(e){}}
const TOUR_MP3='assets/sounds/tour.mp3',BGT=new Image();BGT.src=_A('assets/images/bg_tour_tile.png');
const TO={t:0,f:0,cy:0,sg:0,q:[],ev:[],mk:[],fm:{},id:0,pop:[],bn:0,d:1,hm:1,rs:1,wall:null,gr:[]};
const TO_SC=.55,TO_SHP=36,TO_THP=280;
const TO_CYC=78,TO_SEG=[0,14,30,46,62],TO_DR=24,TO_DRAIN=.1;
function toR(){let a=TO.rs+=0x6D2B79F5;a=Math.imul(a^a>>>15,a|1);a^=a+Math.imul(a^a>>>7,a|61);return((a^a>>>14)>>>0)/4294967296}
function toInit(){stg=4;Object.assign(TO,{t:0,f:0,cy:0,sg:0,q:[],ev:[],mk:[],fm:{},id:0,pop:[],bn:200,d:1,hm:1,rs:20260301,wall:null,gr:[]});contLeft=0;lvP=lvS=100;UP.g=UP.s=4;setAud(5);aud.loop=true;try{aud.currentTime=0}catch(e){}}
function toDiff(){TO.d=Math.min(1.5,1+.1*TO.cy);TO.hm=1+.0025*TO.cy}
function toC(x,y,a,s,w,sc){eb.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:7,w:w||0,sc})}
function toBolt(x,y,a,s,ln,sc){eb.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:8,w:0,ln,sc})}
function toRing(x,y,n,s,off,sc){for(let i=0;i<n;i++)toC(x,y,off+i*6.2832/n,s,0,sc)}
function toStream(e,a,s,n,gap){for(let i=0;i<n;i++)TO.q.push({at:TO.t+i*gap,x:e.x,y:e.y,a,s,e,sc:e.kind==='wall'})}
function toSeg(b){const sp=Math.hypot(b.vx,b.vy)||1,tx=b.x-b.vx/sp*b.ln,ty=b.y-b.vy/sp*b.ln,dx=b.x-tx,dy=b.y-ty,l2=dx*dx+dy*dy||1;let u=((P.x-tx)*dx+(P.y-ty)*dy)/l2;u=Math.max(0,Math.min(1,u));const cx=tx+dx*u-P.x,cy=ty+dy*u-P.y,r=2.5+3*hbS;return cx*cx+cy*cy<r*r}
function toTur(x,y,kind,fid,wk,row){const e={tr:'t',kind,x,y,hp:Math.round(TO_THP*TO.hm),mhp:Math.round(TO_THP*TO.hm),ty:1,t:0,u:0,fid,fl:0,wk};if(row)row.e=e;en.push(e)}
function toMark(x,y,kind,fid,life,col,wk,row){TO.mk.push({x,y,t:0,col,sp:m=>{const e={tr:'t',kind,x:m.x,y:m.y,hp:Math.round(TO_THP*TO.hm),mhp:Math.round(TO_THP*TO.hm),ty:1,t:0,u:0,fid,fl:0,wk};if(row)row.e=e;en.push(e)}})}
function toWorm(x,y,mode,dir){const len=14,gap=5,h=[],hp=Math.round(TO_SHP*TO.hm),g={mode,dir,spd:1.7*(1+.04*TO.cy),ph:toR()*6.28,u:0,gap,h,age:0,ang:1.57,sg:[]};for(let i=0;i<=len*gap;i++)h.push([x,y]);
 for(let i=0;i<=len;i++)g.sg.push({tr:'s',x,y,hp,mhp:hp,nh:1,t:0,u:0,ang:1.57,i,hd:i===0&&mode==='s'?1:0,dr:0,dq:null});
 for(let i=len;i>=0;i--)en.push(g.sg[i]);TO.gr.push(g)}
function toGrps(){const nx=[];
 for(const g of TO.gr){const A=g.sg.map(s=>s.hp>0&&!s.gone),parts=[];
  if(A.every(Boolean))parts.push(g);
  else{let i=0;while(i<A.length){if(!A[i]){i++;continue}let j=i;while(j+1<A.length&&A[j+1])j++;
    parts.push({mode:g.mode,dir:g.dir,spd:g.spd,ph:g.ph,gap:g.gap,age:g.age,ang:g.ang,u:g.u-i*g.gap,h:g.h.slice(i*g.gap,j*g.gap+1),sg:g.sg.slice(i,j+1)});i=j+1}}
  for(const p of parts){p.age++;p.u++;let a0,w=.35;
   if(p.mode==='d')a0=1.5708-p.dir*.65;else if(p.mode==='d2'){a0=1.5708-p.dir*.55;w=.18}else{a0=1.5708;w=.5}
   const a=a0+Math.sin(p.u/22+p.ph)*w,h=p.h;p.ang=a;h.unshift([h[0][0]+Math.cos(a)*p.spd,h[0][1]+Math.sin(a)*p.spd]);h.pop();
   const L=h.length-1;
   p.sg.forEach((s,k)=>{const q=h[Math.min(k*p.gap,L)];s.x=q[0];s.y=q[1];if(k){const r=h[Math.min((k-1)*p.gap,L)];s.ang=Math.atan2(r[1]-q[1],r[0]-q[0])}else s.ang=a;
    if(p.age>20&&(s.y>H+15||s.x<-30||s.x>W+30))s.gone=1});
   nx.push(p)}}
 TO.gr=nx}
function toSeg0(n){const D=TO;
 if(n<=2){const fid=++D.id;D.fm[fid]={n:3,k:0};const wk=n===1;
  toTur(W/2,-106,'top',fid);toTur(W/2-84,-30,'side',fid,wk?[150,330,510]:null);toTur(W/2+84,-30,'side',fid,wk?[210,390,570]:null);
  if(n===2)for(let k=0;k<4;k++)D.ev.push({at:D.t+90+k*200,fn:()=>{toWorm(-8,30,'d2',1);toWorm(W+8,30,'d2',-1)}})}
 else if(n===3){const fid=++D.id;D.fm[fid]={n:1,k:0};toTur(W/2,-30,'top',fid);
  const xs=[[64,192,320],[128,256,64],[320,192,128],[192,64,320]];xs.forEach((r,w)=>r.forEach((x,i)=>D.ev.push({at:D.t+30+w*260+i*70,fn:()=>toWorm(x,-10,'s',0)})))}
 else{const fid=++D.id;D.fm[fid]={n:2,k:0};const r1={y:92,dir:1,next:D.t+60,e:null},r2={y:134,dir:-1,next:D.t+100,e:null};toTur(100,-30,'wall',fid,null,r2);toTur(284,-68,'wall',fid,null,r1);
  D.wall={until:D.t+13*60,rows:[r1,r2]};
  for(let k=0;k<3;k++)D.ev.push({at:D.t+180+k*270,fn:()=>{toWorm(-8,20,'d2',1);toWorm(W+8,20,'d2',-1)}})}}
function toUpd(){const D=TO;D.t++;D.f++;if(D.bn>0)D.bn--;
 if(D.f>=TO_CYC*60){D.f=0;D.sg=0;D.cy++;toDiff()}
 while(D.sg<TO_SEG.length&&D.f>=TO_SEG[D.sg]*60)toSeg0(D.sg++);
 for(const m of D.mk){m.t++;m.y+=TO_SC;if(m.sp&&m.t===60){m.sp(m);m.dead=1}if(m.life&&m.t>=m.life)m.dead=1}D.mk=D.mk.filter(m=>!m.dead);
 for(const v of D.ev)if(v.at<=D.t){v.done=1;v.fn()}D.ev=D.ev.filter(v=>!v.done);
 if(bombT>0)D.q.length=0;
 for(const s of D.q)if(s.at<=D.t){s.done=1;if(!s.e||(s.e.hp>0&&!s.e.gone))toC(s.e?s.e.x:s.x,s.e?s.e.y:s.y,s.a,s.s,0,s.sc)}D.q=D.q.filter(s=>!s.done);
 const w=D.wall;if(w){if(D.t>=w.until)D.wall=null;else for(const r of w.rows){if(!r.e)continue;if(r.e.hp<=0||r.e.gone){r.off=1;continue}r.y=r.e.y;if(r.y>10&&r.y<H-60&&D.t>=r.next){const ln=70+toR()*100,gp=24+toR()*14,sp=1.5;toBolt(r.dir>0?-4:W+4,r.y,r.dir>0?0:Math.PI,sp,ln,1);r.next=D.t+(ln+gp)/sp}}}
 for(const p of D.pop)p.t++;D.pop=D.pop.filter(p=>p.t<110);
 toGrps();
 let dr=0;if(P.inv<=0&&bombT<=0&&dying<=0&&!clr)for(const g of D.gr){let f=0;for(const s of g.sg){s.dr=Math.max(0,s.dr-1);if(!f&&s.hp>0&&Math.hypot(P.x-s.x,P.y-s.y)<TO_DR){s.dr=4;s.dq=[s.x,s.y];dr=1;f=1}}}
 if(dr&&P.mana>0)P.mana=Math.max(0,P.mana-TO_DRAIN)}
function toMove(e){if(e.tr==='s')return;
 e.u++;if(e.fl>0)e.fl--;e.y+=TO_SC;if(e.wk&&e.wk.includes(e.u))toWorm(e.x,e.y,'d',e.x<W/2?1:-1);if(e.u>30&&e.y>10&&e.y<H-70)toFire(e);if(e.y>H+30)e.gone=1}
function toFire(e){const D=TO.d,u=e.u,ex=Math.min(6,TO.cy*2),a=Math.atan2(P.y-e.y,P.x-e.x),ev=n=>u%Math.round(n/D);
 if(e.kind==='top'){
  if(ev(120)===45){for(let i=-1;i<=1;i++)toBolt(e.x,e.y+10,1.5708+i*.58,2.8,34);e.fl=8}
  if(ev(160)===10){toRing(e.x,e.y,20+ex,1.35,u*.05);e.fl=8}
  if(ev(160)===90)toRing(e.x,e.y,14+ex,1.0,u*.07)}
 else if(e.kind==='side'){
  if(ev(150)===30){toRing(e.x,e.y,12+ex,1.3,u*.04);e.fl=8}
  if(ev(150)===105){toStream(e,a,2.3,7,5);e.fl=8}}
 else{
  if(ev(70)===20){toStream(e,a,2.2,6,5);e.fl=8}
  if(ev(200)===120)toRing(e.x,e.y,10+ex,1.2,u*.05,1)}}
function toDie(e){if(e.tr==='t')TO.mk.push({x:e.x,y:e.y,t:0,life:300,col:e.kind==='top'?'#ff4fd8':'#4d86ff'})}
function drawBGT(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a0720');g.addColorStop(1,'#1b1038');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const cs=48,o=(TO.t*TO_SC)%cs;
 if(BGT.complete&&BGT.naturalWidth){ctx.globalAlpha=.3;for(let y=o-cs;y<H;y+=cs)for(let x=0;x<W;x+=cs)ctx.drawImage(BGT,x,y,cs,cs);ctx.globalAlpha=1}
 else{ctx.strokeStyle='rgba(255,106,0,.3)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<W;x+=cs){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=o-cs;y<H;y+=cs){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke()}
 const v=ctx.createRadialGradient(W/2,H*.5,H*.25,W/2,H*.5,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
function toX(x,y,r){ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x+r,y+r);ctx.moveTo(x+r,y-r);ctx.lineTo(x-r,y+r);ctx.stroke()}
function toDrawMk(){ctx.save();ctx.lineWidth=2.5;for(const m of TO.mk){let al,r=15;if(m.sp){al=Math.min(1,m.t/20)*(.6+.4*Math.sin(m.t/4));r=15+(1-m.t/60)*14}else al=.55*(1-m.t/m.life);
  ctx.globalAlpha=Math.max(0,al);ctx.strokeStyle=m.col;ctx.beginPath();ctx.arc(m.x,m.y,r,0,6.2832);ctx.stroke();toX(m.x,m.y,6)}ctx.restore()}
function toDrawE(e){if(e.tr==='s'){toDrawS(e);return}
 const r=17,a=Math.atan2(P.y-e.y,P.x-e.x);ctx.save();ctx.translate(e.x,e.y);
 if(!ST.low){ctx.globalAlpha=.28;ctx.fillStyle='#b040ff';ctx.beginPath();ctx.arc(0,0,r+7,0,6.2832);ctx.fill();ctx.globalAlpha=1}
 ctx.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4+Math.PI/8;ctx.lineTo(Math.cos(q)*r,Math.sin(q)*r)}ctx.closePath();ctx.fillStyle='#5b27b8';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#c58bff';ctx.stroke();
 ctx.fillStyle='#2b1156';ctx.beginPath();ctx.arc(0,0,9,0,6.2832);ctx.fill();
 ctx.rotate(a);ctx.fillStyle='#120820';for(const k of[-4,0,4])ctx.fillRect(4,k-1.5,13,3);ctx.rotate(-a);
 if(e.fl>0){ctx.globalAlpha=e.fl/8*.45;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r,0,6.2832);ctx.fill()}
 ctx.restore();
 if(e.hp<e.mhp){ctx.fillStyle='#00000099';ctx.fillRect(e.x-14,e.y-26,28,3);ctx.fillStyle='#c58bff';ctx.fillRect(e.x-14,e.y-26,28*Math.max(0,e.hp/e.mhp),3)}}
function toTri(x,y,a,s){ctx.beginPath();ctx.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);ctx.lineTo(x+Math.cos(a+2.5)*s,y+Math.sin(a+2.5)*s);ctx.lineTo(x+Math.cos(a-2.5)*s,y+Math.sin(a-2.5)*s);ctx.closePath()}
function toDrawS(e){ctx.save();ctx.lineJoin='round';ctx.lineWidth=1.3;const hd=e.hd,sz=hd?10:e.i===0?9:7.5-e.i/14*2;
 if(!ST.low){toTri(e.x,e.y,e.ang,sz+3);ctx.globalAlpha=hd?.22:.14;ctx.fillStyle=hd?'#ff2040':'#3a8cff';ctx.fill();ctx.globalAlpha=1}
 toTri(e.x,e.y,e.ang,sz);ctx.fillStyle=hd?'rgba(255,50,70,.6)':e.hp<e.mhp?'rgba(90,150,255,.6)':'rgba(30,80,200,.35)';ctx.fill();ctx.strokeStyle=hd?'#ff6377':'#58b0ff';ctx.stroke();ctx.restore();
 if(e.dr>0&&e.dq){ctx.save();ctx.lineCap='round';for(const [c,w] of[['#6fd0ff',2],['#fff',.9]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(e.dq[0],e.dq[1]);for(let k=1;k<4;k++){const f=k/4;ctx.lineTo(e.dq[0]+(P.x-e.dq[0])*f+(Math.random()-.5)*8,e.dq[1]+(P.y-e.dq[1])*f+(Math.random()-.5)*8)}ctx.lineTo(P.x,P.y);ctx.stroke()}ctx.restore()}}
function toDrawB(){ctx.save();
 for(const [k,al,col] of[[6,.25,'#28e6ff'],[3.6,1,'#5bf4ff']]){ctx.beginPath();let n=0;for(const b of eb){if(b.c!==7)continue;const a=Math.atan2(b.vy,b.vx)+.6,c=Math.cos(a)*k,s=Math.sin(a)*k;ctx.moveTo(b.x+c-s,b.y+s+c);ctx.lineTo(b.x-c-s,b.y-s+c);ctx.lineTo(b.x-c+s,b.y-s-c);ctx.lineTo(b.x+c+s,b.y+s-c);ctx.closePath();n++}if(n){ctx.globalAlpha=al;ctx.fillStyle=col;ctx.fill()}}
 ctx.globalAlpha=1;ctx.lineCap='round';
 for(const [w,col] of[[9,'rgba(255,43,214,.3)'],[5,'#ff43e8'],[2,'#ffd6fa']]){ctx.beginPath();let n=0;for(const b of eb){if(b.c!==8)continue;const sp=Math.hypot(b.vx,b.vy)||1;ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx/sp*b.ln,b.y-b.vy/sp*b.ln);n++}if(n){ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke()}}
 ctx.restore()}
function toStar(x,y){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t/14+x)*.25);if(!ST.low){ctx.shadowColor='#ffb400';ctx.shadowBlur=8}ctx.beginPath();for(let k=0;k<10;k++){const r=k&1?3.4:7,an=-Math.PI/2+k*Math.PI/5;ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r)}ctx.closePath();ctx.fillStyle='#ffd23d';ctx.fill();ctx.strokeStyle='#fff3b0';ctx.lineWidth=1;ctx.stroke();ctx.restore()}
function toDrawHud(){ctx.save();ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#000b';
 if(TO.bn>0){ctx.globalAlpha=Math.max(0,Math.min(1,TO.bn/30,(200-TO.bn)/20));ctx.font='bold 28px sans-serif';ctx.fillStyle='#fff';ctx.strokeText('TOURNAMENT',W/2,H/2-60);ctx.fillText('TOURNAMENT',W/2,H/2-60);ctx.globalAlpha=1}
 for(const p of TO.pop){ctx.globalAlpha=Math.max(0,Math.min(1,p.t/10,(110-p.t)/25));const y=H/2-30-p.t*.2;ctx.font='bold 32px sans-serif';ctx.strokeStyle='#1f2f40';ctx.fillStyle='#a9c9e2';ctx.strokeText(p.txt,W/2,y);ctx.fillText(p.txt,W/2,y);ctx.font='bold 20px sans-serif';ctx.strokeText(p.sub,W/2,y+24);ctx.fillText(p.sub,W/2,y+24)}
 ctx.restore()}
function toRec(){$('mtRec').innerHTML='<span>KỶ LỤC</span><b>'+(((PR.tour&&PR.tour.best)|0))+'</b>'}
function toProf(){PR.tour=PR.tour||{runs:0,best:0};PR.tour.runs++;PR.tour.best=Math.max(PR.tour.best|0,score|0);saveP();const sc=score|0;tbSubmit(sc).then(r=>{if(r&&state==='over'&&GM==='tour')scE.textContent='TOURNAMENT · '+sc+' · HẠNG #'+r.rank+'/'+r.total})}
function moveEnemy(e){if(e.tr){toMove(e);return}if(e.ek){mvS2(e);return}
if(e.pa){e.dist+=SPD;const q=pathAt(e.pa,e.dist);if(!q){e.gone=1;return}e.x=q[0];e.y=q[1]}
else if(e.st===0){e.y+=2.2;if(e.y>=e.yt){e.y=e.yt;e.st=1}}
else if(e.st===1){if(++e.hf>=e.hold)e.st=2}
else{e.y-=2.2;if(e.y<-30)e.gone=1}}
const PH_HP=[336,528,336,600,768],PH_T=[2520,3360,2520,3360,4200];
const PH_HP1=[308,484,308,550],PH_T1=[2520,3360,2520,3360];
// ===== STAGE 3 · HAMIN =====
const S3_P1HP=676,PH_HP3=[520,728,520,780,572,1040],PH_T3=[2520,3360,2520,3360,2520,4200];
function s3p1(b,a){b.x+=Math.max(-2.2,Math.min(2.2,(b.tx-b.x)*.06));b.my+=1/55;b.y=95+Math.sin(b.my)*6;
if(b.t<=40)return;const u=b.t-41,C=360,k=u%C,cy=Math.floor(u/C);
const ray=o=>{for(let i=0;i<22;i++)lz.push({x:b.x,y:b.y,a:o+i*Math.PI*2/22,tel:56,on:18,w:7,t:0})};
if(k===0)b.tx=W/2;
if(k===70)ray(cy*.07);
if(k===150)ray(cy*.07+Math.PI/22);
if(k===230)b.tx=(cy&1)?297:87;
if(k>=238&&k<=298&&(k-238)%20===0){const j=(k-238)/20,o=(j&1)*.5;for(let i=0;i<26;i++)ebul(b.x,b.y,Math.PI/2-1.31+(i+o)*2.62/26,1.9,j&1?1:2)}}
function s3minions(){const nw=en.filter(e=>e.ek==='witch'&&e.keep).length,na=en.filter(e=>e.ek==='archer'&&e.keep).length;
for(let i=nw;i<2;i++){const x=i?W-80:80;spawnWitch(x,140,i,{keep:1,home:1,hx:x,hy:140})}
for(let i=na;i<2;i++){const x=i?W-130:130;spawnArcher(x,215,i,{keep:1,home:1,hx:x,hy:215})}}
function s3p2(b,a){const rnd=()=>{b.rs=(b.rs*1664525+1013904223)>>>0;return b.rs/4294967296};
const bar=b.bar;s3buff=bar===5;s3cap=bar===3?26:bar===5?32:0;
b.x+=Math.max(-2.2,Math.min(2.2,(b.tx-b.x)*.06));b.my+=1/55;b.y=95+Math.sin(b.my)*6;
if(b.t<=40)return;const u=b.t-41;
const L=(x,y,ang,tel,on,w,o)=>lz.push(Object.assign({x,y,a:ang,tel,on,w,t:0},o||{}));
const arrow=(x,y,sp,ill)=>{const e={x,y,vx:0,vy:sp,c:-1,w:0,ar:1,k:.3};if(ill){e.ill=1;e.ph=rnd()*6}eb.push(e)};
if(bar===0){
const C=420,k=u%C,cy=Math.floor(u/C);
if(k===0){b.tx=W/2;for(const s of[-1,1])L(b.x,b.y,Math.PI/2-s*.95,44,150,12,{s,x0:b.x,fn:l=>{const q=Math.max(0,Math.min(1,(l.t-l.tel)/80)),e=q*q*(3-2*q);l.a=Math.PI/2-l.s*.95*(1-e);l.x=l.x0+l.s*34*e}})}
if(k>=190)b.tx=W/2+Math.sin(u/80)*70;
if(k>=60&&k<=300&&(k-60)%40===0){const j=(k-60)/40,n=18,o=(j&1)*.5,c0=Math.PI/2+Math.sin(j*1.7+cy)*.35;for(let i=0;i<n;i++)ebul(b.x,b.y,c0-1.25+(i+o)*2.5/(n-1),1.7+(j&1)*.2,j&1?1:2)}}
else if(bar===1){
const C=560,k=u%C;b.tx=W/2+Math.sin(u/120)*60;
if(k<150&&k%30===0)L(0,420-k/30*60,0,44,330,9);
if(k>=30&&k<=440&&k%5===0)ebul(rnd()*W,-6,Math.PI/2+(rnd()-.5)*.12,2.7+rnd()*.8,Math.floor(rnd()*3))}
else if(bar===2){
b.tx=W/2+Math.sin(u/150)*80;const dir=(Math.floor(u/300)&1)?-1:1;
if(u%4===0){b.sp+=.11*dir;for(let i=0;i<4;i++)ebul(b.x,b.y,b.sp+i*Math.PI/2,1.9,i&1?1:2)}
if(u%75===40)for(let q=-1;q<=1;q++)ebul(b.x,b.y,a+q*.16,2.4,0)}
else if(bar===3){
b.tx=W/2+Math.sin(u/130)*100;
if(u%16===0&&s3fl.length<26){let x,y,n=0;do{x=30+rnd()*(W-60);y=40+rnd()*(H-140)}while(Math.hypot(x-P.x,y-P.y)<80&&++n<8);spawnFlame({x,y:y-10},0)}
if(u%7===0)arrow(rnd()*W,-8,3.2+rnd()*.8)}
else if(bar===4){
b.tx=W/2+Math.sin(u/160)*60;const R=50,j=Math.floor(u/R);
if(u%R===0){b.gl=b.gl==null?6:Math.max(1,Math.min(12,b.gl+Math.round((rnd()-.5)*4)));const lane=(j&1)?1:1.5;for(let c=0;c<14;c++){if(Math.abs(c-b.gl)<lane)continue;arrow(14+c*28+(j&1)*14,-8,2.6,1)}}
if(u%130===70)for(let q=-1;q<=1;q++){const e={x:b.x,y:b.y+10,vx:Math.cos(a+q*.2)*2.4,vy:Math.sin(a+q*.2)*2.4,c:-1,w:0,ar:1,k:.3,ill:1,ph:rnd()*6};eb.push(e)}}
else{
b.tx=W/2+Math.sin(u/140)*80;
if(u===1||u%480===240)s3minions();
const C=300,k=u%C,cy=Math.floor(u/C),n=12;
if(k===0||k===150){const o=(k?Math.PI/n:0)+cy*.11;b.ro=o;b.ox=b.x;b.oy=b.y;for(let i=0;i<n;i++)L(b.ox,b.oy,o+i*Math.PI*2/n,56,26,8)}
if(((k>=56&&k<=86)||(k>=206&&k<=236))&&k%6===2){for(let i=0;i<n;i++)ebul(b.ox,b.oy,b.ro+i*Math.PI*2/n,2.4,i&1?1:2)}
if(u%16===0)arrow(rnd()*W,-8,3)}}

function spellOf(b){return b.ph===2&&(stg===3?(b.bar&1)===1:stg===2?((b.bar&1)===1||b.bar===4):b.bar===1)}
function boss2(b,a){
const rnd=()=>{b.rs=(b.rs*1664525+1013904223)>>>0;return b.rs/4294967296};
b.x+=Math.max(-2.2,Math.min(2.2,(b.tx-b.x)*.06));b.my+=1/55;b.y=95+Math.sin(b.my)*6;
if(b.t<=40)return;const u=b.t-41,bar=b.bar;
const L=(x,y,ang,tel,on,w,o)=>lz.push(Object.assign({x,y,a:ang,tel,on,w,t:0},o||{}));
if(bar===0){b.tx=W/2;
if(u%90===0){const o=((u/90)&1)*Math.PI/24;for(let i=0;i<24;i++)ebul(b.x,b.y,o+i*Math.PI/12,1.5,i&1)}
if(u%45===22){for(let q=-1;q<=1;q++)ebul(b.x,b.y,a+q*.13,2.3,2)}}
else if(bar===2){const C=500,k=u%C,cy=Math.floor(u/C),lean=(cy&1?1:-1)*.085,ang=Math.atan2(1,lean);
if(k===0){b.safe=[[1,4,7],[2,5,8],[0,3,6],[1,5,8]][cy%4];for(let i=0;i<8;i++)L(29+i*46,b.y+14,ang,70,100,11)}
if(k>=20&&k<=110&&k%9===2){for(let j=0;j<9;j++){if(b.safe.includes(j))continue;ebul(j===0?14:j===8?368:52+46*(j-1),b.y+16,ang,2.4,j&1?1:2)}}
if(k>=200&&k<450){const r=Math.floor((k-200)/50),kk=(k-200)%50,dir=r&1?1:-1;
if(kk===0)b.tx=dir>0?W*.72:W*.28;
if(kk<32&&kk%2===0)ebul(b.x,b.y+8,Math.PI/2+dir*(-.75+1.5*(kk/2)/15),1.9,r%3)}
if(k===450)b.tx=[.5,.25,.75,.35,.65][cy%5]*W}
else if(bar===1){const C=300,k=u%C,cy=Math.floor(u/C);
if(k===0){b.tx=b.x;for(const o of[-38,0,38])L(b.x,b.y,a,62,45,9,{aim:1,lock:44,cx:b.x,cy:b.y,off:o})}
if(k===110||k===150||k===190){const am=Math.atan2(P.y-b.y,P.x-b.x);for(let i=0;i<18;i++)ebul(b.x,b.y,am+(rnd()-.5)*1,1.1+rnd()*2,Math.floor(rnd()*3),(rnd()-.5)*.03)}
if(k===240)b.tx=[.3,.7,.5,.2,.8][cy%5]*W}
else{const r=b.hp/b.max,sg=r>.66?0:r>.33?1:2;
b.tx=W/2+Math.sin(u/(110-sg*18))*(90+sg*14);
if(u%(sg?6:8)===0){b.sp+=.19+sg*.04;ebul(b.x,b.y,b.sp,1.6+sg*.12,2);ebul(b.x,b.y,b.sp+Math.PI,1.6+sg*.12,2);
if(sg>=1){b.cs=(b.cs||0)-(.15+sg*.03);ebul(b.x,b.y,b.cs,1.5,1)}}
if(u%(sg?60:75)===30){const n=sg?3:2;for(let q=-n;q<=n;q++)ebul(b.x,b.y,a+q*.17,2.3+sg*.15,0)}
if(u%(sg===2?42:sg?58:75)===0){const xs=[.46,.68,.38,.28,.78,.55,.2,.62],x=xs[b.ci%8]*W;lf.push({x,bx:x,y:-34,t:0,ph:b.ci*1.7});b.ci++}
if(u%(sg===2?210:sg?250:280)===100){const px=Math.max(34,Math.min(W-34,P.x));L(px-62,b.y+14,Math.PI/2,60,50,10);L(px+62,b.y+14,Math.PI/2,60,50,10);
if(sg>=1)L(b.x,b.y,a,70,40,9,{aim:1,lock:60,cx:b.x,cy:b.y,off:0})}
if(sg>=1&&u%160===80){const n=26,w=((Math.floor(u/160)&1)?1:-1)*.005;for(let i=0;i<n;i++)ebul(b.x,b.y,i*Math.PI*2/n,1.5,1,w)}
if(sg===2&&u%430===200){const d=(Math.floor(u/430)&1)?-1:1;for(let i=0;i<9;i++)L(b.x,b.y,Math.PI/2+d*(-.8+i*.2),46+i*7,26,8)}
if(sg===2&&u%8===0)ebul(rnd()*W,-6,Math.PI/2,1.7+rnd()*.7,0)}}

const rf=(a,b)=>a+Math.random()*(b-a);
const U_L=mkPath([[.08,.19],[.06,.36],[.06,.56],[.1,.65],[.15,.72],[.2,.79],[.29,.82],[.4,.82]]),U_R=mkPath([[.83,.05],[.86,.15],[.86,.32],[.86,.45],[.82,.57],[.74,.7],[.6,.77],[.4,.81]]);
const S5R=mkPath([[.32,-.02],[.32,.197],[.356,.258],[.418,.319],[.48,.373],[.551,.455],[.604,.563],[.636,.678],[.64,.743],[.645,1.1]]),S5G=mkPath([[.62,-.02],[.618,.17],[.596,.237],[.533,.319],[.48,.377],[.4,.455],[.329,.529],[.289,.61],[.289,.736],[.289,1.1]]);
function pbul(pa,c,sp){eb.push({x:pa.pts[0][0],y:pa.pts[0][1],vx:0,vy:0,c,w:0,pa,dist:0,sp})}
function boss1s(b,a){b.mph+=1/90;b.my+=1/55;b.x=W/2+Math.sin(b.mph)*90;b.y=95+Math.sin(b.my)*10;if(b.t<=40)return;
const u=b.t-41,k=u%300,cy=Math.floor(u/300)%4;
if(k<150){if(k%20===0)lz.push({x:rf(24,W-24),y:0,a:Math.PI/2,tel:34,on:12,w:10,t:0});
if(k%75===40)lz.push({x:b.x,y:b.y,a,tel:50,on:12,w:9,t:0,aim:1,lock:36,cx:b.x,cy:b.y,off:0})}
else{const j=k-150;
if(cy===0){if(j<90&&j%6===0){pbul(S5R,0,2.3);pbul(S5G,1,2.3)}}
else if(cy===1){if(j<90&&j%8===0){pbul(U_L,3,1.8);pbul(U_R,3,1.8)}
if(j%14===0){for(const x of[.35,.55])ebul(x*W,-6,Math.PI/2,2,1);for(const x of[.23,.45,.64])ebul(x*W,-6,Math.PI/2,2.2,4)}}
else if(cy===2){if(j<90&&j%5===0){ebul(.08*W,-6,Math.atan2(.9*H,.77*W),2.6,0);ebul(.94*W,-6,Math.atan2(.85*H,-.8*W),2.6,0)}}
else{if(j%10===0){const x=rf(14,W-14),c=Math.random()<.5?0:1,sp=rf(2,3);for(let q=0;q<3;q++)ebul(x,-6-q*8,Math.PI/2,sp,c)}}}}
function boss3(b,a){const rnd=Math.random;b.mv=Math.max(-3,Math.min(3,(b.mv||0)*.72+(b.tx-b.x)*.02));b.x+=b.mv;b.my+=1/55;b.y=95+Math.sin(b.my)*6+Math.sin(b.my*2.3)*2;
if(b.t<=40)return;const u=b.t-41,bar=b.bar;
if(bar===0){b.tx=W/2+Math.sin(u/90)*80;
if(u%80===0){const n=30,o=(Math.floor(u/80)&1)*Math.PI/n;for(let i=0;i<n;i++)ebul(b.x,b.y,o+i*2*Math.PI/n,1.4,0)}
if(u%45===22){for(let q=-2;q<=2;q++)for(let j=0;j<4;j++)ebul(b.x,b.y,a+q*.1,2.6+j*.45,0)}}
else if(bar===1){b.tx=W/2+Math.sin(u/120)*90;
if(u%12===0)mkRock(rf(10,W-10),-10,Math.PI/2+(rnd()-.5)*.12,rf(1.5,2.7),rf(9,13));
if(u%120===60)mkRock(b.x,b.y+10,a,1.8,14)}
else if(bar===2){b.tx=W/2+Math.sin(u/100)*100;
if(u%70===0)rk.push({x:rf(30,W-30),y:b.y+20,vx:(rnd()-.5)*.7,vy:rf(.7,1.2),r:rf(13,22),a:0,va:0,p:[],bb:1});
if(u%50===25)for(let q=-1;q<=1;q++)ebul(b.x,b.y,a+q*.3,3.2,1)}
else if(bar===3){b.tx=W/2+Math.sin(u/110)*70;
if(u%170===20)for(const o of[-38,0,38])lz.push({x:b.x,y:b.y,a,tel:62,on:45,w:9,t:0,aim:1,lock:44,cx:b.x,cy:b.y,off:o});
if(u%90===45)lz.push({x:rf(24,W-24),y:0,a:Math.PI/2,tel:34,on:12,w:10,t:0});
if(u%80===40){for(const sp of[1.2,1.6,2.0,2.4])for(let i=-9;i<=9;i++)ebul(b.x,b.y,a+i*.1,sp,2)}}
else{b.tx=W/2;
if(u===0){s2cg={x:44,y:190,w:296,h:244,t:0,was:true,zap:0};P.x=W/2;P.y=H-70;P.inv=Math.max(P.inv,120)}
if(u%130===20)for(let i=0;i<14;i++){ebul(b.x,b.y,-Math.PI/2+(rnd()-.5)*1.6,rf(2.2,3.1),0);eb[eb.length-1].g=.06}
if(u%110===60)mkRock(b.x,b.y+10,a,1.7,13);
if(u%70===35)for(let q=-2;q<=2;q++)ebul(b.x,b.y,a+q*.16,3.2,1);
if(u>0&&u%(b.hp<b.max*.5?75:105)===40)ths.push({x:P.x,y:P.y,t:0,tel:42,on:10});
if(s2cg){if(s2cg.was)s2cg.zap=0;else if(bombT<=0&&!s2cg.zap){s2cg.zap=1;P.inv=0;ths.push({x:P.x,y:P.y,t:0,tel:0,on:10})}}}}
function enemyFire(e){if(e.tr)return;if(e.ek){fireS2(e);return}const d=e.d,u=e.t-11;
if(e.ty===0){if(e.fm==='m'&&e.dist<e.fa)return;
if(u%45===0)ebul(e.x,e.y,Math.atan2(P.y-e.y,P.x-e.x),2+d*.2,2)}
else if(e.fm==='r'){const w=u+e.off;
if(w>=0&&w%108===0){const o=(Math.floor(w/108)%2)*Math.PI/18;for(let i=0;i<18;i++)ebul(e.x,e.y,o+i*Math.PI/9,1.5+d*.15,2)}}
else{const k=u%130;
if(k===0)e.ba=Math.atan2(P.y-e.y,P.x-e.x);
if(k%8===0&&k<=32){const sp=2+d*.2;for(let q=-1;q<=1;q++)ebul(e.x,e.y,e.ba+q*.3,sp,2)}}}

let UP={g:0,s:0},sbl=[],gcd=[0,0],scd=[0,0],sen=[{x:0,y:0,on:0},{x:0,y:0,on:0}],upgOn=0,upgCb=null,upgSel='';
const SENI=new Image();SENI.src=_A('assets/images/sentry.png');
const UP_SMALL_D=.4,UP_SMALL_IV=2.4,UP_BV=11,SEN_IV=1.4;
const UP_TXT={g:['+1 nòng súng nhỏ (đạn nhỏ, tốc bắn chậm)','Nòng súng 1 hoàn chỉnh: sát thương & tốc bắn ngang nòng chính','+1 nòng súng nhỏ thứ hai','Nòng súng 2 hoàn chỉnh'],s:['+1 chiến cơ phụ (đạn nhỏ, tốc bắn chậm, bắn thẳng, không cần nạp đạn)','Chiến cơ phụ 1 hoàn chỉnh: sát thương & tốc bắn ngang nòng chính','+1 chiến cơ phụ bên cạnh bạn','Chiến cơ phụ 2 hoàn chỉnh']};
function upUnits(l){return l<1?[]:l===1?[0]:l===2?[1]:l===3?[1,0]:[1,1]}
function upReset(){UP.g=UP.s=0;sbl=[];gcd=[0,0];scd=[0,0];sen[0].on=sen[1].on=0}
function subBase(){return{d:(K.slow?9:6)*pmul()*(CH===2?JIN_DMG:1),iv:ivl()*(K.slow?1.5:1)*(CH===2?JIN_IV*(P.soul>=30?.5:1):1)}}
function subShoot(x,y,tier,vx,vy,base){sbl.push({x,y,vx,vy,f:tier,d:tier?base.d:base.d*UP_SMALL_D})}
function subTarget(x,y){let best=null,bd=1e9;for(const e of en){if(e.hp<=0||e.gone||e.y>=y-4||e.y<-6)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;best=e}}
if(bs&&bs.on&&!bs.inv&&!bs.lv&&bs.hp>0&&bs.y<y-4){const d=Math.hypot(bs.x-x,bs.y-y);if(d<bd){bd=d;best=bs}}return best}
function subUpd(){if(!P)return;const gu=upUnits(UP.g),su=upUnits(UP.s);
if(!gu.length&&!su.length&&!sbl.length)return;
const base=subBase(),slow=(wet&&t%20<11)||(icy&&(t&1)),canG=K.shoot&&(CH===1||rl<=0),canS=!clr&&dying<=0;
for(let i=0;i<2;i++){
 if(i<gu.length){if(gcd[i]>0&&!slow)gcd[i]--;
  if(canG&&gcd[i]<=0){gcd[i]=base.iv*(gu[i]?1:UP_SMALL_IV);subShoot(P.x+(i?3:-3),P.y-12,gu[i],0,-UP_BV,base)}}
 const s=sen[i];
 if(i<su.length){const tx=Math.max(10,Math.min(W-10,P.x+(i?1:-1)*(K.slow?22:38))),ty=Math.min(H-12,P.y+8);
  if(!s.on){s.on=1;s.x=P.x;s.y=P.y+10}s.x+=(tx-s.x)*.18;s.y+=(ty-s.y)*.18;
  if(scd[i]>0&&!slow)scd[i]--;
  if(canS&&scd[i]<=0){scd[i]=base.iv*(su[i]?1:UP_SMALL_IV)*SEN_IV;
   subShoot(s.x,s.y-12,su[i],0,-UP_BV,base)}}
 else s.on=0}
for(const b of sbl){b.x+=b.vx;b.y+=b.vy;
 for(const e of en){if(e.hp<=0||e.gone)continue;const r=e.ty?18:14;
  if(Math.abs(b.x-e.x)<r&&Math.abs(b.y-e.y)<r){e.hp-=b.d;score+=10;b.dead=1;for(let k=0;k<2;k++)fx.push({x:b.x,y:b.y,vx:(Math.random()-.5)*3,vy:Math.random()*2,l:10,c:CH===2?'#8ffff0':'#ffb'});break}}
 if(!b.dead&&bs&&bs.on&&!bs.inv&&!bs.lv&&bs.hp>0&&Math.abs(b.x-bs.x)<22&&Math.abs(b.y-bs.y)<26){bs.hp-=b.d;score+=10;b.dead=1}
 if(!b.dead)for(const r of rk){if(r.f||r.dead)continue;if(Math.hypot(b.x-r.x,b.y-r.y)<r.r+4){shatter(r);b.dead=1;break}}}
sbl=sbl.filter(b=>!b.dead&&b.y>-12&&b.x>-12&&b.x<W+12)}
function drawUp(){if(!P||state!=='play')return;
ctx.save();ctx.lineCap='round';
for(const b of sbl){const L=b.f?12:7;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx/UP_BV*L,b.y-b.vy/UP_BV*L);
 ctx.strokeStyle=CH===2?'#2fe6d088':'#ffa83088';ctx.lineWidth=b.f?5:3.4;ctx.stroke();ctx.strokeStyle=CH===2?'#d8fffb':'#fff6c8';ctx.lineWidth=b.f?2:1.3;ctx.stroke()}
const gu=upUnits(UP.g),su=upUnits(UP.s);
for(let i=0;i<su.length;i++){const s=sen[i];if(!s.on)continue;const bob=Math.sin(t/12+i*2)*2,h=su[i]?26:20,w=h*54/120;
 if(SENI.complete&&SENI.naturalWidth)ctx.drawImage(SENI,s.x-w/2,s.y+bob-h/2,w,h);
 else{ctx.fillStyle='#f33';ctx.beginPath();ctx.moveTo(s.x,s.y-h/2);ctx.lineTo(s.x+w/2,s.y+h/2);ctx.lineTo(s.x-w/2,s.y+h/2);ctx.fill()}}
ctx.restore()}
const UPC={spr:[],lay:[],raf:0,t0:0,cv:[null,null],cx:[null,null]};
function upcInit(){if(UPC.spr.length)return;
 for(let k=0;k<6;k++){const w=240+Math.random()*160|0,h=w*.72|0,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),n=16+Math.random()*10|0,pu=[];
  for(let i=0;i<n;i++){const a=Math.random()*6.283,rr=Math.pow(Math.random(),.6);pu.push([w*.5+Math.cos(a)*rr*w*.3,h*.5+Math.sin(a)*rr*h*.3,w*(.07+Math.random()*.1)])}
  for(const [ox,oy,col,al] of[[5,8,'150,185,220',.3],[0,0,'255,255,255',1]])for(const [px,py,r] of pu){const X=px+ox,Y=py+oy,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba('+col+','+(.85*al)+')');g.addColorStop(.55,'rgba('+col+','+(.45*al)+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,6.2832);x.fill()}
  UPC.spr.push(c)}}
function upcStart(){upcInit();const a=document.getElementById('upCl'),b=document.getElementById('upCl2'),w=Math.max(200,innerWidth>>1),h=Math.max(200,innerHeight>>1);
 UPC.cv=[a,b];UPC.cx=[a.getContext('2d'),b.getContext('2d')];a.width=b.width=w;a.height=b.height=h;UPC.lay=[];
 for(const [sc,sp,al,n,f] of[[.5,.3,.4,8,0],[.8,.65,.5,6,0],[1.25,1.3,.42,4,0],[1.7,1.9,.16,2,1]])for(let i=0;i<n;i++)UPC.lay.push({sc,sp,al,f,k:Math.random()*UPC.spr.length|0,x:Math.random()*w,y:Math.random()*(h+260)-130});
 UPC.t0=performance.now();cancelAnimationFrame(UPC.raf);UPC.raf=requestAnimationFrame(upcLoop)}
function upcLoop(ts){if(!upgOn)return;
 const t=(ts-UPC.t0)/1000,e=Math.min(1,t/1.7),ez=1-Math.pow(1-e,3),boost=1+5*(1-ez)*(1-ez),w=UPC.cv[0].width,h=UPC.cv[0].height;
 UPC.cx[0].clearRect(0,0,w,h);UPC.cx[1].clearRect(0,0,w,h);
 for(const c of UPC.lay){const s=UPC.spr[c.k],dw=s.width*c.sc,dh=s.height*c.sc;c.y+=c.sp*boost;if(c.y-dh/2>h){c.y=-dh/2;c.x=Math.random()*w;c.k=Math.random()*UPC.spr.length|0}
  const x=UPC.cx[c.f];x.globalAlpha=c.al;x.drawImage(s,c.x-dw/2,c.y-dh/2,dw,dh)}
 const el=document.getElementById('upChar'),vh=innerHeight/100,k=.35+.65*ez;
 const X=Math.sin(t*1.4)*1.6*vh*k,Y=(1-ez)*90*vh+Math.sin(t*2.3)*1.2*vh*k,R=Math.sin(t*1.8)*2.4*k;
 el.style.transform='translate(calc(-50% + '+X.toFixed(1)+'px),calc(-50% + '+Y.toFixed(1)+'px)) rotate('+R.toFixed(2)+'deg)';
 UPC.raf=requestAnimationFrame(upcLoop)}
let upgLeft=0,upgTot=0,upgBusy=0;
function upgRender(){const E=id=>document.getElementById(id);
for(const k of['g','s']){const c=E(k==='g'?'upG':'upS'),l=UP[k],mx=l>=4;
 c.classList.toggle('max',mx);c.classList.toggle('sel',upgSel===k);
 c.querySelector('.pips').innerHTML=[0,1,2,3].map(i=>'<i class="'+(i<l?'on':i===l&&upgSel===k?'nx':'')+'"></i>').join('');
 c.querySelector('.lv').textContent=mx?'MAX':'Lv '+l+(upgSel===k?' › '+(l+1):'')}
E('upStg').textContent='STAGE '+stg+' CLEAR'+(upgTot>1?' · Lượt '+(upgTot-upgLeft+1)+'/'+upgTot:'');
E('upDesc').textContent=upgSel?'Lv '+(UP[upgSel]+1)+': '+UP_TXT[upgSel][UP[upgSel]]:'Chọn 1 nâng cấp'+(upgTot>1?' (còn '+upgLeft+' lượt)':'');
E('upOk').disabled=!upgSel}
function upgOpen(cb){upgCb=cb;upgSel='';upgOn=1;upgBusy=0;upgLeft=upgTot=Math.min(2,(4-UP.g)+(4-UP.s));paused=true;K.shoot=K.slow=0;kb.l=kb.r=kb.u=kb.d=0;
document.getElementById('upChar').src=[_A('assets/images/char_hachi_idle.png'),_A('assets/images/char_sanyo_idle.png'),_A('assets/images/char_jin_idle.png')][CH]||'';
upgRender();document.getElementById('upg').style.display='flex';upcStart()}
function upgPick(k){if(UP[k]>=4)return;upgSel=upgSel===k?'':k;upgRender()}
function upgOk(){if(!upgSel||upgBusy)return;UP[upgSel]++;upgLeft--;upgSel='';
 if(upgLeft>0){upgRender();return}
 upgBusy=1;const f=document.getElementById('upFade'),cb=upgCb;upgCb=null;f.style.pointerEvents='auto';f.style.transitionDuration='.9s';f.style.opacity='1';
 setTimeout(()=>{upgOn=0;paused=false;document.getElementById('upg').style.display='none';if(cb)cb();setTimeout(()=>{f.style.transitionDuration='1.2s';f.style.opacity='0';f.style.pointerEvents='none'},350)},950)}
document.getElementById('upG').addEventListener('click',()=>upgPick('g'));
document.getElementById('upS').addEventListener('click',()=>upgPick('s'));
document.getElementById('upOk').addEventListener('click',upgOk);
function bomb(){if(bombT>0)return;if(CH===2){if(P.soul<13)return;P.soul-=13}else{if(P.mana<15)return;P.mana-=15}if(bs)bs.clean=0;dying=0;bombT=110;P.inv=Math.max(P.inv,150)}
function die(){if(P.mana<20){if(contLeft>0)showCont();else over();return}P.mana-=20;if(GM!=='tour'){lvP=Math.max(0,lvP-PW_LOSS);lvS=Math.max(0,lvS-PW_LOSS)}else TO.q=[];if(bs)bs.clean=0;P.inv=150;eb=[];fbs=[];rk=[];P.x=W/2;P.y=H-50}
function hit(){if(P.inv>0||bombT>0||dying>0)return;if(CH===2?P.soul<13:P.mana<15){die();return}dying=DB_FRAMES}
const AX_MAX=6,AX_R=330,AX_LIFE=300,AX_DMG=7,AX_BOSS=.7,AX_CD=29,AX_V=7.5,AX_RESET=180;
const AXI=new Image();AXI.src=_A('assets/images/axi.png');
const AXH=28,AXW=AXH*.4832,AXFX=.4875;
function axReset(){axs=[];axH=1;axT=0;axTg=0;axLast=0}
function axTargets(){const L=[];for(const e of en)if(e.hp>0&&e.y<P.y-8&&e.y>-8&&e.x>-8&&e.x<W+8)L.push(e);
if(bs&&bs.on&&!bs.inv&&!bs.lv&&bs.hp>0&&bs.y<P.y)L.push(bs);
L.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));return L}
function axThrow(){const a=-Math.PI/2;
axs.push({x:P.x,y:P.y-10,a,ph:0,d:0,age:0,hit:0,rs:3,rot:Math.random()*6,tg:null,hs:new Set(),drop:0});axH--;sfx.swing()}
function axHit(a,o,d){o.hp-=d;a.hs.add(o);score+=10;
for(let k=0;k<5;k++)fx.push({x:a.x,y:a.y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,l:12,c:'#cf6'});
axLast=t;if(!a.hit){a.hit=1;if(!a.drop&&axH+axs.length<AX_MAX)axH++}}
function axUpd(){const sm=1+lvS/100*.9,dm=AX_DMG*pmul();
if(axT>0)axT--;
if(axH+axs.length>1&&t-axLast>AX_RESET){
let keep=0;for(const a of axs){if(keep<1)keep++;else{a.drop=1;if(a.ph===0){a.ph=1;a.hs.clear()}}}
axH=keep?0:1;axLast=t}
if(K.shoot&&axH>0&&axT<=0){axThrow();axT=AX_CD}
for(const a of axs){a.age++;a.rot+=.5;
if(a.ph===0){const v=(AX_V-4.2*Math.min(1,a.d/AX_R))*sm;
a.x+=Math.cos(a.a)*v;a.y+=Math.sin(a.a)*v;a.d+=v;
if(a.d>=AX_R||a.x<-20||a.x>W+20||a.y<-20){a.ph=1;a.hs.clear()}}
else{a.rs=Math.min(11,a.rs+.5);const v=a.rs*sm,dx=P.x-a.x,dy=P.y-a.y,dd=Math.hypot(dx,dy);
if(dd<=v+10){a.done=1;if(!a.drop)axH++}else{a.x+=dx/dd*v;a.y+=dy/dd*v}}
if(!a.done){
for(const r of rk.slice()){if(r.f||r.dead)continue;const dx=a.x-r.x,dy=a.y-r.y,rr=r.r+12;if(dx*dx+dy*dy<rr*rr)shatter(r)}
for(const e of en){if(e.hp<=0||a.hs.has(e))continue;const dx=a.x-e.x,dy=a.y-e.y,r=e.ty?27:23;if(dx*dx+dy*dy<r*r)axHit(a,e,dm)}
if(bs&&bs.on&&!bs.inv&&!bs.lv&&bs.hp>0&&!a.hs.has(bs)){const dx=a.x-bs.x,dy=a.y-bs.y;if(dx*dx+dy*dy<1296)axHit(a,bs,dm*AX_BOSS)}
if(!a.hit&&a.age>=AX_LIFE){a.done=1;if(!a.drop)axH++;for(let k=0;k<6;k++)fx.push({x:a.x,y:a.y,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3,l:14,c:'#9f6'})}}
}
axs=axs.filter(a=>!a.done)}
function drawAxeH(x,y,sc){const hh=AXH*sc,ww=AXW*sc;ctx.drawImage(AXI,x-AXFX*ww,y-.8*hh,ww,hh)}
function drawAxe(x,y,rot,sc,glow){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.drawImage(AXI,-AXW/2,-AXH*.42,AXW,AXH);ctx.restore()}
const AXHUD=new Image();AXHUD.src=_A('assets/images/axhud.jpg');
function axPips(){
const tot=axH+axs.length,sz=24,x=8,y=H-sz-12;
if(AXHUD.complete&&AXHUD.naturalWidth)ctx.drawImage(AXHUD,x,y,sz,sz);
ctx.textAlign='left';ctx.textBaseline='middle';ctx.font='bold 20px sans-serif';
const tx=x+sz+5,ty=y+sz/2+1;
ctx.fillStyle=tot>1?'#e63323':'#222';ctx.fillText('x'+tot,tx,ty);ctx.textBaseline='alphabetic';
const f=tot>1?Math.max(0,1-(t-axLast)/AX_RESET):0;
ctx.fillStyle='#00000030';ctx.fillRect(x,y+sz+2,sz,3);
if(f>0){ctx.fillStyle=f<.33?'#e63323':'#7dff1a';ctx.fillRect(x,y+sz+2,sz*f,3)}}
function step(){t++;stgClock();
let mx=Math.max(-1,Math.min(1,dp.x+kb.r-kb.l)),my=Math.max(-1,Math.min(1,dp.y+kb.d-kb.u)),m=Math.max(1,Math.hypot(mx,my));P.ln=(P.ln||0)+(mx-(P.ln||0))*.34;
const sp=(K.slow?1.5:3.6)*spdM*(wet?.45:1)*(icy?.5:1);P.x=Math.max(10,Math.min(W-10,P.x+mx/m*sp*(mx||my?1:0)));P.y=Math.max(14,Math.min(H-14,P.y+my/m*sp*(mx||my?1:0)));
if(P.inv>0)P.inv--;

if(bombQ||(K.bomb&&!lastBomb))bomb();bombQ=0;lastBomb=K.bomb;
if(dying>0&&--dying===0)die();
const moving=(mx||my),rf=K.slow?.3:1;
rc=Math.max(0,Math.min(1,rc+((K.shoot?.008:0)+(moving?.014:0))*rf-(!K.shoot&&!moving?.03:0)));
G0+=((K.slow?3:6)-G0)*.25;
for(const q of tr)q.a++;tr=tr.filter(q=>(q.a+1)*110-36<q.D);sprayT++;mvg=moving?1:0;if(P.mf>0)P.mf--;
{const tgt=moving?(K.slow?4:10):0;if(tgt>=mvB)mvB=tgt;else mvB=Math.max(tgt,mvB-.8);
const cap=K.slow?5:14;if(spB>cap)spB=Math.max(cap,spB-.7);
if(sprayT>10)spB=Math.max(0,spB-.35);if(sprayT>10)drOff*=.9;if(sprayT>24){sprayI=0;dr=0}}
if(rl>0&&!(wet&&t%20<11)&&!(icy&&t&1)&&--rl===0)ammo=MAG;
if(CH!==1&&K.shoot&&rl<=0&&((wet&&t%20<11)||(icy&&(t&1))?shotT:--shotT)<=0){shotT+=ivl()*(K.slow?1.5:1)*(CH===2?JIN_IV:1)*(CH===2&&P.soul>=30?.5:1);if(CH===2)sfx.shotJ();else sfx.shot();
const ox=P.x,oy=P.y-10,rdy=Math.max(80,P.y-RY),spr=spread(),fi=Math.min(1,Math.max(0,(sprayI-8)/22))*(K.slow?.4:1),tx=(Math.random()*2-1)*spr*(1-.5*fi)+(dr=Math.max(-spr,Math.min(spr,dr+(Math.random()*2-1)*spr*.6*fi)))*fi,sl=tx/rdy,dmg=(K.slow?9:6)*pmul()*(CH===2?JIN_DMG:1);
sprayI++;sprayT=0;P.mf=3;drOff=dr*fi;spB=Math.min(K.slow?5:14,spB+(K.slow?.4:1.1));
let tg=null,ty0=-1e9;for(const e of en){if(e.hp<=0||e.y>oy||e.y<-10)continue;if(Math.abs(ox+sl*(oy-e.y)-e.x)<(e.ty?18:14)&&e.y>ty0){ty0=e.y;tg=e}}
if(bs&&bs.on&&!bs.inv&&!bs.lv&&bs.hp>0&&bs.y<=oy&&Math.abs(ox+sl*(oy-bs.y)-bs.x)<20&&bs.y>ty0)tg=bs;let rkT=null;{let by=tg?tg.y:-1e9;for(const r of rk){if(r.f||r.dead||r.y>oy||r.y<-10)continue;if(Math.abs(ox+sl*(oy-r.y)-r.x)<r.r+4&&r.y>by){by=r.y;rkT=r}}}let ey=-10;if(rkT){tg=null;ey=rkT.y+rkT.r*.7;shatter(rkT)}else if(tg){tg.hp-=dmg;score+=10;ey=tg.y+(tg===bs?24:tg.ty?18:14)}
const ex=ox+sl*(oy-ey);if(tg||rkT)for(let k=0;k<4;k++)fx.push({x:ex,y:ey,vx:(Math.random()-.5)*4,vy:Math.random()*3,l:12,c:CH===2?'#8ffff0':'#ffb'});
tr.push({x0:ox,y0:oy,x1:ex,y1:ey,a:0,D:Math.max(1,Math.hypot(ex-ox,ey-oy))});
if(--ammo<=0){rl=rlM=(CH===2&&P.soul>=30)?30:60;sfx.reload();sprayI=0;dr=0}}
if(CH===1)axUpd();subUpd();for(const b of pb){b.x+=b.vx;b.y+=b.vy}pb=pb.filter(b=>b.y>-10&&b.x>-10&&b.x<W+10);
if(stg===3&&!clr)s3upd();if(stg===4)toUpd();
if(stg===2){if(s2bn>0)s2bn--;s2t++;if(!clr){while(s2i<SC_S2.length&&SC_S2[s2i].at<=gt)spawnS2(SC_S2[s2i++]);if(!s2b1&&gt>=T2_B1){s2b1=1;en=[];eb=[];bs=mkBoss(1)}else if(s2b1&&!s2b2&&!bs&&gt>=T2_B2){s2b2=1;en=[];eb=[];bs=mkBoss(2)}}}
else if(stg===1&&gt<T_B1){while(i1<SC1.length){const v=SC1[i1];if(v.gate){if(!g1){if(!noBig())break;g1=gt}if(gt<g1+v.rel)break}else if(v.at>gt)break;spawnEv(v);i1++}}
else if(stg===1&&b1Left&&gt<T_B2){if(!b1LT)b1LT=gt;while(i2<SC2.length){const v=SC2[i2];if(v.gate){if(!g2){if(!noBig())break;g2=gt}if(gt<g2+v.rel)break}else if(b1LT+v.at>gt)break;spawnEv(v);i2++}}
for(const e of en){if(!e.sc){e.sc=1;{if(e.sm)e.hp=SM_HP;else if(GM==='camp')e.hp*=EHX[stg]||1}}e.t++;moveEnemy(e);if(e.y>0&&e.t>10&&e.y<H-110&&e.x>-10&&e.x<W+10)enemyFire(e);
for(const b of pb)if(!b.dead&&Math.abs(b.x-e.x)<14&&Math.abs(b.y-e.y)<14){e.hp-=b.d;b.dead=1;score+=10}
if(bombT>0){if(e.ek)e.hp=0;else e.hp-=.6}}
pb=pb.filter(b=>!b.dead);
for(const e of en)if(e.hp<=0){if(e.tr)toDie(e);if(e.ek==='bomber'){boomB(e);if(e.sd)continue}else if(e.ek==='witch')witchDie(e);score+=e.tr==='s'?30:e.ty?500:200;if(CH===2)P.soul=Math.min(30,Math.round((P.soul+(e.tr==='s'?.05:e.ty?.5:.2))*10)/10);for(let i=0;i<10;i++)fx.push({x:e.x,y:e.y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,l:25,c:'#ffd'});drop(e)}
en=en.filter(e=>e.hp>0&&!e.gone);
if(P.inv<=0&&bombT<=0&&dying<=0&&!clr){for(const e of en){if(!e.nh&&Math.hypot(P.x-e.x,P.y-e.y)<((e.ty||e.ek==='thunder')?18:14)+3*hbS){hit();break}}
if(bs&&bs.on&&!bs.lv&&bs.hp>0&&Math.hypot(P.x-bs.x,P.y-bs.y)<28+3*hbS)hit()}
const vanish=()=>{for(const e of en)for(let i=0;i<6;i++)fx.push({x:e.x,y:e.y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,l:25,c:'#ffa040'});en=[];eb=[]};
if(stg===1&&!b1s&&gt>=T_B1){b1s=1;vanish();bs={x:W/2,y:-70,t:0,hp:286,max:286,on:0,sp:0,ph:1,bar:0,bars:1,inv:0,lv:0,pt:0,clean:1,txt:0,mph:0,amp:100,my:0,tx:W/2,lim:1800,sd:0,rs:12345,ci:0}}
if(stg===1&&!b2s&&gt>=T_B2&&!bs){b2s=1;vanish();bs={x:W/2,y:-70,t:0,hp:308,max:308,on:0,sp:0,ph:2,bar:0,bars:4,inv:0,lv:0,pt:0,clean:1,txt:0,mph:0,amp:100,my:0,tx:W/2,lim:1800,sd:0,rs:12345,ci:0}}
const bossBonus=(b,pts,mana)=>{if(!b.clean)return;score+=pts;const mk=k=>items.push({x:b.x+(Math.random()-.5)*30,y:b.y,vy:-2-Math.random(),k});for(let i=0;i<2;i++){if(lvP<100)mk('p');if(lvS<100)mk('s')}if(mana)mk('m')};
if(bs){const b=bs;b.t++;b.vx=(b.vx||0)*.85+(b.x-(b.px==null?b.x:b.px))*.15;b.px=b.x;
if(b.lv){b.y-=3;if(b.y<-90){bs=null}}
else if(b.hp<=0||(b.ph===2&&b.on&&b.pt>=b.lim)){
const killed=b.hp<=0,sp=spellOf(b);if(killed&&CH===2)P.soul=Math.min(30,Math.round((P.soul+5)*10)/10);
if(killed)for(let i=0;i<70;i++)fx.push({x:b.x+(Math.random()-.5)*50,y:b.y+(Math.random()-.5)*80,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,l:40,c:i%2?'#ffd':'#ffa040'});
eb=[];lz=[];lf=[];rk=[];s2cg=null;s3fl=[];if(stg===3){en=[];s3buff=0;s3cap=0}
if(b.ph===1){if(killed){items.push({x:b.x,y:b.y,vy:-2,k:'m'});bossBonus(b,2000,0)}b.lv=1;b1Left=1}
else{if(sp){if(killed)bossBonus(b,b.bar===(stg===3?5:3)?5000:3000,1);b.sd++}
if(b.bar<b.bars-1){b.bar++;b.max=(stg===3?PH_HP3:stg===2?PH_HP:PH_HP1)[b.bar];b.hp=b.max;b.lim=(stg===3?PH_T3:stg===2?PH_T:PH_T1)[b.bar];b.t=0;b.sp=0;b.pt=0;b.clean=1;b.ci=0}
else{en=[];bossDone=1;clr=1;endT=170;P.inv=Math.max(P.inv,300);dying=0;bs=null}}}
else if(!b.on){b.y+=2.4;if(b.y>=95){b.y=95;b.on=1;b.t=0}}
else{
if(b.ph===1&&(stg===3?gt>=S3_E1:stg===2?gt>=T2_END1:gt>=T_B1_END)){eb=[];b.lv=1;b1Left=1}
b.pt++;
if(bombT>0)b.hp-=.3;
const a=Math.atan2(P.y-b.y,P.x-b.x);
if(stg===3)(b.ph===1?s3p1:s3p2)(b,a);else if(b.ph===1&&stg===2)boss1s(b,a);else if(b.ph===1){b.mph+=1/80;b.amp+=(100-b.amp)*.03;b.my+=1/55;b.x=W/2+Math.sin(b.mph)*b.amp;b.y=95+Math.sin(b.my)*14;
if(b.t>40&&!b.lv){if(b.t%60===0)for(let i=-2;i<=2;i++)ebul(b.x,b.y,a+i*.2,2.2,0);
if(b.t%150===0){b.sp+=.4;for(let i=0;i<18;i++)ebul(b.x,b.y,b.sp+i*6.2832/18,1.6,1)}}}
else if(stg===2)boss3(b,a);else boss2(b,a)}}
if(clr&&--endT<=0){if(stg===1||(stg===2&&GM==='camp')){const nx=stg===1?startS2:startS3;if(GM==='camp'&&!(UP.g>=4&&UP.s>=4))upgOpen(nx);else nx()}else over()}
for(const it of items){const ac=P.y<AC_Y;if(!ac){it.vy=Math.min(1.6,it.vy+.06);it.y+=it.vy}const dx=P.x-it.x,dy=P.y-it.y,d=Math.hypot(dx,dy);
if(ac&&d>.5){const v=Math.min(d,10);it.x+=dx/d*v;it.y+=dy/d*v}else if(d<50&&d>.5){it.x+=dx/d*4;it.y+=dy/d*4}if(d<16){it.got=1;pickup(it.k)}}
items=items.filter(i=>!i.got&&i.y<H+12);
if(bombT>0){bombT--;eb=[];lf=[];fbs=[];rk=[];s3fl=[];if(stg===2||stg===3){lz=[];zn=[];ths=[]}}
for(const l of lz){l.t++;if(l.fn)l.fn(l);
if(l.aim&&l.t<=l.lock){l.a=Math.atan2(P.y-l.cy,P.x-l.cx);l.x=l.cx-Math.sin(l.a)*l.off;l.y=l.cy+Math.cos(l.a)*l.off}
if(l.t>=l.tel&&l.t<l.tel+l.on){const px=P.x-l.x,py=P.y-l.y,c=Math.cos(l.a),sn=Math.sin(l.a);if(px*c+py*sn>-6&&Math.abs(px*sn-py*c)<l.w/2+3*hbS)hit()}}
lz=lz.filter(l=>l.t<l.tel+l.on);
for(const f of lf){f.t++;f.y+=1.15;f.x=f.bx+Math.sin(f.t/45+f.ph)*28;const dx=f.x-P.x,dy=f.y-P.y;if(dx*dx+dy*dy<676)hit()}
lf=lf.filter(f=>f.y<H+50);
for(const b of eb){if(b.pa){b.dist+=b.sp;const q=pathAt(b.pa,b.dist);if(q){b.x=q[0];b.y=q[1]}else b.x=-99}else{if(b.w){const ca=Math.cos(b.w),sa=Math.sin(b.w),nx=b.vx*ca-b.vy*sa;b.vy=b.vx*sa+b.vy*ca;b.vx=nx}{const kk=b.ar?(b.k=Math.min(1,b.k+.09)):1;b.x+=b.vx*kk;b.y+=b.vy*kk;if(b.sc)b.y+=TO_SC}if(b.g)b.vy+=b.g}if(b.ln){if(toSeg(b))hit()}else{const dx=b.x-P.x,dy=b.y-P.y,d2=dx*dx+dy*dy;if(d2<31.36*hbS*hbS)hit();}}
eb=eb.filter(b=>{const m=10+(b.ln||0);return b.x>-m&&b.x<W+m&&b.y>-m&&b.y<H+m});
if(stg===2)s2upd();
for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.l--}fx=fx.filter(f=>f.l>0)}
const BC=['#ff4d6d','#4dd2ff','#ffe14d','#c8763a','#3a5bff'],BC1=['#fff3dc','#ffb42e','#ffc83d','#ff9a2e','#fff3dc'];
let HE=null,hc={},_bg=null;
function updHud(){if(!HE){HE={};for(const k of['hSc','hMn','hMb','hPw','hPb','hSp','hSb','hSoR','hSoB','hSo','hSoI'])HE[k]=document.getElementById(k)}
const m=P?P.mana:100,s=P?score:0;
if(hc.s!==s){hc.s=s;HE.hSc.textContent=s}
const mx=P?P.mx:100,so=P?P.soul:15,jn=CH===2;

if(hc.m!==m||hc.mx!==mx){hc.m=m;hc.mx=mx;HE.hMn.textContent=Math.ceil(m);HE.hMb.style.width=(m/mx*100)+'%';HE.hMb.parentNode.classList.toggle('low',m<20)}
if(hc.jn!==jn){hc.jn=jn;HE.hSoR.style.display=HE.hSoB.style.display=jn?'':'none'}
if(jn&&hc.so!==so){hc.so=so;HE.hSo.textContent=so>=30?'MAX':(Number.isInteger(so)?so:so.toFixed(1));HE.hSoI.style.width=(so/30*100)+'%';HE.hSoB.classList.toggle('max',so>=30)}
const bo=jn?so<13:m<15;if(hc.bo!==bo){hc.bo=bo;bEl.bomb.style.opacity=bo?.4:1}
if(hc.p!==lvP){hc.p=lvP;HE.hPw.textContent=lvP>=100?'MAX':lvP;HE.hPb.style.width=lvP+'%';HE.hPb.parentNode.classList.toggle('max',lvP>=100)}
if(hc.v!==lvS){hc.v=lvS;HE.hSp.textContent=lvS>=100?'MAX':lvS;HE.hSb.style.width=lvS+'%';HE.hSb.parentNode.classList.toggle('max',lvS>=100)}}
function draw(){
ctx.setTransform(LS,0,0,LS,0,0);
if(stg===4)drawBGT();else if(stg===3&&BG3F.complete&&BG3F.naturalWidth)drawBG3();else if(stg===2&&BG2.complete&&BG2.naturalWidth){const o=Math.floor((t||0)*BG_SPEED)%H;{const q=pc(BG2,W,H);ctx.drawImage(q,0,o-H);ctx.drawImage(q,0,o)}}else if(BGI.complete&&BGI.naturalWidth){const o=Math.floor((t||0)*BG_SPEED)%H;ctx.drawImage(BGI,0,o-H);ctx.drawImage(BGI,0,o)}else{
if(!_bg){_bg=ctx.createLinearGradient(0,0,0,H);_bg.addColorStop(0,'#0b1030');_bg.addColorStop(1,'#1d1245')}ctx.fillStyle=_bg;ctx.fillRect(0,0,W,H);
ctx.fillStyle='#ffffff14';for(let i=0;i<30;i++){ctx.fillRect((i*97)%W,((i*53+t*(1+i%3))%H),2,6+i%4*3)}}
ctx.fillStyle='rgba(0,0,0,'+(stg>=2?.12:BG_DARK)+')';ctx.fillRect(0,0,W,H);
if(state==='title'||!P)return;
if(stg===2)drawS2g();

if(stg===2){for(const e of en){const im=ES2[e.ek];if(!im||!im.complete)continue;const s=e.ty?56:36;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.ek==='earth'?0:Math.sin(t/(e.ek==='fire'?9:18)+(e.ph||0))*(e.ek==='fire'?.14:.15));ctx.drawImage(im,-s/2,-s/2,s,s);ctx.restore()}}
else if(stg===4){toDrawMk();for(const e of en)toDrawE(e)}else if(stg===3){for(const e of en)e.ek==='bomber'?drawBomber(e):e.ek==='witch'?drawWitch(e):drawArcher(e)}
else if(LF_S.complete&&LF_S.naturalWidth&&LF_B.complete&&LF_B.naturalWidth){for(const e of en){const im=e.ty?LF_B:LF_S,s=e.ty?52:36,hh=s*im.naturalHeight/im.naturalWidth;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.sin(t/18+(e.ph||0))*.18);ctx.drawImage(im,-s/2,-hh/2,s,hh);ctx.restore()}}
else for(const e of en){ctx.fillStyle=e.ty?'#b06cff':'#6cffb0';ctx.beginPath();ctx.arc(e.x,e.y,e.ty?13:10,0,7);ctx.fill()}
for(const f of lf){if(EMJ.complete&&EMJ.naturalWidth){const sz=68,hh=sz*EMJ.naturalHeight/EMJ.naturalWidth;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.t/70+f.ph);ctx.drawImage(EMJ,-sz/2,-hh/2,sz,hh);ctx.restore()}}
ctx.lineCap='butt';for(const l of lz){const ex=l.x+Math.cos(l.a)*900,ey=l.y+Math.sin(l.a)*900;
if(l.t<l.tel){ctx.globalAlpha=.3+((l.t>l.tel-14&&(l.t>>1)&1)?.35:0);ctx.strokeStyle='#ffe14d';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(ex,ey);ctx.stroke()}
else{const f=Math.max(0,Math.min(1,(l.t-l.tel)/6,(l.tel+l.on-l.t)/8));ctx.globalAlpha=.4*f;ctx.strokeStyle='#ffc400';ctx.lineWidth=l.w+9;ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(ex,ey);ctx.stroke();
ctx.globalAlpha=1;ctx.strokeStyle='#fffbd0';ctx.lineWidth=l.w*f;ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(ex,ey);ctx.stroke()}ctx.globalAlpha=1}
let BI=stg===3?HAMIN:stg===2?B2P[0]:BOSS1I,SC=0;if(bs&&(stg===2||stg===3)){const PS=stg===3?B3P:B2P,want=(stg===2&&spellOf(bs))?3:bs.vx<-.35?1:bs.vx>.35?2:0;if(bs.pz==null){bs.pz=want;bs.pc=0}else if(want!==bs.pz&&(want===3||bs.pz===3)){bs.pz=want;bs.pc=0}else if(want!==bs.pz){if(++bs.pc>=5){bs.pz=want;bs.pc=0}}else bs.pc=0;BI=PS[bs.pz];if(!(BI.complete&&BI.naturalWidth))BI=PS[0];if(BI.complete&&BI.naturalWidth)SC=stg===3?70/341:68/260;else BI=stg===3?HAMIN:BOSS1I}else if(stg!==2&&stg!==3&&bs){const sp0=spellOf(bs),pi=sp0?(bs.vx<-.35?4:bs.vx>.35?5:3):bs.vx<-.35?1:bs.vx>.35?2:0;if(BOSS1P[pi].complete&&BOSS1P[pi].naturalWidth)BI=BOSS1P[pi]}
if(bs&&BI.complete&&BI.naturalWidth){const h=SC?BI.naturalHeight*SC:stg===3?70:stg===2?68:BI===BOSS1I?62:64.5,w=h*BI.naturalWidth/BI.naturalHeight,spl=spellOf(bs);
if(stg===3){ctx.save();if(spl){ctx.globalAlpha=.2+.1*Math.sin(t/6);ctx.fillStyle='#ff6a8a';ctx.beginPath();ctx.arc(bs.x,bs.y,34+3*Math.sin(t/5),0,6.2832);ctx.fill();ctx.globalAlpha=1}ctx.translate(bs.x,bs.y);ctx.rotate(SC?0:Math.max(-.12,Math.min(.12,(bs.vx||0)*.05)));ctx.drawImage(BI,-w/2,-h/2,w,h);ctx.restore()}else ctx.drawImage(BI,bs.x-w/2,bs.y-h/2-(SC&&stg===2?5:0),w,h);
ctx.fillStyle='#00000088';ctx.fillRect(20,8,W-40,7);ctx.fillStyle=spl?'#ffd23d':'#ff7a3d';ctx.fillRect(21,9,Math.max(0,(W-42)*bs.hp/bs.max),5);
ctx.save();ctx.textAlign='center';ctx.font='bold 12px sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#000000cc';ctx.fillStyle='#fff';{const bn=stg===3?'Hamin':stg===2?'Xeno':'terruui';ctx.strokeText(bn,W/2,28);ctx.fillText(bn,W/2,28)}ctx.restore();
if(bs.ph===2){for(let i=0;i<(stg===2||stg===3?3:1);i++){if(i<bs.sd)continue;const cx=28+i*18,cy=26,act=spl&&i===bs.sd;ctx.beginPath();for(let k=0;k<10;k++){const rr=k&1?3.1:7,an=-Math.PI/2+k*Math.PI/5;ctx.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr)}ctx.closePath();
if(act){ctx.shadowColor='#ffe14d';ctx.shadowBlur=ST.low?0:(9+4*Math.sin(t/7));ctx.fillStyle='#ffe14d';ctx.fill();ctx.shadowBlur=0}else{ctx.strokeStyle='#ffe14dcc';ctx.lineWidth=1.3;ctx.stroke()}}}
if(bs.on&&!bs.lv){const rem=bs.ph===1?(stg===3?Math.max(0,Math.ceil(S3_E1-gt)):stg===2?Math.max(0,Math.ceil(T2_END1-gt)):Math.max(0,Math.ceil(T_B1_END-gt))):Math.max(0,Math.ceil((bs.lim-bs.pt)/60));ctx.textAlign='right';ctx.font='bold 18px sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#000000aa';ctx.strokeText(rem,W-18,36);ctx.fillStyle=rem<=10?'#ff5a5a':'#fff';ctx.fillText(rem,W-18,36)}}
if(((stg===1&&((gt>=T_B1-3&&gt<T_B1)||(gt>=T_B2-3&&gt<T_B2)))||(stg===2&&((gt>=T2_B1-3&&gt<T2_B1)||(gt>=T2_B2-3&&gt<T2_B2)))||(stg===3&&s3warn()))&&(t>>3)%2){ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 22px sans-serif';ctx.fillText('WARNING',W/2,H/2-40)}
if(clr){ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 26px sans-serif';ctx.fillText('STAGE '+stg+' CLEAR',W/2,H/2)}
if(s2bn>0){ctx.globalAlpha=Math.max(0,Math.min(1,s2bn/30,(150-s2bn)/20));ctx.textAlign='center';ctx.font='bold 30px sans-serif';ctx.lineWidth=4;ctx.strokeStyle='#000b';ctx.fillStyle='#fff';ctx.strokeText('STAGE 2',W/2,H/2-60);ctx.fillText('STAGE 2',W/2,H/2-60);ctx.globalAlpha=1}
if(stg===2)drawS2f();
if(items.length&&state==='play'){ctx.save();ctx.globalAlpha=.28;ctx.setLineDash([6,6]);ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,AC_Y);ctx.lineTo(W,AC_Y);ctx.stroke();ctx.restore()}
for(const it of items){if(it.k==='st'){toStar(it.x,it.y);continue}const im=ITI[it.k];if(im&&im.complete&&im.naturalWidth){const hh=ITH[it.k],ww=hh*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,it.x-ww/2,it.y-hh/2,ww,hh)}else{ctx.fillStyle=it.k==='p'?'#ff5a5a':it.k==='s'?'#4dd2ff':'#3ddc6b';ctx.beginPath();ctx.arc(it.x,it.y,8,0,7);ctx.fill()}}
ctx.lineCap='round';for(const q of tr){const dx=(q.x1-q.x0)/q.D,dy=(q.y1-q.y0)/q.D,hd=Math.min(q.D,(q.a+1)*110),td=Math.max(0,Math.min(q.D,(q.a+1)*110-36));
ctx.beginPath();ctx.moveTo(q.x0+dx*td,q.y0+dy*td);ctx.lineTo(q.x0+dx*hd,q.y0+dy*hd);ctx.strokeStyle=CH===2?'#2fe6d066':'#ffa83066';ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle=CH===2?'#d8fffb':'#fff6c8';ctx.lineWidth=1.6;ctx.stroke()}
if(CH===1&&P&&state==='play'){const sx=P.x,sy=P.y-10,ey=Math.max(12,sy-AX_R);ctx.save();ctx.globalAlpha=axH>0?1:.35;ctx.setLineDash([3,6]);ctx.lineWidth=1.5;ctx.strokeStyle='#ffffff88';ctx.beginPath();ctx.moveTo(sx,sy-8);ctx.lineTo(sx,ey+9);ctx.stroke();ctx.setLineDash([]);
ctx.lineWidth=2.2;ctx.strokeStyle='#ff4a3d';ctx.beginPath();ctx.arc(sx,ey,7,0,7);ctx.moveTo(sx-13,ey);ctx.lineTo(sx-4,ey);ctx.moveTo(sx+4,ey);ctx.lineTo(sx+13,ey);ctx.moveTo(sx,ey-13);ctx.lineTo(sx,ey-4);ctx.moveTo(sx,ey+4);ctx.lineTo(sx,ey+13);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sx,ey,1.6,0,7);ctx.fill();ctx.restore()}
if(CH===1)for(const a of axs)drawAxe(a.x,a.y,a.rot,1,1);
if(P.mf>0){ctx.fillStyle=CH===2?'#7dffe6':'#ffe9a0';ctx.beginPath();ctx.moveTo(P.x-4,P.y-20);ctx.lineTo(P.x,P.y-36-Math.random()*6);ctx.lineTo(P.x+4,P.y-20);ctx.fill()}
if(stg===4)toDrawB();for(let c=0;c<(stg===4?0:5);c++){let n=0;ctx.fillStyle=(stg===1&&bs?BC1:BC)[c];ctx.beginPath();for(const b of eb)if(b.c===c){ctx.moveTo(b.x+5,b.y);ctx.arc(b.x,b.y,5,0,6.2832);n++}if(n)ctx.fill()}
if(eb.length&&stg!==4){ctx.fillStyle='#fff';ctx.beginPath();for(const b of eb){if(b.ar)continue;ctx.moveTo(b.x+2.6,b.y);ctx.arc(b.x,b.y,2.6,0,6.2832)}ctx.fill();for(const b of eb)if(b.ar)drawArrowB(b)}
if(stg===3)drawS3hud();else if(stg===4)toDrawHud();
for(const f of fx){ctx.globalAlpha=f.l/25;ctx.fillStyle=f.c;ctx.fillRect(f.x,f.y,3,3)}ctx.globalAlpha=1;
if(bombT>0){const r=(110-bombT)*5;ctx.lineWidth=6;for(let i=0;i<3;i++){ctx.strokeStyle=['#ff4d6d','#ffe14d','#4dd2ff'][i];ctx.globalAlpha=bombT/110;ctx.beginPath();ctx.arc(P.x,P.y,Math.max(0,r-i*18),0,7);ctx.stroke()}ctx.globalAlpha=1}
if(P)drawUp();if(!(P.inv>0&&(t>>2)%2))drawChar(ctx,CH,P.x,P.y,P.ln>.5?1:P.ln<-.5?2:0,CH===1&&axH>0);

if(dying>0){const f=dying/DB_FRAMES;ctx.strokeStyle='#ff3b3b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,14+26*f,0,7);ctx.stroke();
ctx.globalAlpha=.1+.1*((t>>2)%2);ctx.fillStyle='#f00';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
ctx.fillStyle='#ffffff40';ctx.fillRect(W/2-60,H/2-50,120,5);ctx.fillStyle='#ff4d4d';ctx.fillRect(W/2-60,H/2-50,120*f,5)}
if(K.slow&&HBR.complete&&HBR.naturalWidth){const hh=HB_H*hbS,ww=hh*0.45333,dx=P.x-0.4941*ww,dy=P.y-0.4248*hh;ctx.save();ctx.globalAlpha=HB_A;ctx.drawImage(HBK,dx,dy,ww,hh);ctx.restore();ctx.drawImage(HBR,dx,dy,ww,hh)}
if(CH===1)axPips();else{const L=P.x>W-70,ax=L?P.x-24:P.x+24;ctx.textAlign=L?'right':'left';ctx.font='bold 11px sans-serif';if(rl>0){const bx=L?ax-36:ax;ctx.fillStyle='#ff5a5a';ctx.fillText('NẠP ĐẠN',ax,P.y);ctx.fillStyle='#ffffff40';ctx.fillRect(bx,P.y+4,36,3);ctx.fillStyle='#ff5a5a';ctx.fillRect(bx,P.y+4,36*(1-rl/rlM),3)}else{ctx.fillStyle=ammo<=10?'#ffd24d':'#fff';ctx.fillText(ammo+'/'+MAG,ax,P.y)}}
if(CH!==1){const nx=P.x+drOff,rg=Math.max(3,spread()),cx=Math.max(rg+4,Math.min(W-rg-4,nx));ctx.strokeStyle='#ff2a2a';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-rg,RY-8);ctx.lineTo(cx-rg,RY+8);ctx.moveTo(cx+rg,RY-8);ctx.lineTo(cx+rg,RY+8);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(cx-1,RY-1,2,2)}

}
let last=0,acc=0,fN=0,fT=0,lDraw=0;const PM=matchMedia('(orientation:portrait)');
function loop(ts){acc+=Math.min(50,ts-last);last=ts;if(!fT)fT=ts;if(ts-fT>=500){if(ST.fps){const f=Math.round(fN*1000/(ts-fT));fpsE.textContent='FPS '+f;fpsE.style.color=f<30?'#f55':f<50?'#fb3':'#6f6'}fN=0;fT=ts}const showP=state==='play'&&!PM.matches;if(showP!==pbShown){pbShown=showP;pauseB.style.display=showP?'flex':'none'}stgSync(state==='play'&&!PM.matches&&!document.hidden&&!paused);let n=0;while(acc>=16.67){if(state==='play'&&!PM.matches&&!paused){step();n++}acc-=16.67}if(ST.low&&fx&&fx.length>40)fx.splice(0,fx.length-40);if((n||state!=='play')&&(ST.cap!==30||ts-lDraw>=30)){draw();fN++;lDraw=ts}updHud();requestAnimationFrame(loop)}
requestAnimationFrame(ts=>{last=ts;loop(ts)});
const $=id=>document.getElementById(id),menu=$('menu'),playB=$('play'),muteB=$('mute'),scE=$('sc'),loadE=$('load'),tapE=$('tap');
let stage='load';
const MUS_F=1.38,MUS_L=66.20835,MUS_B64='assets/sounds/menu.mp3';
const sfx=(()=>{let ctx=null,buf=null,jbuf=null,rbuf=null,out=null,ok=false,mg=null,gv=1,xv=1;
const B64='assets/sounds/sfx_shot.mp3';
const R64='assets/sounds/sfx_reload.mp3';
const J64='assets/sounds/sfx_shot_jin.mp3';
const dec=async s=>{const u=new Uint8Array(await(await fetch(s)).arrayBuffer());
return await new Promise((res,rej)=>{const p=ctx.decodeAudioData(u.buffer,res,rej);if(p&&p.catch)p.catch(rej)})};
function prep(b,off,len,fadeS){const sr=b.sampleRate,o0=Math.round(off*sr),n=Math.min(b.length-o0,Math.round(len*sr)),fd=Math.round(fadeS*sr),r=ctx.createBuffer(b.numberOfChannels,n,sr);let pk=0;
for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(d[o0+i]))}
const k=pk>0?.9/pk:1;
for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c),o=r.getChannelData(c);for(let i=0;i<n;i++){let v=d[o0+i]*k;if(i>n-fd)v*=(n-i)/fd;o[i]=v}}return r}
async function load(){try{const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();
buf=prep(await dec(B64),.065,.45,.08);rbuf=prep(await dec(R64),0,2,.04);try{jbuf=prep(await dec(J64),0,.45,.08)}catch(e){jbuf=null}
out=ctx.createDynamicsCompressor();const g=ctx.createGain();g.gain.value=.5;mg=g;out.connect(g);g.connect(ctx.destination);ok=true}catch(e){ok=false}return ok}
function resume(){try{if(ctx&&ctx.state==='suspended')ctx.resume()}catch(e){}}
function play(b,vol,rate,k){const m=k?xv:gv;if(!ok||m<=0)return;resume();try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=vol*m;s.connect(g);g.connect(out);s.start()}catch(e){}}
function shot(){play(buf,1,.97+Math.random()*.06)}
function shotJ(){play(jbuf||buf,1,.97+Math.random()*.06)}
function reload(){play(rbuf,.9,1,1)}
function swing(){play(buf,.8,.5+Math.random()*.06)}
return{load,isOk(){return ok},resume,shot,shotJ,reload,swing,mix(g,x){gv=g;xv=x},vis(v){if(!ctx)return;try{v?ctx.resume():ctx.suspend()}catch(e){}}}})();
const mus=(()=>{let ctx=null,loop=null,src=null,gain=null,on=true,ok=false,mv=1;
const wait=()=>new Promise(r=>setTimeout(r,40));
async function load(prog){try{const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();
const u=new Uint8Array(await(await fetch(MUS_B64)).arrayBuffer());prog(.25);await wait();
const b=await new Promise((res,rej)=>{const p=ctx.decodeAudioData(u.buffer,res,rej);if(p&&p.catch)p.catch(rej)});prog(.7);await wait();
const sr=b.sampleRate,Fs=Math.round(MUS_F*sr),Ls=Math.round(MUS_L*sr);loop=ctx.createBuffer(b.numberOfChannels,Ls,sr);
for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c),o=loop.getChannelData(c),m=d.length;for(let i=0;i<Ls;i++)o[i]=d[Fs+i]||0;
for(let i=0;i<Fs;i++){const t=i/Fs,j=Ls+i;o[Ls-Fs+i]=(j<m?d[j]:0)*Math.cos(t*Math.PI/2)+d[i]*Math.sin(t*Math.PI/2)}}
prog(.9);ok=true}catch(e){ok=false}return ok}
function start(){if(!ok||!on||src||state==='play')return;try{if(ctx.state==='suspended')ctx.resume();gain=ctx.createGain();gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.7*mv,ctx.currentTime+1);src=ctx.createBufferSource();src.buffer=loop;src.loop=true;src.connect(gain);gain.connect(ctx.destination);src.start()}catch(e){src=null}}
function stop(){if(!src)return;const s=src,g=gain;src=null;try{g.gain.cancelScheduledValues(ctx.currentTime);g.gain.setValueAtTime(g.gain.value,ctx.currentTime);g.gain.linearRampToValueAtTime(0,ctx.currentTime+.5)}catch(e){}setTimeout(()=>{try{s.stop()}catch(e){}},600)}
return{isOn(){return on},isOk(){return ok},load,start,stop,setVol(v){mv=v;if(typeof stgVol==='function')stgVol(v);if(gain&&src){try{gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setValueAtTime(.7*mv,ctx.currentTime)}catch(e){}}},toggle(){on=!on;if(!on)stop();else if(stage==='menu')start();return on},vis(v){if(!ctx)return;try{v?ctx.resume():ctx.suspend()}catch(e){}}}})();
let audRetry=0;
tapE.addEventListener('click',()=>{if(stage!=='tap')return;sfx.resume();stage='menu';tapE.style.display='none';menu.style.display='flex';if(audRetry){audRetry=0;if(!sfx.isOk())sfx.load();if(!mus.isOk())mus.load(()=>{}).then(()=>{if(stage==='menu')mus.start()})}mus.start()});
playB.addEventListener('click',()=>{sfx.resume();try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}openMsel()});
muteB.addEventListener('click',()=>{muteB.classList.toggle('off',!mus.toggle())});
document.addEventListener('visibilitychange',()=>{mus.vis(!document.hidden);sfx.vis(!document.hidden);if(document.hidden&&typeof stgSync==='function')stgSync(false)});
const LK='dk_layout',EL={dpad:$('dpad'),bomb:bEl.bomb,slow:bEl.slow,shoot:bEl.shoot,game:$('g')},edbar=$('edbar'),edPct=$('edPct');
let LY={},editing=false,drag=null,sel='dpad';
try{LY=JSON.parse(localStorage.getItem(LK))||{}}catch(e){LY={}}
function setT(k,x,y,s){const e=EL[k].style;e.translate=(x||y)?x+'px '+y+'px':'';e.scale=(s&&s!==1)?s:''}
function get(k){const v=LY[k]||[0,0,1];return[v[0]*innerWidth,v[1]*innerHeight,v[2]||1]}
function place(k,x,y,s){setT(k,x,y,s);const r=EL[k].getBoundingClientRect();
x+=r.left<0?-r.left:(r.right>innerWidth?innerWidth-r.right:0);y+=r.top<0?-r.top:(r.bottom>innerHeight?innerHeight-r.bottom:0);
setT(k,x,y,s);LY[k]=[x/innerWidth,y/innerHeight,s]}
function applyLY(){RC.clear();for(const k in EL){const[x,y,s]=get(k);setT(k,x,y,s)}}
function saveLY(){try{localStorage.setItem(LK,JSON.stringify(LY))}catch(e){}}
function updSel(){for(const k in EL)EL[k].classList.toggle('sel',editing&&k===sel);edPct.textContent=Math.round(get(sel)[2]*100)+'%'}
applyLY();addEventListener('resize',applyLY);addEventListener('orientationchange',()=>setTimeout(applyLY,200));
let fitK='';
function fitGame(force){const w=innerWidth,h=innerHeight;if(!w||!h)return;const key=w+'x'+h;if(!force&&key===fitK)return;fitK=key;
const vm=Math.min(w,h)/100,b=1.2*vm,m=2*vm;let cw,ch;
if(w>=h){ch=h-2*m-2.4*vm-2*b;cw=ch*W/H;const mx=w*.62-2*b;if(cw>mx){cw=mx;ch=cw*H/W}}
else{cw=w-2*m-2*b;ch=cw*H/W;const mh=h-50*vm-2*b;if(ch>mh){ch=mh;cw=ch*W/H}}
const r=document.documentElement.style;r.setProperty('--gw',cw.toFixed(2)+'px');r.setProperty('--gh',ch.toFixed(2)+'px');r.setProperty('--vw',w+'px');r.setProperty('--vh',h+'px');
RC.clear();applyLY()}
function fitSoon(){fitGame();for(const ms of [60,200,500,1000,2000])setTimeout(fitGame,ms)}
fitGame(true);
addEventListener('resize',fitSoon);addEventListener('orientationchange',fitSoon);addEventListener('pageshow',fitSoon);addEventListener('focus',fitSoon);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fitSoon()});document.addEventListener('fullscreenchange',fitSoon);
if(window.visualViewport)visualViewport.addEventListener('resize',fitSoon);
if(window.ResizeObserver)new ResizeObserver(()=>fitGame()).observe(document.documentElement);
setInterval(fitGame,700);
function keyOf(t){if(!t.closest)return null;const b=t.closest('.b');if(b)return b.dataset.k;if(t.closest('#dpad'))return 'dpad';return t.closest('#g')?'game':null}
document.addEventListener('pointerdown',e=>{if(!editing||drag)return;const k=keyOf(e.target);if(!k)return;e.stopPropagation();e.preventDefault();
sel=k;updSel();const[ox,oy]=get(k);drag={k,id:e.pointerId,sx:e.clientX,sy:e.clientY,ox,oy}},true);
document.addEventListener('pointermove',e=>{if(!editing||!drag||e.pointerId!==drag.id)return;
place(drag.k,drag.ox+e.clientX-drag.sx,drag.oy+e.clientY-drag.sy,get(drag.k)[2])},true);
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,e=>{if(drag&&e.pointerId===drag.id){drag=null;saveLY()}},true));
function zoom(d){const[x,y,s]=get(sel);place(sel,x,y,Math.max(.5,Math.min(2,Math.round((s+d)*100)/100)));saveLY();updSel()}
function editOn(){editing=true;document.body.classList.add('ed');edbar.style.display='flex';updSel()}
function editOff(){RC.clear();editing=false;drag=null;document.body.classList.remove('ed');edbar.style.display='none';updSel();saveLY()}
const SK='dk_set',ST={vm:.5,vx:.5,vg:.5,vu:.5,fps:false,joy:false,sens:.5,cap:60,low:false},setE=$('set'),fpsE=$('fps');
try{Object.assign(ST,JSON.parse(localStorage.getItem(SK))||{})}catch(e){}
delete ST.rec;if(ST.cap!==30)ST.cap=60;if(ST.keys)Object.assign(KBM,ST.keys);for(const k of['n1','n2','n3','n4'])delete KBM[k];if(ST.play)Object.assign(KPLAY,ST.play);let LS=1;
const saveST=()=>{try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e){}};
const mixL=p=>p<=1?p:1+Math.log2(p)*.2,mixV=(a,b)=>mixL(4*a*b);
function applyVol(){mus.setVol(mixV(ST.vm,ST.vu));sfx.mix(mixV(ST.vm,ST.vg),mixV(ST.vm,ST.vx))}
const KN={up:'Lên',down:'Xuống',left:'Trái',right:'Phải',shoot:'Bắn',bomb:'Bomb',slow:'Đi chậm',pause:'Tạm dừng'};
const AR={ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',ShiftLeft:'Shift',Space:'Space'},kname=c=>AR[c]||c.replace(/^(Key|Digit)/,'').replace(/(Left|Right)$/,x=>x==='Left'?' trái':' phải');
const kbSec=$('kbSec');
function kbDraw(){const kn=a=>'<b>'+kname(KBM[a])+'</b>';kbSec.innerHTML='<h3>PHÍM</h3>'+Object.keys(KN).map(a=>'<div class="kr"><span>'+KN[a]+'</span><button class="kb'+(kbCap&&kbCap.a===a?' cap':'')+'" data-a="'+a+'">'+(kbCap&&kbCap.a===a?'Nhấn phím…':kname(KBM[a]))+'</button></div>').join('')+'<h3>TỔ HỢP</h3><div class="hint">Bắn + đi chậm: giữ '+kn('shoot')+' + '+kn('slow')+' · Chéo: '+kn('up')+' + '+kn('left')+' · Bomb thoát chết: '+kn('bomb')+'</div><h3>CÁCH CHƠI</h3><div class="kr fl"><span>Bắn</span><button class="kb" data-t="tgS">'+(KPLAY.tgS?'Bật/tắt':'Giữ phím')+'</button></div><div class="kr fl"><span>Đi chậm</span><button class="kb" data-t="tgW">'+(KPLAY.tgW?'Bật/tắt':'Giữ phím')+'</button></div><div class="kr fl"><span></span><button class="kb" data-r="1">Đặt lại phím</button></div>'}
function kbSave(){ST.keys={...KBM};ST.play={...KPLAY};saveST()}
kbSec.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.t){KPLAY[b.dataset.t]=KPLAY[b.dataset.t]?0:1;K.shoot=K.slow=0;kbSave();kbDraw();return}
if(b.dataset.r){Object.assign(KBM,KBD);kbSave();kbDraw();return}
const a=b.dataset.a;kbCap=Object.assign(ev=>{if(ev.key==='Escape'){kbCap=null;kbDraw();return}const c=kcode(ev),o=Object.keys(KBM).find(k=>KBM[k]===c);if(o&&o!==a)KBM[o]=KBM[a];KBM[a]=c;kbCap=null;kbSave();kbDraw()},{a});kbDraw()});
const isPC=()=>ST.pcm===undefined?ISPC:!!ST.pcm;
function applyCtl(){const pc=isPC();document.body.classList.toggle('pc',pc);document.body.classList.toggle('joy',!!ST.joy);K.shoot=K.slow=0;if(pc)kbDraw();else kbSec.innerHTML='';if(typeof fitSoon==='function')fitSoon()}
function applyLow(){const ls=ST.low?.75:1;if(LS!==ls){LS=ls;cv.width=Math.round(W*ls);cv.height=Math.round(H*ls)}document.body.classList.toggle('low',!!ST.low);ckDraw()}
function slider(id,pc,init,cb,end){const el=$(id),fi=el.children[0],th=el.children[1],lab=$(pc);let on=false;
const show=v=>{fi.style.width=v*100+'%';th.style.left=v*100+'%';lab.textContent=Math.round(v*100)+'%'};
const val=e=>{const r=el.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))};
show(init);
el.addEventListener('pointerdown',e=>{on=true;el.setPointerCapture(e.pointerId);const v=val(e);show(v);cb(v);e.preventDefault()});
el.addEventListener('pointermove',e=>{if(!on)return;const v=val(e);show(v);cb(v)});
['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,()=>{if(on){on=false;end()}}))}

const ckPc=$('ckPc'),ckL=$('ckLow'),ckJ=$('ckJoy'),ckD=$('ckDp'),ck60=$('ck60'),ck30=$('ck30'),ckF=$('ckFps');
function ckDraw(){ckJ.classList.toggle('on',!!ST.joy);ckD.classList.toggle('on',!ST.joy);ck60.classList.toggle('on',ST.cap!==30);ck30.classList.toggle('on',ST.cap===30);ckF.classList.toggle('on',!!ST.fps);ckPc.classList.toggle('on',isPC());ckL.classList.toggle('on',!!ST.low)}
function applyFps(){fpsE.style.display=ST.fps?'block':'none';document.body.classList.toggle('fpsOn',!!ST.fps);ckDraw()}
ckJ.addEventListener('click',()=>{ST.joy=true;dpEnd();document.body.classList.add('joy');ckDraw();saveST()});
ckD.addEventListener('click',()=>{ST.joy=false;dpEnd();document.body.classList.remove('joy');ckDraw();saveST()});
ck60.addEventListener('click',()=>{ST.cap=60;ckDraw();saveST()});
ck30.addEventListener('click',()=>{ST.cap=30;ckDraw();saveST()});
ckPc.addEventListener('click',()=>{ST.pcm=!isPC();dpEnd();applyCtl();ckDraw();saveST()});
ckL.addEventListener('click',()=>{ST.low=!ST.low;applyLow();saveST()});
ckF.addEventListener('click',()=>{ST.fps=!ST.fps;applyFps();saveST()});
slider('slN','pcN',ST.sens,v=>{ST.sens=v},saveST);
slider('slA','pcA',ST.vm,v=>{ST.vm=v;applyVol()},saveST);
slider('slX','pcX',ST.vx,v=>{ST.vx=v;applyVol()},()=>{saveST();sfx.resume();sfx.reload()});
slider('slG','pcG',ST.vg,v=>{ST.vg=v;applyVol()},()=>{saveST();sfx.resume();sfx.shot()});
slider('slM','pcM',ST.vu,v=>{ST.vu=v;applyVol()},saveST);
applyCtl();applyLow();applyFps();applyVol();
const stT=[...document.querySelectorAll('#stTabs button')],stP=[...document.querySelectorAll('#set .pg')];
function stTab(i){stT.forEach((b,j)=>b.classList.toggle('sel',j===i));stP.forEach((p,j)=>p.classList.toggle('sel',j===i))}
stT.forEach((b,i)=>b.addEventListener('click',()=>stTab(i)));

const cs=document.createElement('style');cs.textContent='#ver{position:fixed;left:max(1.2vw,env(safe-area-inset-left));bottom:1.2vh;right:auto;z-index:99999;display:flex;flex-direction:column;align-items:flex-start;line-height:1.05;pointer-events:none;user-select:none;-webkit-user-select:none;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;text-shadow:0 0 3px #000,0 0 6px #0008}#ver b{font-size:clamp(18px,4.6vh,32px);font-weight:900;font-style:normal;letter-spacing:.04em;color:#ff2a2a}#ver i{font-size:clamp(10px,2.4vh,15px);font-style:normal;font-weight:400;color:#fff;opacity:.75;letter-spacing:.03em}';document.head.appendChild(cs);
const openSet=()=>{stTab(0);setE.style.display='flex'},closeSet=()=>{setE.style.display='none'};
$('gear').addEventListener('click',openSet);
$('stDone').addEventListener('click',closeSet);

$('stEdit').addEventListener('click',()=>{closeSet();editOn()});
$('edDone').addEventListener('click',editOff);
$('edMinus').addEventListener('click',()=>zoom(-.1));
$('edPlus').addEventListener('click',()=>zoom(.1));
$('edReset').addEventListener('click',()=>{LY={};applyLY();saveLY();updSel()});
(async()=>{let pv=0;const set=v=>{if(v<pv)return;pv=v;$('bar').style.width=(v*100)+'%';$('pct').textContent=Math.round(v*100)+'%'};
const tmo=(p,ms)=>Promise.race([Promise.resolve(p).catch(()=>{}),new Promise(r=>setTimeout(r,ms))]);
let fin=false,wd=0;const finish=()=>{if(fin)return;fin=true;clearTimeout(wd);set(1);setTimeout(()=>{loadE.style.display='none';tapE.style.display='flex';stage='tap'},600)};
wd=setTimeout(finish,12000);
set(.05);await new Promise(r=>setTimeout(r,200));
const mp=mus.load(set).then(()=>{if(stage==='menu')mus.start()}),sp=sfx.load();
await tmo(Promise.all([mp,sp]),5000);
if(!mus.isOk()||!sfx.isOk())audRetry=1;
set(.92);
const imgs=[$('tlogo'),$('mlogo'),EMJ,...CHS.flatMap(c=>c.im.concat(c.ov||[])),HBK,HBR,AXI,$('cpH'),$('cpJ'),$('cpS')];
await tmo(Promise.all(imgs.map(i=>i&&i.decode?i.decode().catch(()=>{}):0)),2500);
finish()})();
const csel=$('csel'),cArt=$('cArt'),cNameE=$('cName'),cStE=[...document.querySelectorAll('#cStats .st')];
const CSTAT=[{n:'Hachi',a:_A('assets/images/full_hachi.png'),s:[1,2,2,1]},{n:'Sanyo',a:_A('assets/images/full_sanyo.png'),s:[3,1,3,3]},{n:'Jin',a:_A('assets/images/full_jin.png'),s:[2,3,1,2]}];
CSTAT.forEach(c=>{const i=new Image();i.src=c.a;c.im=i});
function cFocus(i){CH=i;const c=CSTAT[i];cNameE.textContent=c.n;if(cArt.getAttribute('src')!==c.a){cArt.src=c.a;cArt.classList.remove('in');void cArt.offsetWidth;cArt.classList.add('in')}
cStE.forEach((e,k)=>{const n=c.s[k];e.textContent='\u2B50'.repeat(n);e.setAttribute('aria-label',n+' sao')})}
function openCsel(){csel.style.display='flex';cFocus(CH)}
function closeCsel(){csel.style.display='none';openMsel()}
function goStart(){start()}
$('cPrev').addEventListener('click',()=>{sfx.resume();cFocus((CH+2)%3)});
$('cNext').addEventListener('click',()=>{sfx.resume();cFocus((CH+1)%3)});
$('cGo').addEventListener('click',()=>goStart());
$('cBack').addEventListener('click',closeCsel);
addEventListener('keydown',e=>{if(csel.style.display!=='flex')return;
if(e.key==='ArrowLeft'||e.key==='ArrowRight'){cFocus((CH+(e.key==='ArrowRight'?1:2))%3)}
else if(e.key==='Enter'){goStart()}
else if(e.key==='Escape'){closeCsel()}
else return;
e.stopImmediatePropagation();e.preventDefault()},true);
const msel=$('msel'),mCards=[...document.querySelectorAll('#mTabs .mt')],mPanes=[$('mpCamp'),$('mpTour')];let GM='camp',mCur=0;
function mcRec(){$('mcRec').innerHTML='<span>KỶ LỤC</span><b>'+(((PR.camp&&PR.camp.best)|0))+'</b>'}

function mcFocus(i){mCur=i;mCards.forEach((c,j)=>c.classList.toggle('sel',j===i));mPanes.forEach((p,j)=>p.style.display=j===i?'flex':'none');if(i===0)mcRec();else{toRec();tbEnter()}}
function openMsel(i){msel.style.display='flex';mcFocus(i==null?mCur:i)}
function closeMsel(){msel.style.display='none'}
function mcPick(){GM='camp';closeMsel();openCsel()}
function toPick(){GM='tour';closeMsel();openCsel()}
$('mtPlay').addEventListener('click',()=>{sfx.resume();toPick()});
mCards.forEach((c,i)=>c.addEventListener('click',()=>{sfx.resume();if(mCur===i&&i===0)mcPick();else if(mCur===i&&i===1)toPick();else mcFocus(i)}));
$('mpCamp').addEventListener('click',()=>{sfx.resume();mcPick()});
function mBackGo(){closeMsel()}
$('mBack').addEventListener('click',mBackGo);
addEventListener('keydown',e=>{if(msel.style.display!=='flex')return;
if(e.key==='Escape')mBackGo();

else if(e.key==='ArrowLeft'||e.key==='ArrowRight')mcFocus(1-mCur);
else if(e.key==='Enter'){if(mCur===0)mcPick();else{sfx.resume();toPick()}}
else return;
e.stopImmediatePropagation();e.preventDefault()},true);
const mItems=[$('setB'),$('play')];let mSel=1;
function mFocus(i){mSel=i;mItems.forEach((b,j)=>b.classList.toggle('sel',j===i))}
mItems.forEach((b,i)=>{b.addEventListener('pointerenter',()=>mFocus(i));b.addEventListener('pointerdown',()=>mFocus(i))});
$('setB').addEventListener('click',()=>{sfx.resume();openSet()});
addEventListener('keydown',e=>{if(stage!=='menu'||editing||state==='play'||menu.style.display==='none'||msel.style.display==='flex'||prof.style.display==='flex')return;
if(setE.style.display==='flex'){if(e.key==='Enter'||e.key==='Escape'){e.stopImmediatePropagation();closeSet()}return}
if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown')mFocus(1-mSel);
else if(e.key==='Enter'&&mSel===0){e.stopImmediatePropagation();openSet()}},true);


const AV_N=9;
const avSv=(b,bg)=>'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="'+bg+'"/>'+b+'</svg>');
const _rn='<path d="M12 2V38"/><path d="M12 12L4.5 5M12 12L19.5 5"/><path d="M12 14L19 19.5L12 25"/><path d="M12 25L19 30.5L12 36"/>';
const AVP=[_A('assets/images/portrait_hachi.jpg'),_A('assets/images/portrait_sanyo.jpg'),_A('assets/images/portrait_jin.jpg'),
avSv('<g fill="none" stroke="#111" stroke-width="4" stroke-linejoin="round"><path d="M50 8L63 24 50 40 37 24z"/><path d="M50 36L74 64 50 92 26 64z"/></g><path d="M50 36l5 4-5 5-5-5z" fill="#e63323"/><circle cx="50" cy="40" r="1.6" fill="#fff"/>','#f1f1f1'),
avSv('<g transform="translate(26 10) scale(2)" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+_rn+'</g>','#f1f1f1'),
avSv('<g transform="translate(26 10) scale(2)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+_rn+'</g>','#111'),
avSv('<g fill="none" stroke="#111" stroke-width="3.5" stroke-linejoin="round"><path d="M50 8L92 50 50 92 8 50z"/><path d="M50 24L76 50 50 76 24 50z"/></g><path d="M50 40L60 50 50 60 40 50z" fill="#e63323"/>','#f1f1f1'),
avSv('<circle cx="50" cy="50" r="32" fill="none" stroke="#fff" stroke-width="4"/><path d="M50 34L62 50 50 66 38 50z" fill="#e63323"/>','#111'),
avSv('<g fill="#fff" stroke="#111" stroke-width="3"><circle cx="50" cy="20" r="6"/><circle cx="71.2" cy="28.8" r="6"/><circle cx="80" cy="50" r="6"/><circle cx="71.2" cy="71.2" r="6"/><circle cx="50" cy="80" r="6"/><circle cx="28.8" cy="71.2" r="6"/><circle cx="20" cy="50" r="6"/><circle cx="28.8" cy="28.8" r="6"/></g><circle cx="50" cy="50" r="7" fill="#e63323"/>','#f1f1f1')];
function avOk(a){return typeof a==='string'&&(/^p\d{1,2}$/.test(a)&&!!AVP[+a.slice(1)]||a.length<30000&&/^c:data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(a))}
function avSrc(a,n){if(avOk(a))return a[0]==='p'?AVP[+a.slice(1)]:a.slice(2);let h=0;for(const ch of String(n||''))h=(h*31+ch.charCodeAt(0))|0;return AVP[3+Math.abs(h)%6]}
function avUpload(f){return new Promise(res=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{try{const m=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,96,96);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,96,96);URL.revokeObjectURL(u);res('c:'+c.toDataURL('image/jpeg',.82))}catch(e){res(null)}};im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}

const PK='dk_prof',PR={name:'',since:Date.now(),camp:{runs:0,best:0,stg:0},tour:{runs:0,best:0}};
try{const o=JSON.parse(localStorage.getItem(PK));if(o&&typeof o==='object')Object.assign(PR,o)}catch(e){}
for(const k of['on','bot','rw','rl','hist','elo','rg','sh','peak','pend'])delete PR[k];
PR.camp=PR.camp||{runs:0,best:0,stg:0};PR.tour=PR.tour||{runs:0,best:0};
try{localStorage.removeItem('dk_lo');localStorage.removeItem('dk_auth');indexedDB.deleteDatabase('dk_replay')}catch(e){}
if(!PR.name)PR.name='Player'+(1000+Math.floor(Math.random()*9000));
const saveP=()=>{try{localStorage.setItem(PK,JSON.stringify(PR))}catch(e){}if(accOn)accPush();if(menuReady)menuProf()};var accOn=0,menuReady=0;saveP();
const profName=()=>String(PR.name||'Player').slice(0,12);
function menuProf(){const n=$('mpfN'),a=$('mpfA');if(n)n.textContent=profName();if(a){const u=avSrc(PR.av,PR.name);if(a.getAttribute('src')!==u)a.src=u}}
menuReady=1;menuProf();
$('mpfB').addEventListener('click',()=>{sfx.resume();openProf()});
function profCamp(){PR.camp.runs++;PR.camp.best=Math.max(PR.camp.best|0,score|0);PR.camp.stg=Math.max(PR.camp.stg|0,stg|0);saveP()}
const prof=$('prof'),pfName=$('pfName'),pfNote=$('pfNote');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtN=n=>(n|0).toLocaleString('en-US');
function profDraw(){{const u=avSrc(PR.av,PR.name),i=$('pfAvI');if(i.getAttribute('src')!==u)i.src=u}
$('pfStat').innerHTML='<div class="pfT"><div class="pfC big"><small>Campaign</small><b>'+fmtN(PR.camp.best)+'</b></div><div class="pfC big"><small>Tournament</small><b>'+fmtN(PR.tour.best)+'</b></div></div>'}
function openProf(){prof.style.display='flex';pfName.value=profName();pfNote.textContent='';accUI();profDraw()}
function closeProf(){saveName(1);prof.style.display='none'}
function saveName(quiet){const v=pfName.value.replace(/\s+/g,' ').trim().slice(0,12);if(!v){pfName.value=profName();return}if(v!==PR.name){PR.name=v;saveP();if(!quiet){pfNote.textContent='Đã lưu tên: '+v;setTimeout(()=>{if(pfNote.textContent.startsWith('Đã lưu'))pfNote.textContent=''},1600)}}pfName.value=PR.name}

$('pfSave').addEventListener('click',()=>saveName(0));
pfName.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();saveName(0);pfName.blur()}else if(e.key==='Escape')closeProf()});
$('pfBack').addEventListener('click',closeProf);
addEventListener('keydown',e=>{if(prof.style.display!=='flex'||$('avp').style.display==='flex')return;if(e.key==='Escape'){closeProf();e.stopImmediatePropagation();e.preventDefault()}},true);

// ===== Tài khoản (Firebase Authentication + Firestore) =====
let AU=null,syncOK=0,pushT=0;
const fbOn=()=>window.FB&&window.FB.ok?window.FB:null;
const fbMsg=()=>window.FB&&window.FB.configured===false?'Firebase chưa được cấu hình (điền file firebase-config.js)':'Chưa tải được Firebase, kiểm tra mạng rồi thử lại';
const prScore=o=>((o.camp||{}).runs|0)+((o.tour||{}).runs|0);
const mx0=(a,b)=>Math.max(a|0,b|0);
async function accPull(){const F=fbOn();if(!F||!AU)return;const s=await F.getProfile();
 if(s&&typeof s==='object'&&Object.keys(s).length){for(const k of['on','bot','rw','rl','hist','elo','rg','sh','peak','pend'])delete s[k];
  const c=s.camp||{},t=s.tour||{},lc=PR.camp||{},lt=PR.tour||{};
  if(prScore(s)>=prScore(PR))Object.assign(PR,s);
  PR.camp={runs:mx0(c.runs,lc.runs),best:mx0(c.best,lc.best),stg:mx0(c.stg,lc.stg)};
  PR.tour={runs:mx0(t.runs,lt.runs),best:mx0(t.best,lt.best)}}
 syncOK=1;saveP()}
function accPush(){if(!AU||!syncOK)return;clearTimeout(pushT);pushT=setTimeout(accSend,1500)}
async function accSend(){const F=fbOn();if(!F||!AU)return;try{await F.setProfile(PR)}catch(e){}}
const acO=$('acc'),acE=$('acEmail'),acP=$('acPass'),acMsg=$('acMsg'),acBtns=[$('acGo'),$('acReg'),$('acGg'),$('acFg')];
const acErr=e=>{const c=String(e&&e.code||'');
 if(/invalid-email/.test(c))return'Email không hợp lệ';
 if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c))return'Sai email hoặc mật khẩu';
 if(/email-already/.test(c))return'Email này đã được đăng ký, hãy bấm Đăng nhập';
 if(/weak-password/.test(c))return'Mật khẩu cần ít nhất 6 ký tự';
 if(/too-many/.test(c))return'Thử quá nhiều lần, hãy chờ ít phút rồi thử lại';
 if(/network/.test(c))return'Không kết nối được máy chủ, kiểm tra mạng';
 if(/popup-closed|cancelled-popup/.test(c))return'';
 if(/operation-not-allowed/.test(c))return'Cách đăng nhập này chưa được bật trong Firebase Authentication';
 if(/unauthorized-domain/.test(c))return'Tên miền này chưa được thêm vào Firebase Authentication (Authorized domains)';
 return'Lỗi: '+(e&&e.message||'không rõ')};
function acMsgSet(t,ok){acMsg.textContent=t||'';acMsg.className=ok?'ok':''}
function accUI(){const b=$('acBox');if(!b)return;
 b.innerHTML=AU?'<div class="rl">TÀI KHOẢN</div><div class="acRow"><span class="acMail">'+esc(AU.email||'')+'</span><button class="rs" id="acOut">Đăng xuất</button></div><small class="acSm">Điểm Campaign và Tournament được lưu theo tài khoản</small>'
 :'<div class="rl">TÀI KHOẢN</div><div class="acRow"><button class="rs" id="acIn">Đăng nhập / Đăng ký</button></div><small class="acSm">Chưa đăng nhập: dữ liệu chỉ lưu trên máy này</small>';
 const i=$('acIn');if(i)i.onclick=accOpen;const o=$('acOut');if(o)o.onclick=accOut}
function accOpen(){acO.style.display='flex';acMsgSet('');acP.value='';acE.focus()}
function accClose(){acO.style.display='none'}
async function accRun(kind){const F=fbOn();
 if(!F){acMsgSet(fbMsg());return}
 const em=acE.value.trim().toLowerCase(),pw=acP.value;
 if(kind!=='google'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){acMsgSet('Email không hợp lệ');return}
 if((kind==='in'||kind==='reg')&&pw.length<6){acMsgSet('Mật khẩu cần ít nhất 6 ký tự');return}
 acBtns.forEach(b=>b.disabled=true);acMsgSet('Đang xử lý...',1);
 try{
  if(kind==='in')await F.signIn(em,pw);
  else if(kind==='reg')await F.signUp(em,pw);
  else if(kind==='google')await F.google();
  else{await F.reset(em);acMsgSet('Đã gửi email đặt lại mật khẩu tới '+em+'. Kiểm tra cả mục Spam.',1);acBtns.forEach(b=>b.disabled=false);return}
  acMsgSet('');accClose()}
 catch(e){acMsgSet(acErr(e))}
 acBtns.forEach(b=>b.disabled=false)}
async function accOut(){if(!confirm('Đăng xuất? Hồ sơ trên máy này sẽ được xoá (dữ liệu vẫn lưu trong tài khoản, đăng nhập lại để lấy về).'))return;
 const F=fbOn();clearTimeout(pushT);await accSend();try{if(F)await F.out()}catch(e){}
 AU=null;syncOK=0;
 const fresh={name:'Player'+(1000+Math.floor(Math.random()*9000)),since:Date.now(),camp:{runs:0,best:0,stg:0},tour:{runs:0,best:0}};
 for(const k of Object.keys(PR))delete PR[k];Object.assign(PR,fresh);saveP();accUI();profDraw();$('pfName').value=profName();tbRefresh()}
$('acGo').addEventListener('click',()=>accRun('in'));
$('acReg').addEventListener('click',()=>accRun('reg'));
$('acGg').addEventListener('click',()=>accRun('google'));
$('acFg').addEventListener('click',()=>accRun('reset'));
$('acBack').addEventListener('click',accClose);
for(const el of[acE,acP])el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();accRun('in')}else if(e.key==='Escape')accClose()});
accOn=1;accUI();
async function onAuth(u){AU=u?{uid:u.uid,email:u.email||''}:null;syncOK=0;accUI();
 if(AU){try{await accPull()}catch(e){syncOK=1}profDraw();$('pfName').value=profName()}
 tbRefresh()}
let fbBound=0;
function fbInit(){const F=fbOn();if(!F||fbBound)return;fbBound=1;F.onUser(onAuth)}
addEventListener('fb-ready',()=>{fbInit();tbRefresh()});
if(window.FB&&window.FB.ready)fbInit();


const avpE=$('avp'),avMsg=$('avMsg');
function avDraw(){const cur=PR.av,cu=typeof cur==='string'&&cur[0]==='c'&&avOk(cur);let h='';
if(cu)h+='<button class="sel" data-v="'+'keep'+'"><img class="av" src="'+cur.slice(2)+'" alt=""></button>';
for(let i=0;i<AV_N;i++)h+='<button data-v="p'+i+'"'+(cur==='p'+i?' class="sel"':'')+'><img class="av" src="'+AVP[i]+'" alt=""></button>';
$('avGrid').innerHTML=h}
function avSet(v){PR.av=v;saveP();profDraw();avDraw()}
$('pfAvB').addEventListener('click',()=>{sfx.resume();avMsg.textContent='';avDraw();avpE.style.display='flex'});
$('avX').addEventListener('click',()=>{avpE.style.display='none'});
avpE.addEventListener('pointerdown',e=>{if(e.target===avpE)avpE.style.display='none'});
$('avGrid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.v==='keep')return;avSet(b.dataset.v)});
$('avUp').addEventListener('click',()=>$('avFile').click());
$('avFile').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;avMsg.textContent='';
if(!/^image\//.test(f.type)){avMsg.textContent='Hãy chọn một tệp ảnh';return}
const v=await avUpload(f);if(!v||!avOk(v)){avMsg.textContent='Không đọc được ảnh này';return}avSet(v)});
$('avRm').addEventListener('click',()=>avSet(''));

addEventListener('keydown',e=>{if(e.key!=='Escape'||avpE.style.display!=='flex')return;avpE.style.display='none';e.stopImmediatePropagation();e.preventDefault()},true);

// ===== Tournament: xếp hạng toàn cầu theo tuần (Firestore) =====
const TBQ='dk_tbq';let tbBack=0,tbEnd=0,tbSeq=0;
async function tbSubmit(sc){const F=fbOn();if(!AU||!F||!(sc>0))return null;let q=0;try{const o=JSON.parse(localStorage.getItem(TBQ)||'null');if(o&&Date.now()-o.ts<6*36e5)q=o.s|0}catch(e){}
 const best=Math.max(sc|0,q);
 try{await F.submit(best,profName());try{localStorage.removeItem(TBQ)}catch(e){}
  const b=await F.board(0,1);return b&&b.me?{rank:b.me.rank,total:b.total}:null}
 catch(e){try{localStorage.setItem(TBQ,JSON.stringify({s:best,ts:Date.now()}))}catch(x){}return null}}
function tbClock(){const e=$('tbTm');if(!tbEnd||tbBack){e.textContent=tbBack?'Kết quả cuối cùng của tuần trước':'';return}
 let s=Math.max(0,Math.floor((tbEnd-Date.now())/1000));const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);s%=60;
 e.textContent='Reset sau '+(d?d+' ngày ':'')+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
const tbEsc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tbVisible=()=>msel.style.display==='flex'&&mCur===1;
function tbRefresh(){if(tbVisible())tbLoad()}
async function tbLoad(){const L=$('tbList'),M=$('tbMe'),F=fbOn(),seq=++tbSeq;M.innerHTML='';
 if(!F){L.innerHTML='<div class="tbE">'+(window.FB&&window.FB.configured===false?'Firebase chưa được cấu hình.<br>Điền file firebase-config.js theo HUONG_DAN_FIREBASE.md':'Chưa tải được Firebase.<br>Kiểm tra mạng rồi thử lại')+'</div>';return}
 L.innerHTML='<div class="tbE">Đang tải…</div>';
 try{if(AU&&!tbBack){const o=JSON.parse(localStorage.getItem(TBQ)||'null');if(o&&Date.now()-o.ts<6*36e5)await tbSubmit(o.s)}}catch(e){}
 let b;try{b=await F.board(tbBack,50)}catch(e){if(seq===tbSeq)L.innerHTML='<div class="tbE">Không tải được bảng xếp hạng.<br>Kiểm tra mạng và Firestore rules (xem HUONG_DAN_FIREBASE.md).</div>';return}
 if(seq!==tbSeq||!b)return;tbEnd=b.endsAt;tbClock();
 const top=b.top||[];let inTop=0;
 L.innerHTML=top.length?top.map(r=>{if(r.me)inTop=1;return '<div class="tbR'+(r.me?' me':'')+(r.rank<4?' top'+r.rank:'')+'"><i>#'+r.rank+'</i><span>'+tbEsc(r.name)+'</span><b>'+r.score.toLocaleString('en-US')+'</b></div>'}).join(''):'<div class="tbE">Chưa có ai trên bảng '+(tbBack?'tuần trước':'tuần này')+'.</div>';
 let h='';
 if(b.me&&!inTop)h+='<div class="tbR me" style="width:100%"><i>#'+b.me.rank+'</i><span>'+tbEsc(b.me.name)+'</span><b>'+b.me.score.toLocaleString('en-US')+'</b></div>';
 if(!AU)h+='<span>Đăng nhập tài khoản để lên bảng xếp hạng.</span><button class="rb2 sm" id="tbLogin">Đăng nhập / Đăng ký</button>';
 else if(!b.me&&!tbBack)h+='<span>Bạn chưa có điểm tuần này — chơi Tournament để lên bảng.</span>';
 M.innerHTML=h;const lb=$('tbLogin');if(lb)lb.onclick=()=>accOpen()}
function tbEnter(){tbBack=0;[...$('tbTabs').children].forEach(x=>x.classList.toggle('sel',x.dataset.b==='0'));tbLoad()}
setInterval(()=>{if(tbVisible())tbClock()},1000);
$('tbTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tbBack=+b.dataset.b;[...$('tbTabs').children].forEach(x=>x.classList.toggle('sel',x===b));tbLoad()});

