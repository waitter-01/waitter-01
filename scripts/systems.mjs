import {svg,group,label,path,dot,range,num,save,pulseCSS,ink,muted,line,blue,grid,accent,planeTop} from './common.mjs';
const c='var(--cyan)',base='var(--deck)',deep='var(--deep)';
function pad(){
  let v='';
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    const x=i*59,y=j*68;
    v+=path(`M${x-3} ${y}h6m-3 -3v6`,line,1.3);
  }
  return v;
}
function hardware(){
  // A cutaway view of the processor, I/O pads and routed copper.
  let traces='',ports='';
  for(let i=0;i<8;i++){
    let p=i*7-24.5;
    let length=i>3?10+(7-i)*3:10+i*3;
    let shift=i>3?11:-11;
    let d=`M32 ${p}h${length}l12 ${shift}H76`;
    const t=path(d,blue,1.05)+(i%3===0?path(d,accent,2,'stroke-dasharray="5 39" class="march"'):'')+
      dot(76,p+shift,2.2,deep,'stroke="'+blue+'" stroke-width="1.15"')+path('M28 '+p+'h8',c,2.3);
    traces+=t+'<g transform="rotate(180)">'+t+'</g>';
    const t2=path(`M${p} 29v10l${i<4?-9:9} 10v12`,blue,1.2)+path('M'+p+' 27v6',c,2.6)+dot(p+(i<4?-9:9),61,2,blue);
    traces+='<g>'+t2+'</g><g transform="rotate(180)">'+t2+'</g>';
  }
  for(const x of [-80,80])for(const y of [-59,59])ports+=dot(x,y,6,deep,'stroke="'+blue+'" stroke-width="1.8"')+dot(x,y,2.1,blue);
  const b='<rect x="-92" y="-71" width="184" height="142" rx="9" fill="'+base+'" stroke="'+blue+'" stroke-width="1.9"/>';
  return `<g transform="translate(0 4) scale(.93)">
  <g transform="matrix(.86 .48 -.86 .48 0 7)">${b}</g>
  <g transform="matrix(.86 .48 -.86 .48 0 0)">${b}${ports}${traces}
  ${range(4,i=>`<g transform="rotate(${i*90})">${range(5,j=>`<rect x="${40+j*5}" y="45" width="2.8" height="10" fill="${blue}"/>`)}</g>`)}
  ${range(3,i=>`<rect x="${-12+i*10}" y="-65" width="6" height="5" fill="${accent}" class="blink" style="animation-delay:-${i*.4}s"/>`)}
  <rect x="-29" y="-29" width="58" height="58" rx="4" fill="${deep}" stroke="${blue}" stroke-width="2"/>
  </g>
  <g transform="matrix(.86 .48 -.86 .48 0 -8)">
  <rect x="-29" y="-29" width="58" height="58" rx="4" fill="${deep}" stroke="${c}" stroke-width="2"/>
  <rect x="-21" y="-21" width="42" height="42" rx="3" fill="${base}" stroke="${blue}" stroke-width="1.2"/>
  ${dot(-16,-16,2.3,accent)}${label('SoC',0,7,18,c,'title',0,'middle')}
  </g></g>`;
}
function control(){
  const plane='M0 -63 C5 -61 7 -49 7 -40L7 -21L95 4L100 12L95 14L8 3L5 36L30 48L31 54L3 50L0 57L-3 50L-31 54L-30 48L-5 36L-8 3L-95 14L-100 12L-95 4L-7 -21L-7 -40C-7 -49 -5 -61 0 -63Z';
  return `<g>
    ${dot(0,0,80,'none','stroke="'+line+'" stroke-width="1.3"')}${dot(0,0,60,'none','stroke="'+blue+'" opacity=".45" stroke-width="1" stroke-dasharray="3 5"')}
    ${range(72,i=>`<g transform="rotate(${i*5})">${path('M0 -80v'+(i%6?4:10),i%6?line:blue,i%6?1.2:1.8)}</g>`)}
    ${path('M0 -92V87M-120 0H120',blue,1,'opacity=".55" stroke-dasharray="10 5 2 5"')}
    <path d="M-6 -89H6L0 -79Z" fill="${accent}"/>
    <g class="bank">
    <path d="${plane}" fill="${base}" stroke="${blue}" stroke-width="2"/>
    ${path('M-7 -21L-8 3M7 -21L8 3M-91 9L-20 0M91 9L20 0M-51 -4L-50 9M51 -4L50 9M-5 36L0 45L5 36M-3 50L0 45L3 50',blue,1.15)}
    <path d="M0 -52Q-6 -47 -4 -27Q0 -32 4 -27Q6 -47 0 -52Z" fill="${blue}"/>
    ${path('M0 -24V34',c,1.2)}
    ${dot(-96,9,3,accent,'class="blink"')}${dot(96,9,3,accent,'class="blink"')}
    </g>
    <g class="turn">${path('M-44 -67 A80 80 0 0 1 34 -72',accent,2.6)}${dot(34,-72,3.6,accent)}</g>
  </g>`;
}
function simulation(){
  const pt=(x,y)=>{
    const hill=(u,v,z,s)=>z*Math.exp(-((x-u)**2+(y-v)**2)/s);
    return num(6.75*(x-y))+' '+num(7+3.17*(x+y)-hill(-3,-4,70,19)-hill(4,1,40,10)-hill(-4,5,28,11)+1.7*Math.sin(x+y));
  };
  const row=i=>range(19,j=>(j?'L':'M')+pt(j-9,i-9));
  const col=i=>range(19,j=>(j?'L':'M')+pt(i-9,j-9));
  const trail='M-101 -11Q-68 -108 5 -69T102 -52';
  return `<g transform="translate(0 13)">${range(18,i=>'<path d="'+row(i)+'L'+range(19,j=>pt(9-j,i-8)+' ')+'Z" fill="'+base+'" stroke="none"/>')}
  ${range(19,i=>path(row(i),blue,i%3===0?1.4:.85,'opacity=".84"')+path(col(i),blue,i%3===0?1.3:.8,'opacity=".8"'))}
  ${path('M-101 -11V10M102 -52V15',muted,1,'stroke-dasharray="2 4"')}
  ${path(trail,accent,1.85,'stroke-dasharray="6 5" class="march"')}
  ${dot(-101,-11,4,accent)}${dot(102,-52,4,accent,'class="blink"')}
  <g class="sweep"><path transform="translate(38 -56) rotate(102) scale(.65)" d="${planeTop}" fill="${accent}" stroke="var(--bg)" stroke-width="1.7"/></g></g>`;
}
const css=pulseCSS+`
@keyframes bank{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(13deg)}}.bank{animation:bank 8s ease-in-out infinite}
@keyframes turn{to{transform:rotate(360deg)}}.turn{animation:turn 21s linear infinite}
@keyframes sweep{0%,100%{transform:translate(-14px,-5px)}50%{transform:translate(10px,2px)}}.sweep{animation:sweep 5s ease-in-out infinite}
`;
export function systems(theme){
  const mobile=theme==='mobile';
  const items=[
    [hardware(),'嵌入式硬件','Zynq-7000 / FPGA'],
    [control(),'飞行控制','PX4 / C++ / FreeRTOS'],
    [simulation(),'飞行仿真','SITL / HIL / Python'],
  ];
  let body='';
  for(const [i,[drawing,title,stack]] of items.entries()){
    const center=num(1120/6*(i*2+1));
    const x=mobile?139:center,y=mobile?118+i*200:122;
    body+=group(x,y,mobile?.87:.94,pad()+drawing);
    body+=label(title,mobile?294:x,mobile?y-6:261,mobile?32:27,ink,'bold',1.2,mobile?'start':'middle');
    body+=label(stack,mobile?294:x,mobile?y+37:300,mobile?23.5:19.2,muted,'info',.03,mobile?'start':'middle');
    if(i!==2)body+=path(mobile?'M24 '+(y+100)+'H616':'M'+num((i+1)*1120/3)+' 61v218',line,1.2);
  }
  save('systems-'+theme,svg(mobile?640:1120,mobile?643:350,'嵌入式硬件、飞行控制与飞行仿真',theme,body,css));
}

