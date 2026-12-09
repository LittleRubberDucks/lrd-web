import {objects} from './objects.js';
import {step,clamp,constrain} from './physics.js';
import {Water} from './water.js';
const pool=document.querySelector('#pool'), layer=document.querySelector('#objects');
const dialog=document.querySelector('dialog'),water=new Water(document.querySelector('canvas'));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const actions={credit:()=>dialog.showModal()};
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
const bodies=objects.map(o=>{
  const el=document.createElement(o.clickAction||o.url?'button':'div');
  el.className='float';el.dataset.id=o.id;
  const img=new Image();img.alt='';img.draggable=false;img.src=o.asset;el.append(img);layer.append(el);
  if(el.tagName==='BUTTON'){el.setAttribute('aria-label',o.id==='duck'?'Little Rubber Duck':o.id);el.onclick=e=>{if(e.detail===0)activate(o)}}
  return {...o,img,el,vx:0,vy:0,spin:0,angle:o.rotation*Math.PI/180};
});
function activate(b){if(actions[b.clickAction])actions[b.clickAction]();else if(b.url)location.assign(b.url)}
let w=0,h=0;
function layout(){
  const nextW=pool.clientWidth,nextH=pool.clientHeight;
  const scale=Math.min(1.25,nextW/850,nextH/560);
  for(const b of bodies){
    const ratio=b.img.naturalWidth/b.img.naturalHeight||1;
    const length=Math.max(38,b.size*Math.max(.44,scale)*.49);
    b.width=length*Math.min(1,ratio);b.height=length/Math.max(1,ratio);
    b.radius=(b.width+b.height)*.20;
    b.x=(w?b.x/w:b.position.x)*nextW;b.y=(h?b.y/h:b.position.y)*nextH;
    b.el.style.width=b.width+'px';constrain(b,nextW,nextH);
  }
  w=nextW;h=nextH;water.resize(w,h);paint();
}
function paint(){for(const b of bodies)b.el.style.transform='translate('+b.x+'px,'+b.y+'px) translate(-50%,-50%) rotate('+b.angle+'rad)'}
bodies.forEach(b=>b.img.addEventListener('load',layout));window.addEventListener('resize',layout);layout();
const gestures=new Map();
pool.onpointerdown=e=>{
  if(e.button!==0)return;
  const rect=pool.getBoundingClientRect();
  const b=bodies.find(b=>b.el.contains(e.target));
  if(b?.held)return;
  pool.setPointerCapture(e.pointerId);
  if(b){b.held=true;b.vx=b.vy=b.spin=0}
  else water.ripple(e.clientX-rect.left,e.clientY-rect.top);
  gestures.set(e.pointerId,{b,rect,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,
    ox:b?b.x-e.clientX+rect.left:0,oy:b?b.y-e.clientY+rect.top:0,time:e.timeStamp,wake:e.timeStamp,wakeX:e.clientX,wakeY:e.clientY,moved:false});
};
pool.onpointermove=e=>{
  const g=gestures.get(e.pointerId);if(!g)return;
  const x=e.clientX,y=e.clientY,b=g.b,dt=Math.max(.008,(e.timeStamp-g.time)/1000);
  if(Math.hypot(x-g.startX,y-g.startY)>6)g.moved=true;
  if(b&&g.moved){
    b.grab={x:x-g.rect.left+g.ox,y:y-g.rect.top+g.oy,ox:g.ox,oy:g.oy};
  }
  if(!b && g.moved && e.timeStamp-g.wake>220 && Math.hypot(x-g.wakeX,y-g.wakeY)>18){
    water.ripple(x-g.rect.left,y-g.rect.top,.18);
    Object.assign(g,{wake:e.timeStamp,wakeX:x,wakeY:y});
  }
  Object.assign(g,{x,y,time:e.timeStamp});
};
function release(e){
  const g=gestures.get(e.pointerId);if(!g)return;
  gestures.delete(e.pointerId);
  if(g.b){g.b.held=false;g.b.grab=null;g.b.vx*=.65;g.b.vy*=.65;if(e.timeStamp-g.time>90||e.type!=='pointerup'){g.b.vx=g.b.vy=g.b.spin=0}
    if(!g.moved&&e.type==='pointerup')activate(g.b)}
}
pool.onpointerup=pool.onpointercancel=pool.onlostpointercapture=release;
let last=performance.now();
function frame(now){const dt=Math.min(.035,(now-last)/1000);last=now;
  step(bodies,dt,now/1000,w,h,reduced.matches);water.draw(dt,bodies,reduced.matches);paint();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
