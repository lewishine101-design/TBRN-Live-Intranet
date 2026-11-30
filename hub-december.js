/* Isolated all-workspace December presentation. No shared-data, storage or access writes. */
(function(){
'use strict';
if(document.querySelector('.tbrn-december-snow'))return;
if(!document.querySelector('link[href*="hub-december.css"]')){
 const link=document.createElement('link');link.rel='stylesheet';link.href='hub-december.css?v=20261130-5';document.head.appendChild(link);
}
const snow=document.createElement('div');snow.className='tbrn-december-snow';snow.setAttribute('aria-hidden','true');snow.hidden=true;
for(let i=0;i<38;i++){const f=document.createElement('i');f.style.setProperty('--x',((i*37)%100)+'%');f.style.setProperty('--size',(2+i%3)+'px');f.style.setProperty('--alpha',(.3+(i%6)*.1).toFixed(2));f.style.setProperty('--time',(10+i%9)+'s');f.style.setProperty('--delay',(-i*1.17)+'s');f.style.setProperty('--drift',((i%7-3)*18)+'px');snow.appendChild(f);}
const grinch=document.createElement('button');grinch.type='button';grinch.className='tbrn-december-grinch';grinch.setAttribute('aria-label','Catch the Christmas Grinch');grinch.title='Catch the Christmas Grinch';grinch.hidden=true;
grinch.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path d=\"M18 117Q18 84 50 82Q83 84 88 117\" fill=\"#b72b39\" stroke=\"#6e1a24\" stroke-width=\"3\"/><path d=\"M21 94Q49 111 80 94\" fill=\"none\" stroke=\"#fff4de\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M22 35Q9 48 23 73L16 80L31 79Q49 100 71 80L85 84L79 72Q93 45 77 34Z\" fill=\"#80ba46\" stroke=\"#365c29\" stroke-width=\"2.5\"/><path d=\"M25 53Q36 43 47 57L43 63Q31 62 25 53ZM54 57Q67 44 78 53Q70 64 57 63Z\" fill=\"#ffe77c\"/><path d=\"M34 54L44 59M68 54L58 59\" stroke=\"#222a21\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M24 45Q36 41 47 51M54 51Q67 41 80 44\" stroke=\"#365c29\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"51\" cy=\"67\" rx=\"5\" ry=\"3\" fill=\"#355a25\"/><path d=\"M28 70Q49 91 75 70M28 70L25 76M75 70L79 75\" stroke=\"#305420\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M17 35Q24 5 60 7Q85 7 91 27L78 24L71 18L73 36Z\" fill=\"#c42438\" stroke=\"#771e28\" stroke-width=\"2\"/><circle cx=\"91\" cy=\"28\" r=\"8\" fill=\"#fff7e8\"/><path d=\"M13 36Q49 23 82 36L81 44Q45 31 16 47Z\" fill=\"#fff8e7\"/></svg>";
const catcher=document.createElement('button');catcher.type='button';catcher.className='tbrn-december-catcher';catcher.textContent='✦ Grinch Catcher';catcher.hidden=true;
const message=document.createElement('div');message.className='tbrn-december-message';message.setAttribute('role','status');message.hidden=true;
let timer,count=0,queued=false,observedGrid=null;
const layoutObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>schedule()):null;
function positionGrinch(){
 const home=document.getElementById('home'),grid=document.getElementById('categories');
 if(!home||!grid||grinch.hidden)return;
 if(layoutObserver&&observedGrid!==grid){if(observedGrid)layoutObserver.unobserve(observedGrid);layoutObserver.observe(grid);observedGrid=grid;}
 const cards=Array.from(grid.querySelectorAll('.catcard')).filter(card=>card.getClientRects().length);
 if(!cards.length)return;
 const rects=cards.map(card=>card.getBoundingClientRect());
 // Select the right edge of the first or last actual grid row, regardless of wrapping.
 const rowTop=count%2?Math.max(...rects.map(r=>r.top)):Math.min(...rects.map(r=>r.top));
 const target=rects.filter(r=>Math.abs(r.top-rowTop)<12).reduce((best,r)=>r.right>best.right?r:best);
 const origin=home.getBoundingClientRect(),width=grinch.offsetWidth,height=grinch.offsetHeight;
 if(!width||!height)return;
 // Artwork's vertical cutout is at 50% width; the palm is at about 38%.
 const left=target.right-origin.left-width*.50;
 const top=target.top-origin.top-height*.14;
 const nextLeft=Math.round(left)+'px',nextTop=Math.round(top)+'px';
 if(grinch.style.left!==nextLeft)grinch.style.left=nextLeft;
 if(grinch.style.top!==nextTop)grinch.style.top=nextTop;
}
window.addEventListener('resize',()=>schedule(),{passive:true});
function say(text){message.textContent=text;message.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{message.hidden=true},4200);}
catcher.addEventListener('click',()=>{say('Find the Grinch peeking around the operational cards!');grinch.focus({preventScroll:true});});
grinch.addEventListener('click',e=>{e.stopPropagation();count++;catcher.textContent='✦ Grinch Catcher · '+count;say('You caught me! Christmas is safe… for now.');positionGrinch();});
document.body.append(snow,catcher,message);
function sync(){
 queued=false;
 const home=document.getElementById('home'),welcome=document.getElementById('tbrnWelcome');
 const active=!!document.querySelector('.shell')&&!welcome;
 const homeVisible=active&&!!home&&!home.classList.contains('hidden')&&getComputedStyle(home).display!=='none';
 document.body.classList.toggle('tbrn-december-theme',active);
 document.body.classList.toggle('tbrn-december-home',homeVisible);
 if(snow.hidden===active)snow.hidden=!active;
 if(catcher.hidden===homeVisible)catcher.hidden=!homeVisible;
 if(grinch.hidden===homeVisible)grinch.hidden=!homeVisible;
 if(!homeVisible){message.hidden=true;return;}
 if(grinch.parentNode!==home)home.append(grinch);
 positionGrinch();
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(sync);}}
new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||r.target.id==='home'||r.target.id==='tbrnWelcome'))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
sync();
})();
