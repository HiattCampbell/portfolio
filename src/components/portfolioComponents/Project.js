import React, { useState } from 'react';
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from 'react-icons/fa';

const ink = '#f5eff7', muted = '#bdb2c4', peach = '#ffb17e', card = '#302937';
const T = ({x,y,children,size=13,color=ink,weight=400,anchor}) => <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor}>{children}</text>;
const B = ({x,y,w,h,r=0,fill=card}) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill}/>;
const Bar = ({y,w}) => <><B x={30} y={y} w={196} h={5} r={3} fill="#514758"/><B x={30} y={y} w={w} h={5} r={3} fill="url(#solAccent)"/></>;
const Orb = ({x,y}) => <circle cx={x} cy={y} r="10" fill="url(#solAccent)"/>;
function Nav({active}) {
  return <><B x={0} y={415} w={256} h={61} fill="#201c27"/>{['Today','Journal','Check-in','Settings'].map((s,i)=><g key={s}><T x={32+i*64} y={439} size={19} color={i===active?peach:muted} anchor="middle">{['☼','▤','∿','⚙'][i]}</T><T x={32+i*64} y={457} size={10} color={i===active?peach:muted} anchor="middle">{s}</T></g>)}</>;
}
function Phone({x,y,scale=1,children}) {
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'}>
    <ellipse cx="128" cy="486" rx="126" ry="13" fill="#08070c" opacity=".48" filter="url(#solBlur)"/>
    <B x={-5} y={65} w={4} h={38} r={2} fill="#504651"/><B x={257} y={93} w={4} h={45} r={2} fill="#504651"/>
    <rect x="-3" y="1" width="262" height="480" rx="34" fill="#0b0a10" stroke="#605565" strokeWidth="1.5"/>
    <B x={2} y={6} w={252} h={470} r={30} fill="url(#solScreen)"/>
    <g clipPath="url(#solClip)">{children}</g><B x={91} y={466} w={74} h={3} r={2} fill="#c9bfce"/>
  </g>;
}
function Energy({y=87}) {
  return <g transform={'translate(0 '+y+')'}><B x={16} y={0} w={224} h={156} r={18}/><T x={30} y={23} color={muted}>Daily energy</T>
    <path d="M65 107 A63 63 0 0 1 191 107" fill="none" stroke="#514758" strokeWidth="8" strokeLinecap="round"/>
    <path d="M65 107 A63 63 0 0 1 165 56" fill="none" stroke="url(#solAccent)" strokeWidth="8" strokeLinecap="round"/>
    <T x={128} y={93} size={25} weight={700} anchor="middle">980</T><T x={128} y={108} size={10} color={muted} anchor="middle">of 1,600 kcal</T><T x={128} y={139} size={11} color={muted} anchor="middle">620 remaining</T>
  </g>;
}
function Metrics({y}) {
  return <g transform={'translate(0 '+y+')'}><B x={16} y={0} w={224} h={105} r={16}/>{[['Protein','54 / 90 g',112],['Fiber','16 / 28 g',106],['Saturated fat','7 / 12 g',109]].map(([k,v,w],i)=><g key={k}><T x={29} y={18+i*30} size={11}>{k}</T><T x={227} y={18+i*30} size={11} anchor="end">{v}</T><Bar y={25+i*30} w={w}/></g>)}</g>;
}
function Today() {
 return <><T x={18} y={37} size={16} color={peach} weight={600}>Solace</T><T x={18} y={69} size={25} weight={650}>Good afternoon.</T><Energy/><Metrics y={251}/><B x={16} y={365} w={224} h={43} r={12} fill="url(#solCoach)"/><Orb x={32} y={386}/><T x={47} y={383} size={12} weight={600}>Solace coach</T><T x={47} y={398} size={10} color={muted}>Tell me about dinner.</T><Nav active={0}/></>;
}
function Coach() {
 return <><T x={18} y={36} size={22} weight={650}>Coach</T><Orb x={28} y={65}/><T x={45} y={70} size={15} weight={600}>Solace coach</T><T x={18} y={98} size={10} color={muted} weight={600}>TODAY</T>
 <B x={61} y={110} w={179} h={53} r={14} fill="#49374f"/><T x={73} y={131} size={12}>For lunch I had salmon</T><T x={73} y={147} size={12}>with rice and cucumber.</T>
 <B x={16} y={174} w={197} h={78} r={14}/><T x={29} y={194} size={12} weight={600}>Logged as lunch.</T><B x={29} y={205} w={145} h={7} r={4} fill="#76697b"/><B x={29} y={218} w={112} h={7} r={4} fill="#76697b"/><T x={29} y={241} size={11} color="#e3b7d5">View nutrition review</T>
 <B x={16} y={263} w={224} h={86} r={14}/><T x={29} y={283} size={12} weight={600}>Daily nutrition</T><T x={29} y={303} size={13} color={peach}>980 / 1,600 kcal</T><Bar y={316} w={120}/><T x={29} y={340} size={10} color={muted}>Protein 54 g · Fiber 16 g</T>
 <B x={16} y={367} w={224} h={36} r={12}/><T x={28} y={390} size={11} color={muted}>Ask about food or log a meal…</T><Orb x={222} y={385}/></>;
}
function Journal() {
 return <><T x={18} y={37} size={16} color={peach} weight={600}>Solace</T><T x={18} y={69} size={25} weight={650}>Journal</T><T x={18} y={88} size={12} color={muted}>December 2026</T>
 {['13','14','15','16','17','18','19'].map((d,i)=><g key={d}>{i===5&&<B x={16+i*32} y={101} w={29} h={43} r={9} fill={peach}/>}<T x={30+i*32} y={117} size={10} color={i===5?'#201923':muted} anchor="middle">{['S','M','T','W','T','F','S'][i]}</T><T x={30+i*32} y={135} size={13} color={i===5?'#201923':ink} weight={600} anchor="middle">{d}</T></g>)}
 <T x={18} y={169} size={14} weight={600}>Friday, December 18</T>{[['Breakfast','Eggs, sourdough & coffee','420 kcal'],['Lunch','Salmon, rice & cucumber','510 kcal'],['Snack','Apple & yogurt','180 kcal']].map(([k,v,c],i)=><g key={k}><B x={16} y={181+i*66} w={224} h={58} r={13}/><T x={28} y={200+i*66} size={12} color={peach} weight={600}>{k}</T><T x={228} y={200+i*66} size={10} color={muted} anchor="end">{c}</T><T x={28} y={220+i*66} size={12}>{v}</T></g>)}<Nav active={1}/></>;
}
function Review() {
 return <><T x={18} y={36} size={20} weight={650}>Nutrition review</T><T x={18} y={59} size={12} color={muted}>Today’s progress</T><Energy y={75}/><Metrics y={241}/><B x={16} y={359} w={224} h={45} r={13} fill="url(#solCoach)"/><T x={29} y={379} size={12} weight={600}>A gentle focus</T><B x={29} y={388} w={151} h={6} r={3} fill="#76697b"/></>;
}
function Detail() {
 return <><T x={18} y={35} size={21} weight={650}>Meal details</T><T x={18} y={61} size={12} color={muted}>Friday, December 18</T><B x={16} y={79} w={224} h={108} r={16}/><T x={30} y={103} size={15} color={peach} weight={600}>Lunch</T><T x={30} y={125} size={13} weight={600}>Salmon, rice & cucumber</T><B x={30} y={140} w={166} h={7} r={4} fill="#76697b"/><B x={30} y={153} w={120} h={7} r={4} fill="#76697b"/>
 <T x={18} y={214} size={15} weight={600}>Nutrition estimate</T>{[['Calories','510 kcal'],['Protein','32 g'],['Fiber','4 g'],['Saturated fat','3 g']].map(([k,v],i)=><g key={k}><B x={16} y={225+i*37} w={224} h={31} r={9}/><T x={29} y={245+i*37} size={12} color={muted}>{k}</T><T x={226} y={245+i*37} size={12} weight={600} anchor="end">{v}</T></g>)}<B x={16} y={385} w={224} h={24} r={9} fill="url(#solCoach)"/><T x={128} y={401} size={11} weight={600} anchor="middle">Edit meal</T></>;
}
function SolaceMockup({slide}) {
 const pairs=[[<Today/>,<Coach/>],[<Coach/>,<Review/>],[<Journal/>,<Detail/>]];
 const pair=pairs[slide] || pairs[0];
 return <svg className="sliderImg" role="img" aria-label={'Solace Nutrition '+['dashboard','coach','journal'][slide]+' mockup'} viewBox="0 0 900 525" style={{width:600,maxWidth:'100%',height:'auto',display:'block'}}>
 <defs><linearGradient id="solBg" x2="1" y2="1"><stop stopColor="#2d2032"/><stop offset=".55" stopColor="#242033"/><stop offset="1" stopColor="#182a3a"/></linearGradient><linearGradient id="solScreen" x2=".65" y2="1"><stop stopColor="#49252e"/><stop offset=".46" stopColor="#312036"/><stop offset="1" stopColor="#15131d"/></linearGradient><linearGradient id="solAccent"><stop stopColor="#ffaf76"/><stop offset=".55" stopColor="#db99b7"/><stop offset="1" stopColor="#93a1e4"/></linearGradient><linearGradient id="solCoach"><stop stopColor="#713a38"/><stop offset="1" stopColor="#43263f"/></linearGradient><filter id="solBlur" x="-40%" y="-100%" width="180%" height="300%"><feGaussianBlur stdDeviation="10"/></filter><clipPath id="solClip"><rect x="2" y="6" width="252" height="470" rx="30"/></clipPath></defs>
 <rect width="900" height="525" fill="url(#solBg)"/><g fontFamily="-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif"><Phone x={182} y={20}>{pair[0]}</Phone><Phone x={459} y={39} scale={.96}>{pair[1]}</Phone></g></svg>;
}
export default function Project({project}) {
 const [current,setCurrent]=useState(0);
 const isSolace=project.title==='Solace Nutrition';
 const length=project.pictures.length;
 if (!length) return null;
 return <div><div className="projectContainer"><div className="slider">
 {isSolace ? <SolaceMockup slide={current}/> : (/\.(png|jpe?g|svg)$/i.test(project.pictures[current]) ? <img className="sliderImg" src={project.pictures[current]} alt={project.title+' project screenshot '+(current+1)}/> : <video className="sliderImg" autoPlay loop><source src={project.pictures[current]} type="video/mp4"/></video>)}
 <div className="arrows"><FaArrowAltCircleLeft className="left-arrow" onClick={()=>setCurrent((current+length-1)%length)}/><FaArrowAltCircleRight className="right-arrow" onClick={()=>setCurrent((current+1)%length)}/></div>
 </div><div className="projectTextContainer"><h2 className="projectTitle">{project.title}</h2><p className="projectDescription">{project.description}</p>
 <a className="repoButton" style={{display:'inline-block',backgroundColor:'var(--deep-slate)',color:'var(--ink)',padding:'8px 20px',borderRadius:24,fontSize:20,textDecoration:'none'}} href={project.link===false?project.repository:project.link} target="_blank" rel="noreferrer">{project.link===false?'Visit repository':'Visit site'}</a>
 </div></div>{project.title!=='Movie Ratings'&&<hr className="portfolioHr"/>}</div>;
}
