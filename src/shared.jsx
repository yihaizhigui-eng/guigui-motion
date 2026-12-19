import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame,interpolate,Easing,random} from 'remotion';
const ink='#101727',paper='#fff9e9',lime='#d5fc4d',red='#ff3446',ice='#89ffe9',gold='#ffc630',violet='#c294ff';
const clamp=(x)=>Math.min(1,Math.max(0,x)),ease=t=>1-(1-clamp(t))**3;
const pop=(t)=>1+2.45*(clamp(t)-1)**3+1.45*(clamp(t)-1)**2;
const prog=(f,start,n)=>clamp((f-start)/n);
const wrap=(n,mod)=>((n%mod)+mod)%mod;
const pos=(left,top,style={})=>({position:'absolute',left,top,...style});
// 只查找本机字体。没有指定字体时由浏览器选择系统字体。
const Fonts=({children})=>(
 <AbsoluteFill style={{fontFamily:"GG, 'Microsoft YaHei', sans-serif",color:paper,overflow:'hidden'}}>
  <style>{`
    @font-face {font-family:GG;src:local('Microsoft YaHei Bold'),local('PingFang SC Semibold'),local('Noto Sans CJK SC Bold'),local('Microsoft YaHei')}
    @font-face {font-family:Hei;src:local('SimHei'),local('PingFang SC'),local('Noto Sans CJK SC'),local('Microsoft YaHei')}
    @font-face {font-family:Song;src:local('SimSun'),local('Songti SC'),local('Noto Serif CJK SC')}
  `}</style>
  {children}
 </AbsoluteFill>
);
const Spark=({x,y,r,c=gold,a=0,arms=4,sharp=.32,b=4})=>{
 const pts=Array.from({length:2*arms},(_,i)=>{const v=i*Math.PI/arms,d=i%2?sharp:1;return (r*1.2+r*d*Math.sin(v))+','+(r*1.2+r*d*Math.cos(v))}).join(' ');
 return <svg width={r*2.4+2} height={r*2.4+2} style={pos(x-r*1.2,y-r*1.2,{transform:'rotate('+a+'deg)',overflow:'visible'})}><polygon points={pts} strokeLinejoin="round" stroke={ink} strokeWidth={b} fill={c}/></svg>
}
const Label=({text,x,y,sz,fg=paper,angle=0,stroke=12,cast=11,family='Hei',style={}})=>{
 const shared={fontSize:sz,fontFamily:family,letterSpacing:'-0.055em',lineHeight:1.2,whiteSpace:'nowrap',display:'inline-block',paddingRight:sz*.13};
 return <div style={pos(x,y,{...shared,transform:'rotate('+angle+'deg) skewX(-5deg)',...style})}>
 {[0,1,2].map(i=><span key={i} style={{...shared,...(i<2?pos(i===0?cast*.48:0,i===0?cast:0):{position:"relative",zIndex:2}),color:i===2?fg:ink,WebkitTextStroke:i===2?'0px':stroke+'px '+ink,paintOrder:'stroke fill'}}>{text}</span>)}</div>
}
const Road=({f,shift=0,color=ice})=>{
 const v=ease(prog(f,13,18));
 return <svg viewBox="0 0 680 320" style={pos(0,240,{width:680,height:320,overflow:'visible'})}><path d="M73 100 C43 174 138 186 252 156" stroke={ink} strokeWidth={29} strokeLinecap="round" fill="none" strokeDasharray="254" strokeDashoffset={254*(1-v)}/><path d="M73 100 C43 174 138 186 252 156" stroke={color} strokeWidth={14} strokeLinecap="round" fill="none" strokeDasharray="254" strokeDashoffset={254*(1-v)}/><g opacity={prog(f,25,3)} transform={'translate(250,156) rotate(-14) scale('+pop(prog(f,24,6))+')'}><path d="M-22 -32 L33 0 -22 32" fill="none" stroke={ink} strokeWidth="26" strokeLinejoin="round" strokeLinecap="round"/><path d="M-22 -32 L33 0 -22 32" fill="none" stroke={color} strokeWidth="13" strokeLinejoin="round" strokeLinecap="round"/></g></svg>
}
const Tri=({x,y,s=1,clr=red,r=0})=><svg style={pos(x,y,{transform:'rotate('+r+'deg) scale('+s+')',transformOrigin:'left top',overflow:'visible'})} width="86" height="74"><path d="M3 69 L43 1 L83 69 L64 69 L43 33 L22 69 Z M34 69 L43 52 L52 69 Z" fill={clr}/></svg>;

export {ink,paper,lime,red,ice,gold,violet,clamp,ease,pop,prog,wrap,pos,Fonts,Spark,Label,Tri,Road};
