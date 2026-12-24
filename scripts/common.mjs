import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
export const data=(name)=>readFileSync(new URL('data/'+name,root));
const fonts=JSON.parse(data('lettering.json'));
mkdirSync(new URL('assets/',root),{recursive:true});
export function save(name,content){
  writeFileSync(new URL('assets/'+name+'.svg',root),content+'\n');
}
export const num=x=>Math.round(x*100)/100;
export const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export function label(value,x,y,size,fill='var(--ink)',kind='info',tracking=0,anchor='start'){
  let defs='', advance=0;
  for(const char of Array.from(String(value))){
    const {units,glyphs}=fonts[kind];
    const glyph=glyphs[char];
    if (!glyph) throw new Error('Uncached glyph '+char+' in '+kind+'. Refresh tools/lettering.py.');
    const [w,d]=glyph;
    if(d)defs+='<path transform="translate('+num(advance)+' 0)" d="'+d+'"/>';
    advance+=w+tracking*units/size;
  }
  const span=advance*size/fonts[kind].units-tracking;
  const dx=anchor==='end'?span:anchor==='middle'?span/2:0;
  const s=+(size/fonts[kind].units).toFixed(7);
  return '<g aria-label="'+String(value).replaceAll('&','&amp;')+'" fill="'+fill+'" stroke="none" transform="translate('+num(x-dx)+' '+y+') scale('+s+' -'+s+')">'+defs+'</g>';
}
export const group=(x,y,scale,html)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+html+'</g>';
export const path=(d,stroke,width=1,props='')=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+'" '+props+'/>';
export const dot=(x,y,r,fill,props='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+props+'/>';
export const accent='var(--orange)', ink='var(--ink)', muted='var(--sub)', blue='var(--sky)', line='var(--edge)', grid='var(--grid)';
const dark='--bg:#0d1117;--ink:#edf4ff;--sub:#9db0c7;--sky:#7fcaff;--cyan:#93e5f4;--orange:#ff965b;--edge:#334356;--grid:#233143;--deck:#12283f;--deep:#091622;--back:#192d44;--slope:#223f5d;--near:#2c5778;';
const light='--bg:#ffffff;--ink:#172b42;--sub:#4b6481;--sky:#14639e;--cyan:#177d9f;--orange:#d5520d;--edge:#ccd8e5;--grid:#dee8f1;--deck:#e5f2ff;--deep:#f8fcff;--back:#e7f3fd;--slope:#d8eafa;--near:#c2ddef;';
export function svg(w,h,title,theme,content,css='',defs=''){
  const t=theme==='dark'?dark:light;
  const both=theme==='mobile'?'@media(prefers-color-scheme:dark){:root{'+dark+'}}':'';
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img"><title>'+title+'</title>\n<style>:root{'+t+'}'+both+'*{stroke-linejoin:round;stroke-linecap:round}'+css+'@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>\n<defs>'+defs+'</defs>\n'+content+'\n</svg>';
}
export const planeTop='M0 -25 Q3 -23 3.4 -18 L4 -7 L24 4 L24 8 L4 4 L2.5 16 L9 21 L9 23 L0 21 L-9 23 L-9 21 L-2.5 16 L-4 4 L-24 8 L-24 4 L-4 -7 L-3.4 -18 Q-3 -23 0 -25Z';
export function cap(x,y,scale,color){
  return group(x,y,scale,'<path fill="'+color+'" d="M0 0H48L39 7H5ZM8 11H34L26 18H13ZM16 22H28L22 31Z"/>');
}
export const pulseCSS='@keyframes blink{0%,30%,100%{opacity:.35}45%,61%{opacity:1}}.blink{animation:blink 2.6s ease-in-out infinite}@keyframes march{to{stroke-dashoffset:-44}}.march{animation:march 2.2s linear infinite}';

