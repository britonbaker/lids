(() => {
  'use strict';
  const find=id=>document.getElementById(id), root=find('object');
  find('get').addEventListener('click',()=>{
    find('guide').textContent='Now open “Lids” from your Downloads folder.';
  });
  // A saved web page is awkward to open on a phone. Lead with the live copy.
  if(matchMedia('(pointer:coarse) and (max-width:760px)').matches){
    find('try').classList.add('primary');find('get').classList.remove('primary');
    find('try').after(find('get'));find('try').textContent='Start';
    find('guide').textContent='On your computer you can download it and keep it.';
  }
  const SS=window.SignShop;
  if(!SS?.sheetView)return;
  const {sheetView:view,ground,demoPlan:plan}=SS,mat=view.material('walnut');
  const under=ground.layer(root,'ground'),holder=document.createElement('div');
  holder.style.cssText='position:absolute;inset:0';root.append(holder);
  const actor=view.create(holder);
  const LIFT=.27,small=()=>root.clientWidth<700;
  const camera={angle:.62,tilt:.46,amount:LIFT,zoom:1};
  const paint=()=>{
    camera.zoom=small()?1.02:.92;
    actor.show(plan,mat,camera,'');const V=actor.view();if(V)ground.shadow(under(V),V);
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
  let drag=null;
  const turn=(a,b)=>{camera.angle=a;camera.tilt=Math.max(.12,Math.min(1.48,b));paint()};
  root.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,a:camera.angle,b:camera.tilt};
    root.setPointerCapture(e.pointerId);
  });
  root.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)turn(drag.a-(e.clientX-drag.x)*.009,drag.b+(e.clientY-drag.y)*.008)});
  root.addEventListener('lostpointercapture',()=>drag=null);
  root.addEventListener('keydown',e=>{
    const p={ArrowLeft:[.14,0],ArrowRight:[-.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key];
    if(p){e.preventDefault();turn(camera.angle+p[0],camera.tilt+p[1])}
  });
  paint();
})();
