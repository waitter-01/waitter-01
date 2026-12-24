import {svg,group,label,path,dot,range,num,save,pulseCSS,ink,muted,line,blue,grid,accent,data} from './common.mjs';
import {section} from './projects.mjs';
const stats=JSON.parse(data('activity.json'));
if(stats.user!=='waitter-01'||stats.weeks.length!==26||stats.weeks.some(w=>!Number.isSafeInteger(w.count)||w.count<0))throw new Error('Invalid public calendar');
const total=stats.weeks.reduce((a,w)=>a+w.count,0);
const peak=Math.max(...stats.weeks.map(w=>w.count),1);
function alpine(w,h){
  let seed=3701;
  const rnd=()=>((seed=Math.imul(seed,16807)>>>0)%997)/997;
  function ridge(values,fill,edge,roughness){
    const pts=[];
    function split(x,y,z,k,r){
      if(z-x<3){pts.push([num(z),num(k)]);return;}
      const mid=(x+z)/2,level=(y+k)/2+(rnd()-.5)*r;
      split(x,y,mid,level,.62*r);split(mid,level,z,k,.62*r);
    }
    const px=i=>i*w/(values.length-1);
    const py=i=>h-values[i];
    pts.push([0,py(0)]);
    for(let i=1;i<values.length;i++)split(px(i-1),py(i-1),px(i),py(i),roughness);
    const p='M'+pts.map(v=>v.join(' ')).join('L');
    let crests='';
    for(let i=1;i<values.length-1;i++)if(values[i-1]<values[i]&&values[i+1]<values[i]){
      const x=px(i),y=py(i);
      crests+='<path d="M'+x+' '+y+'l-12 21 2 -9 -28 32 10 -18 -15 9Z" fill="'+edge+'" opacity=".34"/>';
    }
    return '<path d="'+p+'V'+h+'H0Z" fill="'+fill+'"/>'+path(p,edge,1.2,'opacity=".52"')+crests;
  }
  const sun=w*.77;
  const sunY=h-132;
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>
    ${range(60,i=>dot(num(rnd()*w),num(rnd()*(h-75)),num(1.25*rnd()+.21),blue,`class="blink" style="animation-delay:-${i%9}s;animation-duration:${3+i%6}s" opacity=".35"`))}
    ${dot(sun,sunY,99,'url(#glow)')}${dot(sun,sunY,40,'var(--orange)','opacity=".62"')}
    ${path(`M${sun-80} ${sunY+11}h124m-72 7h85m-92 -37h-42`,'var(--bg)',2,'opacity=".48"')}
    ${ridge([83,94,103,80,91,98,82,124,103,87,111,94,123,152,129,103,110,83,113,102],'var(--back)',blue,21)}
    ${ridge([91,122,81,65,83,55,70,78,60,50,66,91,81,119,80,90,111,149,104,117,90],'var(--slope)','var(--cyan)',17)}
    ${ridge([66,78,60,46,57,46,36,32,52,62,55,78,58,64,58,70,98,82,99],'var(--near)',blue,11)}
    ${ridge([57,36,31,26,27,20,21,30,26,34,41,40,32,43,49,42,61,51,67],'var(--deep)','var(--near)',8)}
  `;
}
export function flight(theme){
  const m=theme==='mobile',w=m?640:1120,h=m?323:294;
  const base=h-64,span=(w-84)/25,vert=m?103:96;
  const points=stats.weeks.map(({count,start},i)=>({x:num(42+span*i),y:num(base-vert*count/peak),count,start}));
  const d=points.map(({x,y},i)=>{
    if(!i)return 'M'+x+' '+y;
    return 'C'+num(x-span*.52)+' '+points[i-1].y+' '+num(x-span*.48)+' '+y+' '+x+' '+y;
  }).join('');
  const format=date=>date.replaceAll('-','.');
  const sky=`<linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--deck)"/><stop offset="1" stop-color="var(--slope)"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#ffbb86" stop-opacity=".55"/><stop offset="1" stop-color="#ff9866" stop-opacity="0"/></radialGradient>
    <clipPath id="edges"><rect width="${w}" height="${h}" rx="14"/></clipPath>
    <linearGradient id="wake"><stop stop-color="var(--sky)" stop-opacity="0"/><stop offset="1" stop-color="var(--sky)"/></linearGradient>
    <linearGradient id="foot" x2="0" y2="1"><stop stop-color="var(--deep)" stop-opacity="0"/><stop offset=".5" stop-color="var(--deep)" stop-opacity=".95"/><stop offset="1" stop-color="var(--deep)"/></linearGradient>`;
  const title=group(0,18,1,section('贡献记录','ACTIVITY',w,m));
  const metric=group(m?24:33,0,1,label(total,0,m?65:62,m?43:44,ink,'title',-.8)+
    label('次贡献',String(total).length*27+8,m?64:61,m?24:22,ink,'body',.2)+
    label('26 WEEKS',1,m?102:94,m?20:18,muted,'info',1.5));
  const dateLabel=format(points[0].start)+'  -  '+format(stats.asOf);
  let graph='';
  const used=[];
  for(const [idx,{x,y,start,count}] of points.entries()){
    const active=count>0;
    if(active)graph+=path('M'+x+' '+base+'V'+y,accent,1.65,'opacity=".7" stroke-dasharray="2 5"');
    if(active&&count>=1){
      const width=(m?14:12)*String(count).length+10;
      if(!used.some(([a,b,len])=>Math.abs(x-a)<(width+len)/2+3&&Math.abs(y-b)<27)){
        graph+=label(count,x,y-17,m?23:20,ink,'info',0,'middle');
        used.push([x,y,width]);
      }
    }
    graph+=dot(x,y,active?5.5:2.6,active?accent:blue,'stroke="var(--deep)" stroke-width="1.5"');
    if(active)graph+=dot(x,y,10,'none','stroke="'+accent+'" stroke-width="1.3" class="blink"');
    if(idx%5===0)graph+=label(start.slice(5).replace('-','/'),x,h-21,m?20:17.5,muted,'info',0,'middle');
  }
  const jet=`<g transform="translate(${num(.65*w)} ${m?95:76}) rotate(-2)"><g class="cross">
    ${path('M-185 0H-14M-173 4H-15','url(#wake)',1.8)}
    <path d="M-22 -10L-15 -10L-6 -3L3 -3L-7 -15L-1 -15L14 -3H22Q29 -3 33 1Q33 4 18 5H-9Q-17 5 -22 -10Z" fill="${ink}"/>${dot(-20,-9,2,accent,'class="blink"')}</g></g>`;
  const css=pulseCSS+`
    @keyframes cross{0%{transform:translateX(-${num(.65*w-168)}px);opacity:0}15%,86%{opacity:1}100%{transform:translateX(${num(.46*w)}px);opacity:0}}.cross{animation:cross 22s -9s linear infinite}
    @keyframes trail{from{stroke-dashoffset:12}to{stroke-dashoffset:-100}}.trail{animation:trail 10s linear infinite}`;
  const inside=`<g clip-path="url(#edges)">${alpine(w,h)}
    ${path(d,'var(--deep)',5,'opacity=".72"')}${path(d,blue,2.6)}
    ${path(d,accent,2.7,'class="trail" pathLength="100" stroke-dasharray="9 91" opacity=".9"')}
    <rect x="0" y="${h-58}" width="${w}" height="58" fill="url(#foot)"/>
    ${graph}${jet}${metric}
    ${label(dateLabel,w-26,m?44:42,m?18.5:17.5,muted,'info',.2,'end')}</g>`;
  save('flight-'+theme,svg(w,h+88,'最近 26 周共 '+total+' 次贡献 · '+dateLabel,theme,title+group(0,88,1,inside),css,sky));
}

