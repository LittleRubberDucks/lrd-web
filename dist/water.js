// A damped height-field wave equation with reflecting walls, stepped at 60 Hz.
export class Water {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.elapsed = 0;
    this.wakes = new WeakMap();
    this.active = 0;
  }
  resize(w,h) {
    this.cell = Math.max(4, Math.max(w,h)/320);
    this.cols = this.canvas.width = Math.max(5,Math.ceil(w/this.cell));
    this.rows = this.canvas.height = Math.max(5,Math.ceil(h/this.cell));
    this.height = new Float32Array(this.cols*this.rows);
    this.previous = this.height.slice();
    this.image = this.context.createImageData(this.cols,this.rows);
    this.active = 0;
  }
  ripple(x,y,strength=.24) {
    const cx=Math.round(x/this.cell), cy=Math.round(y/this.cell);
    for(let j=-4;j<=4;j++) for(let i=-4;i<=4;i++) {
      const col=cx+i, row=cy+j;
      if(col<1||row<1||col>=this.cols-1||row>=this.rows-1) continue;
      const lift=strength*2*Math.exp(-(i*i+j*j)/4);
      this.height[row*this.cols+col]+=lift;
      this.previous[row*this.cols+col]+=lift*.8;
    }
    this.active=1.7;
  }
  advance() {
    const n=this.cols, h=this.height, next=this.previous;
    for(let y=1;y<this.rows-1;y++) {
      const start=y*n;
      for(let i=start+1;i<start+n-1;i++){
        const lap=h[i-1]+h[i+1]+h[i-n]+h[i+n]-4*h[i];
        next[i]=h[i]+.94*(h[i]-next[i])+.17*lap;
      }
      next[start]=next[start+1];next[start+n-1]=next[start+n-2];
    }
    next.copyWithin(0,n,2*n);
    next.copyWithin(next.length-n,next.length-2*n,next.length-n);
    this.previous=h;this.height=next;
  }
  draw(dt,bodies,quiet) {
    for(const b of bodies){
      const speed=Math.hypot(b.vx,b.vy);
      let wake=this.wakes.get(b);
      if(!wake){
        wake={x:b.x,y:b.y,age:0};
        this.wakes.set(b,wake);
      }
      wake.age+=dt;
      const distance=Math.hypot(b.x-wake.x,b.y-wake.y);
      const spacing=speed>10 ? Math.max(20,b.radius*.85) : 5;
      if(speed>.65 && wake.age>.48 && distance>=spacing){
        const offset=b.radius*.85;
        this.ripple(b.x-b.vx/speed*offset,b.y-b.vy/speed*offset,
          .08+.18*Math.min(1,speed/240));
        wake.x=b.x;wake.y=b.y;wake.age=0;
      }
    }
    if(this.active<=0)return;
    this.active-=dt;
    this.elapsed+=dt;
    while(this.elapsed>=1/60){this.advance();this.elapsed-=1/60}
    const h=this.height, n=this.cols, data=this.image.data;
    for(let i=n+1;i<h.length-n-1;i++){
      const slope=h[i-1]-h[i+1]+.65*(h[i-n]-h[i+n]);
      const k=i*4, lit=slope>0;
      data[k]=lit?244:11;data[k+1]=lit?255:85;data[k+2]=lit?251:106;
      data[k+3]=Math.min(180,Math.abs(slope)*(quiet?38:70))*Math.min(1,this.active*2);
    }
    this.context.putImageData(this.image,0,0);
    if(this.active<=0){this.height.fill(0);this.previous.fill(0);this.context.clearRect(0,0,this.cols,this.rows)}
  }
}
