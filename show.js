(() => {
  'use strict';
  const find=id=>document.getElementById(id), root=find('object');
  const guide=find('guide'), desktop=find('windows'), browser=find('try');
  find('get').addEventListener('click',()=>{
    guide.textContent='Open Lids.html in your browser. Save a .signbox file to move your design between versions.';
  });
  if(desktop){
    desktop.addEventListener('click',()=>{
      guide.textContent='Open Lids.exe from Downloads. Choose File → Add a desktop shortcut to keep it.';
      find('setup').open=true;
    });
    // Keep the browser workshop first on phones and other platforms.
    const platform=navigator.userAgentData?.platform || navigator.platform || '';
    if((platform && !/^Win/i.test(platform)) || matchMedia('(pointer:coarse) and (max-width:760px)').matches){
      browser.classList.add('primary');desktop.classList.remove('primary');
      browser.after(desktop);browser.textContent='Open Lids';
      guide.textContent='Save a .signbox file to continue your design on another computer.';
    }
  }
  const SS=window.SignShop;
  if(!SS?.sheetView)return;
  const {sheetView:view,ground,demoPlan:plan}=SS,mat=view.material('walnut'),LIST=['goosenecks','ripple','canyon','panel','teton','flat'].map(id=>SS.lids.LIST.find(l=>l.id===id));
  const under=ground.layer(root,'ground'),holder=document.createElement('div');
  holder.style.cssText='position:absolute;inset:0';root.append(holder);
  const actor=view.create(holder);
  const LIFT=.27,small=()=>root.clientWidth<700;
  const camera={angle:.62,tilt:.46,amount:LIFT,zoom:1};
  let shown={...plan,lid:LIST[0].id},now=0;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const changer=SS.lids.changer(p=>{shown=p;paint();},520);
  const label=()=>{find('lid').textContent=LIST[now].name;};
  // A new lid each time you point at the box, and another while you stay.
  const next=()=>{const was=LIST[now].id;now=(now+1)%LIST.length;label();changer.to(plan,was,LIST[now].id,calm);};
  const paint=()=>{
    camera.zoom=small()?1.02:.92;
    actor.show(shown,mat,camera,'');const V=actor.view();if(V)ground.shadow(under(V),V);
  };
  view.loadWood('walnut',img=>{mat.image=img;paint()});
  new ResizeObserver(paint).observe(root);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    // The lid lifts once.
    camera.amount=0;let start;
    const frame=now=>{
      start??=now;const k=Math.min(1,Math.max(0,(now-start-450)/1500));
      camera.amount=LIFT*(k<.5?4*k**3:1-(2-2*k)**3/2);paint();
      if(k<1)requestAnimationFrame(frame);else root.dataset.ready='1';
    };
    requestAnimationFrame(frame);
  }else root.dataset.ready='1';
  let drag=null,turned=0,timer=0;
  label();
  const over=e=>{const V=actor.view();if(!V)return false;const r=holder.getBoundingClientRect();return !!actor.pick(e.clientX,e.clientY)&&r.width>0;};
  const leave=()=>{clearInterval(timer);timer=0;};
  root.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||drag)return;
    if(!over(e))leave();else if(!timer){next();timer=setInterval(next,1900);}
  });
  root.addEventListener('pointerleave',leave);
  const turn=(a,b)=>{camera.angle=a;camera.tilt=Math.max(.12,Math.min(1.48,b));paint()};
  root.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    leave();turned=0;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,a:camera.angle,b:camera.tilt};
    root.setPointerCapture(e.pointerId);
  });
  root.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;turned=Math.max(turned,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));if(turned>4)turn(drag.a-(e.clientX-drag.x)*.009,drag.b+(e.clientY-drag.y)*.008)});
  root.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId&&turned<=4&&over(e))next();});
  root.addEventListener('lostpointercapture',()=>drag=null);
  root.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();next();return;}
    const p={ArrowLeft:[.14,0],ArrowRight:[-.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key];
    if(p){e.preventDefault();turn(camera.angle+p[0],camera.tilt+p[1])}
  });
  paint();
})();
