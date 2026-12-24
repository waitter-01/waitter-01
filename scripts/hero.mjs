import {svg,group,label,path,dot,range,num,cap,planeTop,save,data,pulseCSS} from './common.mjs';
const jpeg='data:image/jpeg;base64,'+data('cover.jpg').toString('base64');
const orange='#ff9759';
function strobe(x,y,color,delay){
  return group(num(x),num(y),1,`<g class="beacon" style="animation-delay:${delay}s">
  ${dot(0,0,21,'url(#flare)')}${dot(0,0,5,color,'opacity=".63"')}${dot(0,0,2.4,'#fff')}
  ${path('M-21 0H21M0 -7V7','#fff',.85,'opacity=".7"')}</g>`);
}
function heading(x,y,scale){
  const ticks=range(27,i=>{
    const pos=(i-13)*13,main=((i-13)%5===0);
    return path(`M${pos} 0v${main?13:6}`,'#e5f5ff',1.3)+(main?label(90+(i-13)*2===90?'E':String(90+(i-13)*2).padStart(3,'0'),pos,32,14,'#fff','info',1,'middle'):'');
  });
  return group(x,y,scale,`<g mask="url(#fade)"><g class="course">${ticks}</g></g><path d="M-6 -13L0 -3L6 -13Z" fill="${orange}"/>`);
}
function paperRoute(){
  const d='M-10 383 C57 382 132 322 179 340 S167 390 157 363 C145 321 290 371 370 301';
  return `<g>
   ${path(d,'#b5d6f9',1.4,'stroke-dasharray="4 7" opacity=".58"')}
   ${path(d,orange,2.2,'class="light" pathLength="100" stroke-dasharray="12 88"')}
   ${dot(80,360,4,orange)}${dot(80,360,9,'none','stroke="'+orange+'" stroke-width="1.3" class="blink"')}
   <g transform="translate(370 301) rotate(48) scale(.76)"><path fill="#fbfcff" d="${planeTop}"/></g>
   </g>`;
}
export function hero(mobile){
  const w=mobile?640:1120,h=mobile?596:424;
  const imgW=mobile?1014:1120,imgX=mobile?-350:0,imgY=mobile?213:0,ratio=imgW/2040;
  const name='waitter-01';
  const defs=`<clipPath id="card"><rect width="${w}" height="${h}" rx="18"/></clipPath>
  <linearGradient id="sky" x1="0" y1="1" x2=".65" y2="0"><stop stop-color="#071b36"/><stop offset="1" stop-color="#173664"/></linearGradient>
  <linearGradient id="join" x2="0" y2="1"><stop stop-color="#15325b" stop-opacity="0"/><stop offset=".39" stop-color="#123059"/><stop offset=".68" stop-color="#123059"/><stop offset="1" stop-color="#123059" stop-opacity="0"/></linearGradient>
  <linearGradient id="blend"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".21" stop-color="#fff"/><stop offset=".79" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask maskUnits="userSpaceOnUse" id="fade" x="-144" y="-2" width="288" height="50"><rect x="-144" y="-2" width="288" height="50" fill="url(#blend)"/></mask>
  <radialGradient id="flare"><stop stop-color="white" stop-opacity=".85"/><stop offset="1" stop-color="#d9edff" stop-opacity="0"/></radialGradient>`;
  const css=pulseCSS+`
  @keyframes glide{0%{stroke-dashoffset:12;opacity:0}8%{opacity:1}65%{opacity:1}77%,100%{stroke-dashoffset:-100;opacity:0}}
  .light{animation:glide 6s linear infinite}
  @keyframes beacon{0%,4%,8%,95%,100%{opacity:0}2%,6%{opacity:1}}
  .beacon{animation:beacon 3.4s ease-in-out infinite}
  @keyframes course{0%,100%{transform:translateX(-26px)}50%{transform:translateX(33px)}}
  .course{animation:course 14s ease-in-out infinite}
  @keyframes arrive{from{transform:translateY(8px);opacity:.45}to{transform:translateY(0);opacity:1}}
  .arrive{animation:arrive 1s ease-out both}
  @keyframes drift{0%{transform:translate(0,0);opacity:0}12%{opacity:.9}65%,100%{transform:translate(-185px,49px);opacity:0}}
  .drift{animation:drift 11s ease-out infinite}
  `;
  const s=mobile?1.05:1;
  let body=`<g clip-path="url(#card)"><rect width="${w}" height="${h}" fill="url(#sky)"/>
   <image x="${imgX}" y="${imgY}" width="${imgW}" height="${mobile?383:h}" preserveAspectRatio="none" xlink:href="${jpeg}"/>
   ${mobile?'<rect y="36" width="640" height="264" fill="url(#join)"/>':''}
   ${range(37,i=>{
     const x=(i*241.2+165)%970, y=(i*i*8.5+15)%138;
     return dot(num(x),num(y),.55+i%4*.22,'#e4f4ff',`class="blink" style="animation-delay:-${i%8/3}s;animation-duration:${3+i%4}s" opacity=".5"`);
   })}
   ${mobile?'':group(538,37,1,`<g class="drift" opacity="0">${path('M0 0l51 -14','#a4caff',1,'opacity=".43"')}${dot(0,0,1.7,'#f4fbff')}</g>`)}
   ${heading(mobile?492:739,mobile?46:43,mobile?.81:.97)}
   ${strobe(imgX+777*ratio,imgY+574*(mobile?383:h)/771,'#ff7751',-.9)}
   ${strobe(imgX+1927*ratio,imgY+46*(mobile?383:h)/771,'#90ffec',-.9)}
   ${mobile?'':paperRoute()}
   ${group(mobile?40:54,mobile?40:51,s,cap(0,0,.79,orange)+label('FLIGHT SYSTEMS',51,20,18,'#d6ebff','info',3.2))}
   <g class="arrive">
   ${label(name,mobile?36:49,mobile?159:185,mobile?94:89,'#f6f9ff','title',-1.1)}
   ${label('飞行控制与嵌入式开发',mobile?41:56,mobile?221:246,mobile?30:28,'#e2f0ff','body',mobile?3.2:3)}
   </g>
  </g>`;
  save(mobile?'hero-mobile':'hero',svg(w,h,'waitter-01 · 飞行控制与嵌入式开发','dark',body,css,defs));
}

