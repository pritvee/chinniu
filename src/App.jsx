import React,{useEffect,useRef,useState} from 'react';
import {motion,AnimatePresence,useReducedMotion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Heart,Music2,VolumeX,Sun, Moon,ArrowRight,ArrowLeft,ChevronDown,X,Expand,RotateCcw,Sparkles} from 'lucide-react';
import {Sprig,Butterfly,Envelope,Cake} from './components/Decor';
import {reasons,timeline,letters,quotes,birthdayMessage,wish} from './content';
const chapters=['Welcome','Birthday','Gallery','Reasons','Memories','Promises','Letter','Finale'];
const ids=['welcome','birthday','gallery','reasons','memories','promises','letter','finale'];
const photo=n=>`/photos/photo${n}.jpg`;
gsap.registerPlugin(ScrollTrigger);
function usePortraitMotion(){
 useEffect(()=>{
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.to('.portrait-arch img',{yPercent:5,scale:1.08,ease:'none',scrollTrigger:{trigger:'.welcome',start:'top top',end:'bottom top',scrub:1}});
  });
  return()=>media.revert();
 },[]);
}
function Reveal({children,className=''}) {
 const reduced=useReducedMotion();
 return <motion.div className={className} initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:.65,ease:'easeOut'}}>{children}</motion.div>
}
function Heading({number,kicker,title,subtitle}){return <Reveal className="section-heading"><div className="eyebrow"><span className="tiny-line"/> {number} / {kicker}</div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</Reveal>}
function Quote({i}){return <Reveal className="quote"><span>✧</span><p>“{quotes[i]}”</p><span>✧</span></Reveal>}
function Atmosphere(){return <div className="atmosphere" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i} style={{'--x':`${(i*37+8)%100}%`,'--y':`${(i*23+12)%100}%`,'--delay':`-${i*1.7}s`}}>{i%3===0?'♡':i%3===1?'✧':'·'}</span>)}</div>}
function Confetti(){return <div className="confetti" aria-hidden="true">{Array.from({length:65},(_,i)=><i key={i} style={{'--x':`${(i*31)%100}vw`,'--d':`${(i%9)*.09}s`,'--r':`${i*47}deg`,'--c':['#d99aa8','#e8d5b7','#713d50','#fff9f4'][i%4]}}/>)}{Array.from({length:5},(_,i)=><b className="balloon" key={i} style={{'--x':`${8+i*20}vw`,'--d':`${i*.3}s`}}>♡</b>)}</div>}
export default function App(){
 usePortraitMotion();
 const [dark,setDark]=useState(false),[playing,setPlaying]=useState(false),[active,setActive]=useState(0),[opening,setOpening]=useState(false),[wishMade,setWishMade]=useState(false),[celebrate,setCelebrate]=useState(false),[flips,setFlips]=useState({}),[zoom,setZoom]=useState(null),[letterOpen,setLetterOpen]=useState(false);
 const audio=useRef(null),fade=useRef(null),timer=useRef(null),dialog=useRef(null),lastFocus=useRef(null);
 const go=(i)=>{document.getElementById(ids[i])?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
 useEffect(()=>{
  const update=()=>{let n=0;ids.forEach((id,i)=>{if(document.getElementById(id)?.getBoundingClientRect().top<=innerHeight*.38)n=i});setActive(n)};
  window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)
 },[]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light'},[dark]);
 useEffect(()=>{if(zoom){lastFocus.current=document.activeElement;dialog.current?.showModal()}else if(dialog.current?.open){dialog.current.close();lastFocus.current?.focus()}},[zoom]);
 useEffect(()=>()=>{clearInterval(fade.current);clearTimeout(timer.current)},[]);
 function toggleMusic(){
  const a=audio.current;if(!a)return;clearInterval(fade.current);
  const target=!playing;
  if(target){a.volume=0;a.play().then(()=>{setPlaying(true);let v=0;fade.current=setInterval(()=>{v=Math.min(.38,v+.025);a.volume=v;if(v>=.38)clearInterval(fade.current)},90)}).catch(()=>setPlaying(false))}
  else {setPlaying(false);fade.current=setInterval(()=>{a.volume=Math.max(0,a.volume-.04);if(a.volume<=.001){clearInterval(fade.current);a.pause()}},80)}
 }
 function openSurprise(){if(opening)return;setOpening(true);timer.current=setTimeout(()=>go(1),850)}
 function makeWish(){setWishMade(true);setCelebrate(true);setTimeout(()=>setCelebrate(false),4500)}
 function replay(){setOpening(false);setWishMade(false);setFlips({});setLetterOpen(false);setCelebrate(false);go(0)}
 const nav=(i)=><div className="section-nav"><button onClick={()=>go(i-1)}><ArrowLeft size={16}/> Previous</button><span>{String(i+1).padStart(2,'0')} / 08</span>{i<7?<button onClick={()=>go(i+1)}>Next chapter <ArrowRight size={16}/></button>:<button onClick={replay}><RotateCcw size={16}/> Replay Our Little World ♡</button>}</div>;
 return <><audio ref={audio} src="/music/romantic-music.wav" loop preload="none"/>
 <header className="topbar"><button className="brand" onClick={()=>go(0)} aria-label="A Little World for Her, home"><span className="brand-mark"><Heart size={20} strokeWidth={1.4}/></span><span>A Little World <em>for Her</em></span></button>
 <div className="top-actions"><button className="round" onClick={toggleMusic} aria-label={playing?'Pause music':'Play music'} title={playing?'Pause music':'Play music'}>{playing?<Music2 size={19}/>:<VolumeX size={19}/>}</button><button className="round" onClick={()=>setDark(!dark)} aria-label={dark?'Switch to light theme':'Switch to dark theme'}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button></div></header>
 <aside className="chapter-rail" aria-label="Chapter navigation">{chapters.map((name,i)=><button key={name} className={active===i?'selected':''} onClick={()=>go(i)} aria-label={name} title={name}><span/></button>)}</aside>
 <div className="progress"><span style={{width:`${(active+1)/8*100}%`}}/></div>
 <main>
 <section id="welcome" className="welcome"><Atmosphere/><div className="hero-inner"><div className="hero-copy">
 <div className="eyebrow"><span className="tiny-line"/> A BIRTHDAY STORY <span className="tiny-line"/></div>
 <h1>A Little World<br/><em>for Her</em><span className="title-star">✧</span></h1>
 <p className="hero-lead">A little surprise awaits you...</p>
 <p className="hero-sub">Someone made a little world just for you.</p>
 <button className="primary" onClick={openSurprise}><Heart size={17}/> Open Your Surprise <span>♡</span></button>
 </div><div className={'hero-art '+(opening?'hero-open':'')}>
 <div className="arch-outline"/><div className="portrait-arch"><img src={photo(1)} alt="A portrait in a black and copper sari" fetchpriority="high"/></div>
 <Sprig className="hero-sprig"/><Butterfly/><div className="photo-tag"><span>✧</span> A story for you</div>
 <button className="hero-envelope" onClick={openSurprise} aria-label="Open the surprise envelope"><Envelope open={opening}/></button>
 </div></div><div className="hero-bottom"><span>JANUARY 02 <i>·</i> CHAPTER 18</span><button onClick={()=>go(1)}>Discover the story <ChevronDown size={15}/></button><span>MADE WITH LOVE ♡</span></div></section>
 <section id="birthday" className="story-section birthday"><Heading number="02" kicker="The celebration" title="Happy 18th Birthday" subtitle="To My Favourite Person ♡"/><div className="celebration-grid"><Reveal className="birthday-photo"><img src={photo(2)} alt="Birthday portrait" loading="lazy"/></Reveal><Reveal className="cake-panel"><div className="eighteen">18</div><p>A new chapter, a thousand beautiful possibilities.</p><Cake lit={!wishMade}/><button className="primary" onClick={makeWish} disabled={wishMade}>{wishMade?'Wish made ♡':'Make a Wish ♡'} <Sparkles size={16}/></button><AnimatePresence>{wishMade&&<motion.p className="wish" initial={{opacity:0}} animate={{opacity:1}}>{wish}</motion.p>}</AnimatePresence></Reveal></div>{nav(1)}</section>
 <Quote i={0}/>
 <section id="gallery" className="story-section gallery"><Heading number="03" kicker="The scrapbook" title="A Little Collection of Beautiful You"/><div className="gallery-grid">{[3,4].map((n,i)=><Reveal key={n} className={'polaroid p'+i}><button onClick={()=>setZoom(n)} aria-label={`Enlarge photo ${n}`}><img src={photo(n)} alt={i?'A smiling portrait outdoors':'A tender moment together'} loading="lazy"/><span className="expand"><Expand size={16}/></span></button><p>{i?'Your smile makes ordinary days extraordinary.':'Some moments deserve to stay forever.'}</p></Reveal>)}</div><p className="hand-caption">Beautiful in ways words cannot explain. ♡</p>{nav(2)}</section>
 <Quote i={1}/>
 <section id="reasons" className="story-section reasons"><Heading number="04" kicker="For all your little ways" title="18 Little Reasons Why You're Special" subtitle="Tap each card to discover a reason."/><div className="reason-grid">{reasons.map((r,i)=><button className={'flip '+(flips[i]?'flipped':'')} key={r} onClick={()=>setFlips(v=>({...v,[i]:!v[i]}))} aria-pressed={!!flips[i]} aria-label={flips[i]?r:`Reveal reason ${i+1}`}><span className="flip-inner"><span className="flip-front"><Heart size={20}/><small>{String(i+1).padStart(2,'0')}</small></span><span className="flip-back">{r}</span></span></button>)}</div>{nav(3)}</section>
 <Quote i={2}/><Quote i={7}/>
 <section id="memories" className="story-section memories"><Heading number="05" kicker="Our story" title="Little Moments, Endless Memories"/><div className="timeline">{timeline.map((t,i)=><Reveal className="timeline-item" key={t.title}><span className="timeline-heart">♡</span><small>{t.date || `CHAPTER ${String(i+1).padStart(2,'0')}`}</small><h3>{t.title}</h3><p>{t.text}</p>{t.photo&&<button className="timeline-photo" onClick={()=>setZoom(t.photo)} aria-label="Enlarge memory photo"><img src={photo(t.photo)} alt="A sunlit memory" loading="lazy"/></button>}</Reveal>)}</div>{nav(4)}</section>
 <Quote i={4}/><Quote i={6}/>
 <section id="promises" className="story-section promises"><Heading number="06" kicker="From my heart" title="Two Letters for You"/><div className="letter-grid">{letters.map((l,i)=><Reveal className="letter-paper" key={l.title}><Sprig className="paper-sprig"/><small>LETTER 0{i+1}</small><h3>{l.title}</h3><div className="hand-caption">{l.subtitle}</div>{i===0&&<img className="letter-photo" src={photo(1)} alt="A keepsake portrait" loading="lazy"/>}<h4>{l.salutation}</h4>{l.paragraphs.map(p=><p key={p}>{p}</p>)}<div className="signature">{l.signature}</div></Reveal>)}</div>{nav(5)}</section>
 <Quote i={5}/>
 <section id="letter" className="story-section last-letter"><Heading number="07" kicker="A private note" title="One Last Thing..." subtitle="Something I wanted you to read."/><button className="envelope-button" onClick={()=>setLetterOpen(!letterOpen)} aria-label={letterOpen?'Close my letter':'Open my letter'}><Envelope open={letterOpen}/></button><button className="primary" onClick={()=>setLetterOpen(!letterOpen)}>{letterOpen?'Close My Letter ♡':'Open My Letter ♡'}</button><AnimatePresence>{letterOpen&&<motion.div className="letter-paper personal" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0}}>{birthdayMessage.map(p=><p key={p}>{p}</p>)}<div className="signature">With love, always. ♡</div></motion.div>}</AnimatePresence>{nav(6)}</section>
 <Quote i={3}/><Quote i={8}/>
 <section id="finale" className="finale"><div className="final-image" style={{backgroundImage:`url(${photo(6)})`}}/><div className="final-content"><div className="eyebrow">✧ THE FINAL PAGE ✧</div><h2>Happy 18th Birthday,<br/><em>My Favourite Person!</em></h2><p>18 looks beautiful on you, but I hope every year ahead looks even more beautiful.</p><p>May your new chapter be filled with happiness, beautiful dreams, endless smiles and everything your heart wishes for.</p><blockquote>Some souls feel like home.<br/>And somehow, yours feels like mine.</blockquote><div className="signature">To my favourite girl,<br/>my future wife, my mommy.<br/>With love, always. ♡</div></div><Atmosphere/></section>
 <div className="final-nav">{nav(7)}</div>
 </main>
 <dialog ref={dialog} onCancel={()=>setZoom(null)} onClick={e=>{if(e.target===e.currentTarget)setZoom(null)}}><button className="close" onClick={()=>setZoom(null)} aria-label="Close enlarged photo"><X/></button>{zoom&&<img src={photo(zoom)} alt="Enlarged memory"/>}</dialog>
 {celebrate&&<Confetti/>}</>
}

