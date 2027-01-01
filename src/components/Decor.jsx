import React from 'react';
export function Sprig({className=''}) {
 return <svg className={className} viewBox="0 0 170 230" fill="none" aria-hidden="true">
 <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
 <path d="M20 222C63 175 93 102 125 12M51 180C48 145 34 122 15 101M75 133C105 118 132 99 153 70M98 78C87 56 77 38 63 26"/>
 {[[32,157,-48],[43,175,-48],[22,127,-44],[65,156,38],[81,130,40],[101,116,49],[122,99,46],[139,84,40],[91,87,-42],[80,60,-42],[69,39,-38],[109,48,35],[117,27,32]].map(([x,y,r],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0Q-12 -13 0 -26Q12 -13 0 0Z"/><path d="M0 0V-20"/></g>)}
 <path d="M125 14q-13 -5 -7 -12q8 0 10 10q1 -13 9 -12q6 8 -9 15"/>
 </g></svg>
}
export function Butterfly(){return <svg className="butterfly" viewBox="0 0 90 70" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.3"><path d="M44 37C28 4 5 0 8 17c2 12 14 22 33 24C17 35 13 48 23 57c10 8 18-5 22-17M47 37C61 4 85 0 82 17c-2 12-15 22-33 24 24-6 28 7 18 16-10 8-18-5-22-17"/><path d="M45 27v22m0-20q-2-8-8-11m8 11q2-8 8-11M12 16l29 22m37-22L49 38M24 51l17-10m25 10L49 41"/></g></svg>}
export function Envelope({open=false}) {return <span className={'envelope '+(open?'opened':'')} aria-hidden="true"><span className="env-paper">♡</span><span className="env-front"/><span className="env-flap"/><span className="env-seal">♡</span></span>}
export function Cake({lit}) {return <div className={'cake '+(!lit?'blown':'')} aria-label={lit?'Birthday cake with 18 lit candles':'Birthday cake with candles extinguished'} role="img"><div className="candles">{Array.from({length:18},(_,i)=><span className="candle" key={i}><i/></span>)}</div><div className="cake-top"/><div className="cake-body"><span>✧　♡　✧</span></div><div className="cake-plate"/></div>}

