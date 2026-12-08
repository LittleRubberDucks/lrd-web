import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { foundingMessage, studio } from './projects';
const Ocean=lazy(()=>import('./components/Ocean'));
function useReducedMotion(){const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');const fn=()=>setReduced(m.matches);m.addEventListener('change',fn);return()=>m.removeEventListener('change',fn);},[]);return reduced;}
export default function App(){
 const progress=useRef(0);const [depth,setDepth]=useState(0);const reduced=useReducedMotion();const [still,setStill]=useState(false);
 useEffect(()=>{let id=0;const scroll=()=>{cancelAnimationFrame(id);id=requestAnimationFrame(()=>{const p=window.scrollY/(document.documentElement.scrollHeight-window.innerHeight);progress.current=p;setDepth(p);});};scroll();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);return()=>{cancelAnimationFrame(id);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);};},[]);
 const fallback=reduced||still;
 return <div className={fallback?'experience still':'experience'} style={{'--depth':depth} as React.CSSProperties}>
  <a className="skip-link" href="#produckts">Skip to Produckts</a>
  {!fallback&&<Suspense fallback={<div className="ocean-loading"/>}><Ocean progress={progress}/></Suspense>}
  <header className={depth>.17?'site-header submerged':'site-header'}><a className="wordmark" href="#top" aria-label="Little Rubber Duck home"><svg viewBox="0 0 40 32" fill="currentColor" aria-hidden="true"><path d="M6 18c-2-4 1-8 5-8 1-7 12-7 14 0l7 3-7 4c0 6-4 12-13 12C4 29 1 24 2 18l4 0Z"/><circle cx="20" cy="9" r="1.4" fill="#b7dce7"/></svg><span>LRD<span className="wordmark-dot">®</span></span></a><span className="header-note">Independent by nature.</span><button className="motion-toggle" onClick={()=>setStill(!still)} aria-pressed={still}>{still?'Enable 3D':'Pause 3D'}<span aria-hidden="true"> {still?'◌':'Ⅱ'}</span></button></header>
  <main>
   <section className="hero" id="top" aria-labelledby="hero-title"><div className="hero-top"><span className="eyebrow">A SMALL STUDIO. A WIDE OPEN INTERNET.</span><span className="edition">EST. 2026 &nbsp;↗</span></div><h1 id="hero-title">Little Rubber Duck<span className="title-period">.</span></h1><div className="hero-bottom"><p>Good things start<br/>with a little curiosity.</p><a href="#underneath" className="scroll-cue"><span>THERE’S MORE BENEATH THE SURFACE</span><span className="scroll-arrow">↓</span></a><span className="coordinates">INDEPENDENT INTERNET STUDIO<br/>IDEAS AFLOAT, ALWAYS.</span></div>{fallback&&<div className="static-duck" aria-hidden="true">🦆</div>}</section>
   <section className="founder" id="underneath" aria-label="A note from the founder"><article className={fallback?'founder-label':'sr-only'}><div className="founder-row"><img src={studio.headshot} alt="Founder portrait"/><strong>A note from the founder</strong></div><p>{foundingMessage}</p></article></section>
   <section className="portfolio portfolio-empty" id="produckts" aria-labelledby="portfolio-title"><h2 id="portfolio-title">Produckts</h2></section>
  </main><div className={depth>.17?'depth-meter visible':'depth-meter'} aria-hidden="true"><span>{(depth*12).toFixed(1)} M</span><i/><span>↓</span></div>
 </div>;
}
