import React from 'react';
import {AbsoluteFill,useCurrentFrame,random} from 'remotion';
import {Fonts,Label,Tri,Spark,prog,pop,ease,pos,ink,paper,red,gold,ice,lime,violet,clamp} from './shared';
const r=(s)=>random('outer'+s);
export const Dots=({c=ink,opacity=.14,sz=13,rad=1.8,a=20,x=0,y=0,mask='none'})=>
<div style={pos(-650+x,-870+y,{height:3200,width:3400,opacity,backgroundImage:'radial-gradient('+c+' '+rad+'px,transparent '+(rad+.6)+'px)',backgroundSize:sz+'px '+sz+'px',transform:'rotate('+a+'deg)',maskImage:mask})}/>;
export const Burst=({x,y,n=18,angle=0,color=paper,w=.42,d=0,alpha=1})=><svg style={pos(x,y,{overflow:'visible',opacity:alpha})} width={1} height={1}><g transform={'rotate('+angle+')'}>{Array.from({length:n},(_,i)=><path key={i} d={'M'+d+' 0 L2800 -'+(2800*Math.tan(Math.PI*w/n))+' V'+(2800*Math.tan(Math.PI*w/n))+' Z'} transform={'rotate('+(360*i/n)+')'} fill={color}/>)}</g></svg>;
export const sun=(f,k)=>Math.sin(f*.12+k*2.03);
const points=(k,ds,inner,alt=0)=>Array.from({length:2*k},(_,j)=>{const a=Math.PI*j/k,d=j%2?inner:ds+(j%4?alt:0);return d*Math.cos(a)+','+d*Math.sin(a)}).join(' ');
export const Punch=({x,y,d,angle=0,col=gold,k=13})=><svg style={pos(x,y,{overflow:'visible'})} width="1" height="1"><g transform={'rotate('+angle+')'}><polygon points={points(k,d,d*.69,d*.15)} fill={ink} stroke={ink} strokeWidth="19" strokeLinejoin="round" transform="translate(4,12)"/><polygon points={points(k,d,d*.69,d*.15)} fill={col} stroke={ink} strokeWidth="14" strokeLinejoin="round"/></g></svg>;
export function LetterRun({text,x,y,sz,space=1,fg=paper,f=0,t=0,rate=2,tilt=0,jump=108,stroke=15,cast=16,swing=1.3,family='Hei',style={}}){
 return <div style={pos(x,y,{transform:'rotate('+tilt+'deg)',width:sz*text.length*space,height:sz*1.2,...style})}>{[...text].map((ch,i)=>{
 const u=prog(f,t+i*rate,8),a=pop(u),left=sz*space*i,rot=(i%2?1:-1)*(1-a)*15+swing*sun(f,i);
 return <Label key={i} text={ch} family={family} x={left} y={-jump*(1-a)+sun(f,i)*1.9} sz={sz} fg={Array.isArray(fg)?fg[i%fg.length]:fg} stroke={stroke} cast={cast} style={{opacity:clamp(5*u),transformOrigin:'40% 70%',transform:'rotate('+rot+'deg) skewX(-8deg) scale('+(.61+.39*a)+','+(.53+.47*a)+')'}}/>})}</div>
}
function Diamond({x,y,r,angle,c,opacity=1}){return <div style={pos(x,y,{width:r,height:r,borderRadius:r*.12,transform:'rotate('+angle+'deg)',opacity,background:c,border:'4px solid '+ink})}/>}
export const Bits=({f,n=16,cx=930,cy=500,colors=[red,paper,ice,gold],offset=0})=><>{Array.from({length:n},(_,i)=>{
 const a=i*2.39996+f*.0018,u=prog(f,offset+8*r(i),10),d=(380+690*r(i+1))*(.22+.78*ease(u));
 const x=cx+d*Math.cos(a),y=cy+.67*d*Math.sin(a)+16*sun(f,i);
 const rad=9+26*r('sz'+i),col=colors[i%colors.length];
 return i%3?<Spark key={i} x={x} y={y} r={rad*pop(u)} c={col} a={f*(.65+i*.03)+i*55} b={3.4}/>:<Diamond key={i} x={x} y={y} r={rad*.89} angle={f*2.7+i*42} c={col} opacity={u}/>
})}</>;
const Slice=({f,x,y,deg,clr=paper})=><div style={pos(x,y,{width:3600,height:64,transform:'rotate('+deg+'deg) translateX('+(-f*4%80)+'px)',transformOrigin:'0 0',borderTop:'7px solid '+ink,borderBottom:'7px solid '+ink,background:'repeating-linear-gradient(118deg,'+clr+' 0px '+34+'px,'+ink+' 35px 61px)'})}/>;
function Holly({x,y,f,s=1}){
 return <svg viewBox="-105 -75 210 150" style={pos(x-105,y-75,{width:210,height:150,transform:'scale('+s+') rotate('+(-13+sun(f,4)*5)+'deg)',overflow:'visible'})}>
 {[-1,1].map((sign,i)=><g key={i} transform={'scale('+sign+',1) rotate('+(i?-8:17)+')'}><path d="M0,-6 Q-8,-39 -26,-47 Q-51,-35 -71,-65 Q-61,-35 -95,-19 Q-68,-1 -72,17 Q-37,1 -35,25 Q-11,13 0,-6Z" fill={i?'#00ab78':'#43db83'} stroke={ink} strokeWidth="6" strokeLinejoin="round"/><path d="M-2,-8 L-67,-37" stroke={ink} strokeWidth="6" strokeLinecap="round"/></g>)}
 {[[0,16],[31,37],[-16,44]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={21} stroke={ink} strokeWidth="6" fill={red}/><circle cx={x-6} cy={y-8} r="4.4" fill={paper}/></g>)}</svg>
}
export function Hero(){
 const f=useCurrentFrame(),end=ease(prog(f,57,11)),stamp=pop(prog(f,21,7));
 return <Fonts><AbsoluteFill style={{background:'#14c6ad'}}>
 <Burst x={1350} y={482} n={18} angle={f*.38-4} color="#69efd3" w={.49}/>
 <Dots c="#063f58" opacity={.16} sz={13} rad={2.1} x={f*.55}/>
 <svg width="1920" height="1080" style={pos(0,0,{overflow:'visible'})}>
 <path d={'M-30 '+(85-1.1*f)+' L1440 -20 L671 1210 H-50 Z'} fill="#eaffbf" stroke={ink} strokeWidth="13"/>
 <path d="M-8 107 L1421 -46 698 1142 -10 1142Z" fill="#ffdf43" stroke={ink} strokeWidth="11"/>
 </svg>
 <div style={pos(-24,-24,{width:1435,height:1200,overflow:'hidden',clipPath:'polygon(0% 12%,100% 0%,49% 100%,0 100%)'})}>
 <Dots c="#ee4e1a" opacity={.36} sz={13} rad={2.23} x={-f*.72}/></div>
 <Slice x={-180} y={1041} f={f} deg={-4.9} clr="#ff734e"/>
 <div style={pos(1347,489,{width:1,height:1,transform:'rotate('+(f*.288-31)+'deg) scale('+(.86+.17*pop(prog(f,0,12)))+')'})}>
 {[760,808,866].map((s,i)=><div key={i} style={pos(-s/2,-s/2,{width:s,height:s,borderRadius:'50%',background:i===0?'rgba(19,119,105,.66)':'transparent',border:(i===2?'5px dashed ':'10px solid ')+(i===0?ink:paper),opacity:i===2?.84:1})}/>)}</div>
 <Bits f={f} n={25} cx={1230} cy={522} offset={-3}/>
 <div style={pos(0,0,{width:1030,height:967,transform:'translateX('+(-1250*end)+'px) rotate('+(-5.1+Math.sin(f*.097)*1.0)+'deg)'})}>
 <div style={pos(181,127,{width:495,height:123,background:ink,transform:'skewX(-8deg) translateX('+(-164*(1-ease(prog(f,-3,7))))+'px)',clipPath:'polygon(4% 0%,100% 0,96% 100%,0 100%)'})}>
  <Tri x={38} y={25} s={.97} clr={ice}/>
  <span style={pos(148,-4,{fontFamily:'Hei',fontSize:97,color:paper,letterSpacing:5,lineHeight:1.3})}>三角洲</span>
 </div>
 <LetterRun text="圣诞树" x={117} y={236} sz={282} space={.978} f={f} t={-3} rate={2.2} jump={-135} fg={[paper,paper,'#ccff69']} stroke={20} cast={24} swing={2.2}/>
 <Holly x={914} y={255} f={f} s={.891*pop(prog(f,8,7))}/>
 <div style={pos(155,611,{width:765,height:176,transform:'scale('+(1.58-.58*stamp)+') rotate('+(2+(1-stamp)*19)+'deg)',opacity:clamp(stamp*2.1)})}>
 <div style={pos(8,15,{width:760,height:172,background:ink,transform:'skewX(-11deg)'})}/>
 <div style={pos(0,0,{width:760,height:172,background:'#ff3447',border:'10px solid '+ink,transform:'skewX(-11deg)',display:'flex',alignItems:'center',justifyContent:'center'})}>
 <span style={{fontFamily:'Hei',fontSize:122,letterSpacing:13,color:paper,lineHeight:1.0,paddingBottom:11}}>限时返场</span></div>
 <Spark x={-2} y={24} c={ice} r={45} a={f*1.7} b={7}/><Spark x={754} y={139} c={gold} r={48} a={-f*1.3} b={7}/>
 </div>
 <svg style={pos(320,776,{overflow:'visible'})} width="622" height="94"><path d="M32 50 Q260 -10 535 31 Q414 19 310 64" fill="none" stroke={ink} strokeWidth="14" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(prog(f,29,12))} strokeLinejoin="round" strokeLinecap="round"/></svg>
 </div>
 </AbsoluteFill></Fonts>
}
export function Gift(){
 const f=useCurrentFrame(),p=pop(prog(f,0,7)),rush=prog(f,50,10),blast=pop(prog(f,57,7)),slide=ease(prog(f,72,9));
 return <Fonts><AbsoluteFill style={{background:'#ff8fa6'}}>
 <AbsoluteFill style={{backgroundImage:'repeating-conic-gradient(#ffd1ce 0 25%, #ff9fb4 0 50%)',backgroundSize:'128px 128px',width:2900,height:1950,top:-400,left:-500,transform:'translateX('+(2*f%128)+'px) rotate(-12deg)'}}/>
 <div style={pos(-140,54,{width:2500,height:857,background:'#fff2d6',transform:'rotate(-5deg)',border:'15px solid '+ink,overflow:'hidden'})}>
 <Burst x={765} y={437} n={15} w={.43} angle={f*.39} color="#ffe275"/>
 <Dots c="#ff5935" sz={15} rad={2.09} x={-f*.83} opacity={.26}/>
 </div>
 <Bits f={f+5} n={22} cx={652} cy={519} offset={-4} colors={[gold,red,paper,ice]}/>
 <div style={pos(1006,165,{width:836,height:777,transform:'rotate(5deg) translateX('+(1000*(1-p)+1100*ease(rush))+'px)'})}>
 <Label x={27} y={14} sz={123} text="别人过圣诞" fg={paper} stroke={16} cast={14}/>
 <LetterRun text="收礼物" x={5} y={156} sz={248} f={f} t={9} rate={3} jump={-164} fg={['#fff9e9','#ff405b','#ff405b']} stroke={19} cast={20}/>
 <svg style={pos(32,478,{overflow:'visible'})} width="665" height="144"><path d="M634 12 Q455 66 292 27 T-64 49 L0 4 M-64 49 L17 99" stroke={ink} strokeWidth="19" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(prog(f,20,14))} strokeLinecap="round" strokeLinejoin="round"/></svg>
 <Spark x={713} y={141} c={ice} r={62*pop(prog(f,18,6))} a={f*1.3} b={8}/>
 </div>
 <AbsoluteFill style={{clipPath:'circle('+(rush*rush*1870)+'px at 31% 51%)',background:'#e32934'}}>
 <Burst x={721} y={487} n={24} color="#fa6338" angle={-f*.26} w={.51}/><Dots c={ink} rad={2.36} opacity={.267} x={-f*1.1}/>
 <Punch x={1419} y={516} d={504*blast} angle={-18+f*.27} col="#ffd737" k={15}/>
 <div style={pos(1044,225,{width:800,height:610,transform:'rotate(-8deg) scale('+blast+') translateX('+(1130*slide)+'px)'})}>
 <Label x={138} y={25} text="我们收" sz={126} fg={paper} stroke={18} cast={14}/>
 <Label x={36} y={147} text="子弹" sz={288} fg={red} stroke={27} cast={26}/>
 <Label x={603} y={171} text="!" family="Impact" sz={305} fg={paper} stroke={25} cast={22} angle={11}/>
 </div></AbsoluteFill>
 </AbsoluteFill></Fonts>
}

