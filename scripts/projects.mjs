import {svg,group,label,path,dot,range,num,save,pulseCSS,ink,muted,line,blue,grid,accent,planeTop} from './common.mjs';
export function section(title,en,w,m){
  const zh=m?32:29;
  const enX=24+zh*4+18;
  const textWidth=en.length*(m?14:13.4);
  return path('M4 11 v24',accent,5)+label(title,22,34,zh,ink,'bold',1)+label(en,enX,32,m?19:18,muted,'info',1.8)+
  path(`M${enX+textWidth+19} 23H${w-15}M${w-6} 18v10M${w-11} 23h10`,line,1.35);
}
const css=pulseCSS+`
@keyframes blades{to{transform:rotate(360deg)}}.blades{animation:blades 2s linear infinite}
@keyframes ping{0%{transform:scale(.14);opacity:1}94%,100%{transform:scale(1);opacity:0}}.ping{animation:ping 3s linear infinite}
`;
function hexacopter(){
  const arm=`<path d="M-4 -17V-54H4V-17" fill="var(--deck)" stroke="${blue}" stroke-width="1.6"/>
   ${dot(0,-53,21,'var(--deep)','stroke="'+blue+'" stroke-width="1.3"')}
   ${dot(0,-53,6,'var(--deck)','stroke="'+blue+'" stroke-width="1.2"')}
   <g transform="translate(0 -53)"><g class="blades"><path d="M-18 -1Q-18 -6 -6 -3L0 -1L18 0Q18 6 6 3L0 1Z" fill="${blue}"/></g></g>
   ${dot(0,-53,2.4,accent)}`;
  return `<g>${range(6,i=>'<g transform="rotate('+(i*60+30)+')">'+arm+'</g>')}
  <path d="M0 -24L18 -13L18 13L0 24L-18 13L-18 -13Z" fill="var(--deck)" stroke="${blue}" stroke-width="2"/>
  <path d="M0 -13L9 10L0 4L-9 10Z" fill="${accent}" class="blink"/></g>`;
}
function monitor(){
  return `<rect x="-69" y="-54" width="138" height="90" fill="var(--deck)" rx="8" stroke="${blue}" stroke-width="2"/>
  ${range(4,i=>path('M-58 '+(-40+i*20)+'H58',line,1))}
  ${range(6,i=>path('M'+(-50+i*20)+' -46v72',line,1))}
  ${path('M-65 24L-49 6L-24 14L7 -23L42 -6L62 -29',blue,1.8,'stroke-dasharray="5 6" class="march"')}
  ${dot(-49,6,3,blue)}${dot(-24,14,3,blue)}${dot(42,-6,3,blue)}
  <g transform="translate(7 -23)">${dot(0,0,29,'none','class="ping" stroke="'+accent+'" stroke-width="1.4"')}<path transform="rotate(42) scale(.54)" d="${planeTop}" fill="${accent}"/></g>
  ${path('M-14 37v15l-13 6h54L14 52V37M-18 52h36',blue,2)}`;
}
export const work=[
  {slug:'flightcontrol-firmware',title:'六旋翼飞控固件',mark:'',graphic:hexacopter,body:'基于 Zynq-7000 和 FreeRTOS 的六旋翼飞控固件，开发中。'},
  {slug:'flightcontrol-qgc',title:'无人机地面站',mark:'FORK',graphic:monitor,body:'QGroundControl 跨平台无人机地面站的个人分支。'},
];
export function projects(theme){
  const mobile=theme==='mobile',w=mobile?640:1120;
  save('index-'+theme,svg(w,49,'项目仓库',theme,section('项目仓库','REPOSITORIES',w,mobile)));
  for(const [i,p] of work.entries()){
    const h=mobile?208:162;
    const x=mobile?157:196;
    const y=mobile?66:70;
    const titleSize=mobile?31:32;
    const arrow=path('M-9 9L9 -9M-8 -9H9V8',blue,2.8);
    let body=group(mobile?69:90,h*.5,mobile?.79:.9,p.graphic());
    body+=label(p.slug,x,y,titleSize,ink,'title',-.3);
    if(p.mark)body+=group(x+(mobile?285:301),y-10,1,`<rect x="-4" y="-18" rx="5" width="65" height="30" fill="var(--deck)" stroke="${line}"/>`+label(p.mark,28,3,17,blue,'info',1.3,'middle'));
    body+=group(w-28,mobile?y-11:h/2,1.12,arrow);
    if(!mobile){
      body+=label(i?'QGroundControl':'Zynq-7000  /  FreeRTOS',x,114,21,blue,'info',.12);
      const a=x+(i?200:313);
      body+=path('M'+a+' 96v20',line,1.5);
      body+=label(i?'跨平台无人机地面站的个人分支':'面向六旋翼的飞控固件，开发中',a+23,114,22,muted,'body',.5);
    }else{
      body+=label(i?'QGroundControl':'Zynq-7000 / FreeRTOS',x,115,24,blue,'info',.15);
      body+=label(i?'跨平台无人机地面站的个人分支':'面向六旋翼的飞控固件，开发中',x,158,25,muted,'body',.3);
    }
    if(i===0) body+=path('M5 '+(h-1)+'H'+(w-5),grid,1.35);
    save((i?'qgc':'firmware')+'-'+theme,svg(w,h,p.slug+' · '+p.body,theme,body,css));
  }
}

