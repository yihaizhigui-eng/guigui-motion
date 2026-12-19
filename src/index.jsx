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
function Exchange(){
 const f=useCurrentFrame(),pass=f>=60?1:0,t=f-pass*60;
 const input=pass?'金':'紫',out=pass?'红':'金',c1=pass?gold:violet,c2=pass?red:gold;
 const intro=pop(prog(t,0,7)),left=pop(prog(t,3,8)),right=pop(prog(t,30,10)),end=ease(prog(t,pass?57:55,pass?5:5));
 const dest=ease(prog(t,27,14));
 return <AbsoluteFill>
 <div style={pos(0,0,{width:980,height:1080,background:'linear-gradient(90deg, rgba(8,12,33,.48),rgba(8,12,33,.27) 46%,rgba(8,12,33,0) 100%)'})}/>
 <div style={pos(84,118,{width:670,height:680,transform:'translate('+(-770*(1-intro)-820*end)+'px, '+(7*Math.sin(f*.079))+'px) rotate(-5deg)',transformOrigin:'40% 45%'})}>
  <div style={pos(63,39,{width:350,height:65,background:paper,clipPath:'polygon(4% 0,100% 0,95% 100%,0 100%)',color:ink,fontFamily:'GG',fontSize:40,letterSpacing:4,paddingLeft:64,lineHeight:'68px'})}><Tri x={18} y={14} s={.5}/>平安果集市</div>
  <div style={pos(49,91,{width:495,height:232,transform:'rotate('+(8*(1-left))+'deg) translateY('+((1-left)*-240)+'px)',opacity:clamp(left*1.7)})}>
  <Label text="3" x={-4} y={0} sz={200} fg={paper} family="Impact" stroke={16} cast={14}/>
  <Label text={input+'果'} x={129} y={40} sz={131} fg={c1} stroke={13} cast={12}/>
  </div>
  <Road f={t} color={paper}/>
  <div style={pos(293,365,{background:ink,color:paper,lineHeight:'73px',width:92,height:74,textAlign:'center',fontSize:51,transform:'rotate(2deg) scale('+pop(prog(t,22,7))+')'})}>换</div>
  <div style={pos(145,406,{width:490,height:230,transform:'translateY('+(150*(1-right))+'px) rotate('+(-13*(1-right))+'deg) scale('+Math.max(.001,right)+')',transformOrigin:'35% 70%',opacity:clamp(right*2)})}>
  <Label text="1" x={-28} y={5} sz={211} fg={paper} family="Impact" stroke={16} cast={15}/>
  <Label text={out+'果'} x={95} y={40} sz={151} fg={c2} stroke={15} cast={12}/>
  <svg style={pos(24,224,{width:410,height:71,overflow:'visible'})}><path d="M0 19 Q170 -9 397 12 Q324 12 174 36" stroke={c2} strokeWidth="12" strokeLinejoin="round" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(prog(t,40,10))}/></svg>
  </div>
  <Spark x={475} y={133} r={36*pop(prog(t,8,7))} c={gold} a={f*2.1}/>
  <Spark x={514} y={183} r={17*pop(prog(t,11,7))} c={paper} a={-f*2.4}/>
  <Spark x={88} y={599} r={33*right} c={ice} a={-f*1.5}/>
 </div>
 {Array.from({length:15},(_,i)=>{const t1=prog(t,37+random(i)*4,17+random(i+1)*8),a=i*2.39996,d=180+350*ease(t1);return <div key={i} style={pos(1250+d*Math.cos(a),465+.66*d*Math.sin(a)+210*t1*t1,{width:8+random(i)*10,height:6+random(i+1)*26,opacity:Math.sin(Math.PI*t1),background:[c2,paper,red,ice][i%4],transform:'rotate('+(i*61+450*t1)+'deg)'})}/>})}
 </AbsoluteFill>
}
function Master(){return <Fonts><Exchange/></Fonts>}
import {Hero,Gift} from './opening';
const useClip=(id,comp,n)=> <Composition key={id} id={id} component={comp} width={1920} height={1080} fps={30} durationInFrames={n}/>;
export const Root=()=> <>{useClip('TradeInk',Master,122)}{useClip('Hero',Hero,67)}{useClip('Gift',Gift,100)}</>;
registerRoot(Root);
