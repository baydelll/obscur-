
const $=s=>document.querySelector(s),art=i=>$('.s'+i),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
function scene(id,i,len=0){
 let b=document.createElement('section'),a=art(i)
 a.before(b);b.id=id;b.append(a)
 if(len){let wrap=document.createElement('article');b.before(wrap);wrap.append(b);wrap.style.paddingBottom=len+'svh';b.className='pin';b.style.setProperty('--half',a.viewBox.baseVal.height/51.2+'vw')}
 return b
}
const home=scene('home',9),how=scene('how',8,216),coins=scene('coins',7),types=scene('types',6,155),box=scene('box',5,52),stamp=scene('stamp',4,65),ritual=scene('ritual',3,95),reviews=scene('reviews',1),faq=scene('faq',0),foot=scene('foot',2)
reviews.append($('.quotes'));faq.append($('#answers'))
types.append(art(10),art(11))
let copy=art(10).querySelector('.buy').cloneNode(true)
copy.querySelector('mask').remove();art(11).append(copy)
const go=y=>reduce?scrollTo(0,y):travel(y,850),abs=b=>b.getBoundingClientRect().top+scrollY
function hit(b,label,x,y,w,h,fn,cls){
 let el=document.createElement(b===home&&cls?.startsWith('n')?'a':'button');el.className='hit';el.ariaLabel=label;el.setAttribute('aria-label',label)
 el.style.cssText='left:'+x/25.6+'%;top:'+y/25.6+'cqw;width:'+w/25.6+'%;height:'+h/25.6+'cqw'
 el.onclick=fn
 if(cls){let wave=v=>b.querySelectorAll('.'+cls).forEach(n=>n.classList.toggle('shiver',v));el.onmouseenter=el.onfocus=()=>wave(true);el.onmouseleave=el.onblur=()=>wave(false)}
 b.append(el);return el
}
for(let b of [home,foot]){
 let xs=[710,896,1172,1364,1685,1860]
 const ids=['seals','how','types','stamp','reviews']
 ids.forEach((id,i)=>{
  const link=hit(b,['О печати','Как это работает','Виды теней','Как устроена печать','Отзывы'][i],xs[i],b===home?158:55,xs[i+1]-xs[i],90,e=>{
   e.preventDefault()
   navigate(id)
   link.blur()
  },'n'+i)
  if(b===home)link.href='#'+id
 })
}
function navigate(id){
 const places={seals:()=>position(0,3),how:()=>position(0),types:()=>position(1),stamp:()=>position(3),reviews:()=>abs(reviews)}
 if(places[id])go(places[id]())
}
const dialog=$('dialog'),form=$('form'),sel=$('select'),msg=$('[role=status]'),send=$('form button')
$('#close').onclick=()=>dialog.close()
const fmt=t=>new Date(t).toLocaleString('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})
function book(){
 form.hidden=false
 form.reset()
 sel.replaceChildren(new Option('Выбери дату и время',''))
 for(let i=1;i<=14;i++)for(let h of [9,12,15,18]){
 let t=(Math.floor((Date.now()+10800000)/86400000)+i)*86400000+h*3600000
 sel.add(new Option(fmt(t),t))}
 msg.textContent='Демонстрация формы. Данные не отправляются.'
 dialog.showModal()
}
for(let [b,x,y] of [[home,205,1010],[types,2010,1010],[stamp,1690,1340]])hit(b,'Приобрести',x,y,410,158,book,'buy')
form.onsubmit=e=>{e.preventDefault();form.hidden=true;msg.textContent='Выбрано время — '+fmt(+sel.value)+' по Москве. Это демонстрация, запись не создана.';form.reset()}
const clamp=v=>Math.max(0,Math.min(1,v))
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const panels=[how,types,box,stamp,ritual], steps=[3,2,1,1,2]
const sheet=art(8),layer=sheet.firstElementChild,parts=Array.from(layer.children),letters=parts.slice(13,20).reverse(),seals=parts.slice(-3)
sheet.setAttribute('viewBox','0 1440 2560 1440')
layer.removeAttribute("clip-path")
how.append(coins)
coins.querySelectorAll('.coin').forEach(t=>t.remove())
const labels=Array.from(art(7).firstElementChild.children)
labels[0].remove()
const glows=parts.slice(-6,-3)
const targets=[[636.5,487.5,647],[1283.5,487.5,647],[1926,488,638]]
const origins=[[2560,1111,1272],[-5,1111,1272],[1280,2498,1254]]
const stages=panels.map((b,i)=>{
 let wrap=b.parentElement,frame=document.createElement('div')
 frame.className='frame';wrap.prepend(frame);frame.append(b)
 wrap.style.paddingBottom='0';wrap.style.height=(100+steps[i]*72)+'svh'
 b.style.maxWidth=2560/b.firstElementChild.viewBox.baseVal.height*100+'svh'
 return wrap
})
function distance(i){return (stages[i].offsetHeight-stages[i].firstChild.offsetHeight)/steps[i]}
function position(i,t=0){return abs(stages[i])+distance(i)*t}
function phase(i){return Math.max(0,Math.min(steps[i],(scrollY-abs(stages[i]))/distance(i)))}
function choose(i){go(position(1,i))}
let active=-1
let tabs=['Телохранитель','Компаньон','Лазутчик'].map((name,i)=>{
 hit(coins,name,310+647*i,133,646,780,()=>choose(i))
 return hit(types,name,0,290,200,116,()=>choose(i))})
function show(i){
 if(active===i)return;active=i
 let xs=[[1500,1796,1960,2150],[1500,1737,1947,2140],[1500,1737,1902,2140]][i]
 tabs.forEach((t,j)=>{art([6,10,11][j]).classList.toggle('away',i!==j);t.style.left=xs[j]/25.6+'%';t.style.width=(xs[j+1]-xs[j])/25.6+'%';t.setAttribute('aria-pressed',j===i)})
}
const up=$('#up');up.onclick=()=>go(0)
const order=[0,2,1]
function hover(el,targets){
 for(let event of ['pointerenter','pointerleave','focus','blur'])el.addEventListener(event,()=>targets.forEach(t=>t.classList.toggle('lit',event==='pointerenter'||event==='focus')))
}
Array.from(coins.querySelectorAll('button')).forEach((el,i)=>hover(el,[seals[i],...labels.slice(4+3*i,7+3*i)]))
tabs.forEach((el,i)=>hover(el,Array.from(types.querySelectorAll('svg')).flatMap(s=>Array.from(s.firstElementChild.children).slice((s===art(6)?40:4)+3*i,(s===art(6)?43:7)+3*i))))
function magic(t){
 let erase=ease((t-.05)/.88),advance=ease(t-1),join=ease(t-2),offset=1050*advance
 for(let j of [7,9,...Array.from({length:35},(_,i)=>20+i)])parts[j].style.opacity=ease(advance*2)
 for(let j of [1,3,4,6,10,12,...Array.from({length:27},(_,i)=>55+i)])parts[j].style.opacity=1-ease(advance*2)
 let group=layer.querySelector('.words')
 if(!group){
  group=document.createElementNS(sheet.namespaceURI,'g');group.classList.add('words');layer.insertBefore(group,parts[1]);group.append(...parts.slice(1,-6))
 }
 group.setAttribute('transform','translate(0 '+(-offset)+')')
 group.style.opacity=1-ease((t-2)/.48)
 letters.forEach((l,i)=>{
  let f=clamp(erase*1.65-i*.105)
  l.style.opacity=1-f;l.style.transform='translate('+((i-3)*13*f)+'px,'+(-70*f*f)+'px)'
  l.style.filter=f>0&&f<1?'blur('+f*9+'px)':'none'
 })
 coins.style.opacity=ease((t-2.58)/.4);coins.inert=t<2.93
 seals.forEach((s,i)=>{
  let [x,y,w]=origins[i],[u,v,z]=targets[i],arc=Math.sin(Math.PI*join)
  let dx=(u-x)*join,dy=-offset*(1-join)+(v+75.5-y)*join+[-300,220,15][i]*arc
  let rot=(i===1?-1:1)*(105*erase+90*advance+165*join)
  s.style.transform='translate('+dx+'px,'+dy+'px) rotate('+rot+'deg) scale('+(1+(z/w-1)*join)+')'
 })
 glows.forEach(g=>{g.style.opacity=1-join;g.setAttribute('transform','translate(0 '+(-offset)+')')})
}
function draw(){
 up.hidden=scrollY<innerHeight*.45
 magic(phase(0))
 show(Math.round(phase(1)))
 let r=phase(4),p=(ease(r)+ease(r-1))/2
 $('.track').style.transform='translateX('+(-1633*p)+'px)'
 let q=ease(phase(3));stamp.querySelectorAll('.handle').forEach(t=>t.style.transform='translate('+(-30.73*(1-q))+'px,'+45*(1-q)+'px)')
 $('.face').style.transform='translate('+48*(1-q)+'px,'+(-88*(1-q))+'px)'
 let f=ease(phase(2)),parcel=$('.parcel');parcel.style.transformOrigin='1281px 7113px';parcel.style.transform='translateX('+420*(1-f)+'px) scale('+(1-.435*f)+')'
}
let tick=false;function update(){if(!tick)requestAnimationFrame(()=>{tick=false;draw()});tick=true}
addEventListener('scroll',update);addEventListener('resize',update);draw()
let anim=0,last=0,locked=false,accumulated=0
function travel(to,ms){
 cancelAnimationFrame(anim)
 let from=scrollY,start=performance.now();locked=true
 function step(now){
  let x=clamp((now-start)/ms)
  scrollTo(0,from+(to-from)*(.5-.5*Math.cos(Math.PI*x)))
  if(x<1)anim=requestAnimationFrame(step)
  else {anim=0;locked=false;draw()}
 }
 anim=requestAnimationFrame(step)
}
function advance(dir){
 let stops=[0,...stages.flatMap((_,i)=>Array.from({length:steps[i]+1},(_,j)=>position(i,j))),abs(reviews)]
 if(scrollY>=abs(reviews)-2&&dir>0||scrollY>abs(reviews)+3)return false
 let to=dir>0?stops.find(y=>y>scrollY+2):stops.reverse().find(y=>y<scrollY-2)
 if(to==null)return false
 travel(to,Math.abs(to-scrollY)>innerHeight*.85?790:990);return true
}
if(!reduce){
 addEventListener('wheel',e=>{
  if(dialog.open||e.ctrlKey||Math.abs(e.deltaY)<Math.abs(e.deltaX)||!e.deltaY)return
  let now=performance.now(),gap=now-last;last=now
  if(locked){e.preventDefault();return}
  if(scrollY<abs(reviews)-2&&Math.abs(e.deltaY)<45){if(gap>140||Math.sign(accumulated)!==Math.sign(e.deltaY))accumulated=0;accumulated+=e.deltaY;if(Math.abs(accumulated)<35){e.preventDefault();return}accumulated=0}
  if(advance(Math.sign(e.deltaY)))e.preventDefault()
 },{passive:false})
 addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('button,summary')&&e.key===' ')return
  let dir=({ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1,' ':e.shiftKey?-1:1})[e.key]
  if(dir&&(locked||advance(dir)))e.preventDefault()
 })
 let touch
 addEventListener('touchstart',e=>{touch=e.touches.length===1&&!dialog.open&&scrollY<abs(reviews)-2?e.touches[0].clientY:null},{passive:true})
 addEventListener('touchmove',e=>{
  if(touch==null||e.touches.length!==1)return
  if(e.cancelable)e.preventDefault()
  let delta=touch-e.touches[0].clientY
  if(!locked&&Math.abs(delta)>30&&Number.isFinite(touch)){advance(Math.sign(delta));touch=NaN}
 },{passive:false})
}
if(['seals','how','types','stamp','reviews'].includes(location.hash.slice(1)))navigate(location.hash.slice(1))
const belt=$('.belt'),carousel=$('.quotes'),items=[...belt.children],counter=$('.controls output')
let current=0,sliding=false
function refreshQuotes(){
 const visible=Number(getComputedStyle(carousel).getPropertyValue('--count'))
 Array.from(belt.children).forEach((el,i)=>el.setAttribute('aria-hidden',i>=visible))
 counter.value=String(current+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0')
}
function slide(direction){
 if(sliding)return
 sliding=true
 const width=belt.firstElementChild.getBoundingClientRect().width
 if(direction<0)belt.prepend(belt.lastElementChild)
 const move=belt.animate([{transform:'translateX('+(direction<0?-width:0)+'px)'},{transform:'translateX('+(direction>0?-width:0)+'px)'}],{duration:reduce?0:520,easing:'cubic-bezier(.22,.74,.22,1)'})
 move.onfinish=()=>{
  if(direction>0)belt.append(belt.firstElementChild)
  current=(current+direction+items.length)%items.length
  refreshQuotes();sliding=false
 }
}
carousel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(e.key==='ArrowRight'?1:-1)}}
let origin
belt.addEventListener('touchstart',e=>origin=e.touches[0],{passive:true})
belt.addEventListener('touchend',e=>{
 if(!origin)return
 const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY
 if(Math.abs(dx)>Math.max(35,Math.abs(dy)))slide(dx<0?1:-1)
 origin=null
})
addEventListener('resize',refreshQuotes);refreshQuotes()
let timer,visibleReviews=false
function cycle(){
 clearInterval(timer)
 if(visibleReviews&&!document.hidden&&!reduce&&!origin&&!dialog.open)
  timer=setInterval(()=>slide(1),6000)
}
new IntersectionObserver(([entry])=>{
 visibleReviews=entry.isIntersecting&&entry.intersectionRatio>=.3
 cycle()
},{threshold:[0,.3]}).observe(carousel)
document.addEventListener('visibilitychange',cycle)
carousel.addEventListener('keydown',cycle)
belt.addEventListener('touchstart',cycle,{passive:true})
belt.addEventListener('touchend',cycle)
belt.addEventListener('touchcancel',()=>{origin=null;cycle()})
dialog.addEventListener('close',cycle)
