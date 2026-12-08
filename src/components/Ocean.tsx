import { Suspense, useMemo, useRef, Component } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { foundingMessage, studio } from '../projects';

const vertex = `varying vec3 vWorld; uniform float time; void main(){vec3 p=position; p.z+=sin(p.x*.8+time*.4)*.035+cos(p.y*.7+time*.3)*.025; vec4 world=modelMatrix*vec4(p,1.);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`;
const fragment = `varying vec3 vWorld;uniform float time;uniform float below;void main(){float d=length(vWorld.xz);float ripple=sin(d*19.-time*1.8)*exp(-d*.7);float lines=pow(max(0.,sin(vWorld.x*2.+sin(vWorld.z*1.2+time*.15))*cos(vWorld.z*2.2+sin(vWorld.x+time*.12))),16.);vec3 c=mix(vec3(.62,.80,.85),vec3(.74,.88,.91),smoothstep(0.,12.,d));c+=ripple*.027+lines*.022;gl_FragColor=vec4(c,mix(.97,.40,below));}`;

function Duck({ progress }: { progress: React.RefObject<number> }) {
 const group = useRef<THREE.Group>(null);
 useFrame(({ clock }) => { if (!group.current) return; const t=clock.elapsedTime; group.current.position.y=.16+Math.sin(t*1.25)*.045; group.current.rotation.y=THREE.MathUtils.lerp(-2.35,0,THREE.MathUtils.smoothstep(progress.current,.22,.40))+Math.sin(t*.35)*.025; group.current.rotation.z=Math.sin(t*.8)*.025; group.current.visible=progress.current<.87; });
 const stamp = useMemo(()=>{const c=document.createElement('canvas');c.width=1024;c.height=1024;const ctx=c.getContext('2d');if(!ctx)return new THREE.CanvasTexture(c);ctx.fillStyle='#eadca9';ctx.fillRect(0,0,1024,1024);ctx.strokeStyle='#6e7555';ctx.lineWidth=8;ctx.strokeRect(45,45,934,934);ctx.fillStyle='#34463a';ctx.textAlign='center';ctx.font='bold 55px sans-serif';ctx.fillText('LITTLE RUBBER DUCK',512,140);ctx.font='20px sans-serif';ctx.fillText('INDEPENDENT INTERNET STUDIO',512,185);ctx.fillStyle='#a3a58b';ctx.fillRect(427,225,170,170);ctx.fillStyle='#616f5b';ctx.beginPath();ctx.arc(512,278,36,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(512,377,66,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle='#34463a';ctx.font='32px sans-serif';const words=foundingMessage.split(' ');let line='',y=475;for(const word of words){if(ctx.measureText(line+word).width>785){ctx.fillText(line.trim(),512,y);line='';y+=46;}line+=word+' ';}ctx.fillText(line.trim(),512,y);ctx.font='20px sans-serif';ctx.fillText('MADE WITH CURIOSITY',512,905);const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;const portrait=new Image();portrait.onload=()=>{const crop=Math.min(portrait.width,portrait.height);ctx.drawImage(portrait,(portrait.width-crop)/2,0,crop,crop,427,225,170,170);texture.needsUpdate=true;};portrait.src=studio.headshot;return texture;},[]);
 const rubber = <meshPhysicalMaterial color="#ffd333" roughness={.31} metalness={0} clearcoat={.28} clearcoatRoughness={.4} />;
 return <group ref={group}>
   <mesh scale={[1.13,.72,1.45]} position={[0,.36,.13]}>{rubber}<sphereGeometry args={[1,64,48]}/></mesh>
   <mesh scale={[.76,.81,.76]} position={[0,1.22,-.74]}>{rubber}<sphereGeometry args={[1,64,48]}/></mesh>
   <mesh scale={[.65,.17,.48]} position={[0,1.05,-1.39]} rotation={[.08,0,0]}><sphereGeometry args={[1,48,32]}/><meshPhysicalMaterial color="#ed812c" roughness={.4}/></mesh>
   {[-1,1].map(s=><group key={s}><mesh position={[s*.535,1.39,-1.15]} scale={[.075,.092,.07]}><sphereGeometry args={[1,24,24]}/><meshStandardMaterial color="#111f24" roughness={.15}/></mesh><mesh position={[s*.554,1.419,-1.193]} scale={[.018,.023,.018]}><sphereGeometry args={[1,12,12]}/><meshBasicMaterial color="white"/></mesh><mesh position={[s*.94,.48,.27]} scale={[.23,.39,.71]} rotation={[0,s*-.12,s*-.18]}>{rubber}<sphereGeometry args={[1,40,32]}/></mesh></group>)}
   <mesh position={[0,.68,1.25]} rotation={[.5,0,0]} scale={[.5,.37,.66]}>{rubber}<sphereGeometry args={[1,40,32]}/></mesh>
   <mesh position={[0,-.375,.05]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[.88,64]}/><meshStandardMaterial color="#edd17a" roughness={.8}/></mesh>
   <mesh position={[0,-.382,.05]} rotation={[Math.PI/2,0,0]}><planeGeometry args={[1.03,1.03]}/><meshStandardMaterial map={stamp} roughness={.85}/></mesh>
 </group>;
}
function World({ progress }: { progress: React.RefObject<number> }) {
 const water=useRef<THREE.ShaderMaterial>(null);
 const bubbles=useRef<THREE.InstancedMesh>(null);
 const dummy=useMemo(()=>new THREE.Object3D(),[]);
 const points=useMemo(()=>Array.from({length:55},(_,i)=>({x:Math.sin(i*23.7)*13,y:-1-(i/55)*30,z:Math.cos(i*13.2)*9,s:.015+(i%5)*.008})),[]);
 const uniforms=useMemo(()=>({time:{value:0},below:{value:0}}),[]);
 useFrame(({camera,clock,scene})=>{
   const p=progress.current; const t=clock.elapsedTime;
   const stops=[{p:0,pos:[4,3.1,6.8],look:[0,.15,0]},{p:.18,pos:[3,1.7,5.7],look:[0,.4,0]},{p:.40,pos:[0,-3.1,.65],look:[0,-.22,.05]},{p:.72,pos:[0,-3.1,.65],look:[0,-.22,.05]},{p:.88,pos:[0,-8,8],look:[0,-8,0]},{p:1,pos:[0,-12,8],look:[0,-12,0]}];
   let a=stops[0],b=stops[1];for(let i=0;i<stops.length-1;i++)if(p>=stops[i].p){a=stops[i];b=stops[i+1];}
   const raw=THREE.MathUtils.clamp((p-a.p)/(b.p-a.p),0,1), k=raw*raw*(3-2*raw);
   camera.position.set(...a.pos as [number,number,number]).lerp(new THREE.Vector3(...b.pos as [number,number,number]),k);
   // Pull back under the label on narrow screens so its edges remain readable.
   const aspect = camera instanceof THREE.PerspectiveCamera ? camera.aspect : 1;
   camera.position.y -= Math.max(0, 1 / aspect - 1) * .8 * THREE.MathUtils.smoothstep(p,.29,.40) * (1-THREE.MathUtils.smoothstep(p,.72,.88));
   camera.lookAt(new THREE.Vector3(...a.look as [number,number,number]).lerp(new THREE.Vector3(...b.look as [number,number,number]),k));
   const sub=THREE.MathUtils.smoothstep(p,.29,.38); const color=new THREE.Color('#b7dce7').lerp(new THREE.Color('#123e4c'),sub).lerp(new THREE.Color('#062530'),Math.max(0,(p-.45)/.55));
   scene.background=color; scene.fog=new THREE.FogExp2(color,.028+sub*.018);
   if(water.current){water.current.uniforms.time.value=t;water.current.uniforms.below.value=sub;}
   if(bubbles.current){points.forEach((v,i)=>{dummy.position.set(v.x,v.y+(t*.07+i*.12)%3,v.z);dummy.scale.setScalar(v.s);dummy.updateMatrix();bubbles.current!.setMatrixAt(i,dummy.matrix);});bubbles.current.instanceMatrix.needsUpdate=true;}
 });
 return <><ambientLight intensity={1.2}/><directionalLight position={[-5,9,4]} intensity={3} color="#fff6d9"/><directionalLight position={[4,2,-5]} intensity={1.5} color="#d3f5ff"/><pointLight position={[0,-4,2]} intensity={20} color="#b4e8ed"/><Duck progress={progress}/><mesh rotation={[-Math.PI/2,0,0]}><planeGeometry args={[180,180,160,160]}/><shaderMaterial ref={water} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent side={THREE.DoubleSide}/></mesh><instancedMesh ref={bubbles} args={[undefined,undefined,55]}><sphereGeometry args={[1,10,10]}/><meshStandardMaterial color="#bdebf1" transparent opacity={.28} roughness={.1}/></instancedMesh><Environment resolution={64} environmentIntensity={.45}><Lightformer position={[0,5,-3]} scale={[10,10,1]} intensity={2}/><Lightformer position={[-4,2,4]} scale={[5,5,1]} intensity={1} color="#cae6ee"/></Environment></>;
}
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<div className="scene-fallback" aria-hidden="true">🦆</div>:this.props.children;}}
export default function Ocean({progress}:{progress:React.RefObject<number>}){return <div className="ocean" aria-hidden="true"><SceneBoundary><Canvas camera={{position:[4,3.1,6.8],fov:38}} dpr={[1,1.7]} gl={{antialias:true,alpha:false}}><Suspense fallback={null}><World progress={progress}/></Suspense></Canvas></SceneBoundary></div>}
