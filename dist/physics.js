export const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
export function constrain(b,w,h){
  const c=Math.abs(Math.cos(b.angle)),s=Math.abs(Math.sin(b.angle));
  const rx=(b.width*c+b.height*s)/2, ry=(b.width*s+b.height*c)/2;
  const x=clamp(b.x,rx,w-rx), y=clamp(b.y,ry,h-ry);
  if(x!==b.x)b.vx*=-.22;
  if(y!==b.y)b.vy*=-.22;
  b.x=x;b.y=y;
}
export function step(bodies,dt,t,w,h,quiet){
  for(const [i,b] of bodies.entries()){
    if(b.held){
      if(b.grab){
        // A damped spring lets the object trail the hand through the water.
        const blend=1-Math.exp(-dt*17);
        b.vx+=(clamp((b.grab.x-b.x)*13,-680,680)-b.vx)*blend;
        b.vy+=(clamp((b.grab.y-b.y)*13,-680,680)-b.vy)*blend;
        b.x+=b.vx*dt;b.y+=b.vy*dt;
        b.spin=clamp((b.grab.ox*b.vy-b.grab.oy*b.vx)/Math.max(500,b.radius*b.radius),-2,2);
        b.angle+=b.spin*dt;
      }
      continue;
    }
    const drag=Math.exp(-dt*(2.6+.009*Math.hypot(b.vx,b.vy)));
    b.vx=b.vx*drag+(quiet?0:Math.cos(t*.22+i*3)*4*dt);
    b.vy=b.vy*drag+(quiet?0:Math.sin(t*.28+i*2)*3*dt);
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    b.spin*=Math.exp(-dt*3.4);
    b.angle+=(b.spin+(quiet?0:Math.sin(t*.21+i)*.028))*dt;
  }
  for(let i=0;i<bodies.length;i++)for(const b of bodies.slice(i+1)){
    const a=bodies[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.001;
    const overlap=a.radius+b.radius-d;
    if(overlap<=0)continue;
    const nx=dx/d,ny=dy/d,ia=a.held?0:1/a.mass,ib=b.held?0:1/b.mass,total=ia+ib;
    if(!total)continue;
    a.x-=nx*overlap*ia/total;a.y-=ny*overlap*ia/total;
    b.x+=nx*overlap*ib/total;b.y+=ny*overlap*ib/total;
    const rvx=b.vx-a.vx,rvy=b.vy-a.vy;
    const impulse=-Math.min(0,rvx*nx+rvy*ny)*1.18/total;
    a.vx-=impulse*ia*nx;a.vy-=impulse*ia*ny;
    b.vx+=impulse*ib*nx;b.vy+=impulse*ib*ny;
    const twist=clamp((rvx*ny-rvy*nx)*.005,-1,1);
    if(impulse){a.spin+=twist*ia;b.spin-=twist*ib}
  }
  bodies.forEach(b=>constrain(b,w,h));
}
