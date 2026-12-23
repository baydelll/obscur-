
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
 let touch,startX,swipePanel
 addEventListener('touchstart',e=>{startX=e.touches[0]?.clientX;swipePanel=e.target.closest('#types,#ritual');touch=e.touches.length===1&&!dialog.open&&scrollY<abs(reviews)-2?e.touches[0].clientY:null},{passive:true})
 addEventListener('touchmove',e=>{
  if(touch==null||e.touches.length!==1)return
  if(e.cancelable)e.preventDefault()
  let delta=touch-e.touches[0].clientY
  const dx=startX-e.touches[0].clientX
  if(!locked&&swipePanel&&Number.isFinite(touch)&&Math.abs(dx)>Math.max(35,Math.abs(delta))){const i=swipePanel===types?1:4;go(position(i,Math.max(0,Math.min(2,Math.round(phase(i))+Math.sign(dx)))));touch=NaN;return}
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

// Progressive background blur. Each mask adds variance towards the bottom.
const compact=matchMedia('(max-width: 1050px), (max-aspect-ratio: 1/1)')
const css=document.createElement('style')
css.textContent=`
.frost{position:absolute;pointer-events:none;z-index:1}
.small{display:none}
@media(max-width:1050px),(max-aspect-ratio:1/1){
body{overflow-x:hidden}
section:not(#coins)>svg[class^=s],#coins,.pin>.hit,#home>.hit,#foot>.hit,.desktopFog{display:none!important}
.frame>.pin{max-width:none!important;width:100%;height:100svh}
.small{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:clamp(10px,2.4svh,32px);width:min(100%,660px);margin:auto;font-size:clamp(15px,3.8vw,21px);line-height:1.32}
.pin>.small,#home>.small{height:100svh;overflow:hidden;padding:3svh 4vw}
.small p{margin:0 auto;width:94%;max-width:32em;text-wrap:pretty}
.small nav{display:flex;flex-wrap:wrap;justify-content:center;gap:0 10px;font-size:clamp(13px,3.45vw,18px)}
.small nav button{min-height:36px;padding:0 2px}
.small .action{font-size:1.2em;min-height:44px;text-shadow:0 0 15px white}
.small .titleArt{position:relative;flex:none;max-width:100%}
.small .titleArt svg{position:static!important;display:block;width:100%;height:auto;overflow:visible}
.small .heroImage{width:100%;min-height:0;flex:1;background:url('91d3fa02e9.png') center 28%/auto 144% no-repeat;transform:scaleX(-1);mix-blend-mode:lighten;mask-image:linear-gradient(transparent,#000 6%,#000 85%,transparent)}
.small .logo{width:clamp(115px,30vw,175px)}
.small .picture{min-height:0;object-fit:contain;max-width:100%;max-height:42svh;mask-image:linear-gradient(black 85%,transparent)}
.small .choices{display:flex;width:100%;justify-content:space-evenly;font-size:clamp(13px,3.35vw,18px)}
.choices button{padding:10px 1px;color:#aaa}
.choices button[aria-pressed=true]{color:white;text-shadow:0 0 12px white}
.small .traits{font-size:.91em;color:#bbb}
.small .stageText{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3svh;width:90%;margin:auto}
.small .medals{position:absolute;inset:0;pointer-events:none}
.small .medals button{position:absolute;width:32%;padding:0;transform:translate(-50%,-50%);font-size:clamp(12px,3.2vw,17px)}
.small .medals img{display:block;width:100%}
.small .medals span{position:absolute;left:0;right:0;top:104%}
.small .stages{display:flex;width:100%;align-items:center}
.small .stages p{flex:0 0 100%;padding:8% 5%;background:radial-gradient(ellipse,#222,transparent 70%)}
.small .stages b{display:block;margin-bottom:1em;font-size:1.25em;font-weight:400}
.small .diagram{width:100%;min-height:0;max-height:39svh}
.small .notes{text-align:left;font-size:clamp(13px,2.1svh,1em);color:#ccc}
.small .notes strong{color:white}
#reviews .small,#faq .small,#foot .small{padding:7svh 4vw 3svh}
#foot .small{padding-bottom:8svh}
#up{font-size:17px;right:0;bottom:1%;background:#101010bd}
#answers{width:86%}
}
@media(max-height:700px) and (max-width:1050px){
.small{gap:9px;font-size:clamp(13px,2.4svh,16px)}.small .picture{max-height:33svh}.small nav button{min-height:30px}
}
@media(max-height:520px) and (orientation:landscape) and (max-width:1050px){
.small{font-size:14px;gap:6px}
#home .small,#types .small,#stamp .small,#box .small{padding-left:42%;max-width:100%;width:100%}
.small .heroImage,.small .picture,.small .diagram,.small .package{position:absolute;left:1%;width:39%!important;height:90%;max-height:90%}
.small .titleArt{max-width:65%}.small .action{min-height:30px}
.small .medals button{width:18%}.small .notes{font-size:12px}.small .stageText{width:71%}.small .stages{font-size:14px}
.small .stages p{padding:1% 10%}
.small nav,.small .choices{font-size:13px}
}
`
document.head.append(css)
const fogs=[]
function fog(parent,svg,scene,index,box,mobile){
 const panes=[]
 for(let j=0;j<4;j++){
  const el=document.createElement('div')
  el.className='frost'+(mobile?'':' desktopFog')
  const mask='linear-gradient(to bottom,transparent '+(12+j*20)+'%,black '+(38+j*20)+'%)'
  el.style.maskImage=mask;el.style.webkitMaskImage=mask
  if(j===0)el.style.backgroundColor='rgba(0,0,0,.01)'
  parent.append(el);panes.push(el)
 }
 fogs.push({parent,svg,scene,index,box,panes,mobile})
}
const zones=[[9,5,34],[8,55,70],[8,20,52],[8,13,20],[6,2,15],[10,18,27],[11,18,26],[5,5,33],[4,26,43],[3,5,22],[1,1,7],[0,1,13]]
const regions=[]
for(const [scene,indices] of [[9,[0]],[8,[0,1,2]],[6,[0]],[10,[0]],[11,[0]],[5,[0]],[4,[1,2,3,4]],[3,[0]],[1,[0]],[0,[0]]]){
 const svg=art(scene),shapes=svg.querySelectorAll('path[data-figma-bg-blur-radius="0"]')
 for(const index of indices){
  const coords=shapes[index].getAttribute('d').match(/-?[\d.]+/g).map(Number)
  const [x,bottom]=coords,top=coords[2]===x?coords[3]:coords[2],right=Math.max(...coords.filter(v=>v!==bottom&&v!==top))
  const box={x,y:top,width:right-x,height:bottom-top}
  fog(svg.parentElement,svg,scene,index,box,false)
  if(scene!==4||index===1)regions.push(box)
 }
}
function resizeFog(){
 for(const {parent,svg,box,panes,mobile,scene} of fogs){
  if(mobile!==compact.matches)continue
  const v=svg.viewBox.baseVal,k=svg.clientWidth/v.width
  const strength=Math.min(scene===9?4.55:17.3/2,box.height*.069)*k
  panes.forEach((el,j)=>{
   const blur='blur('+strength*Math.sqrt(2*j+1)/5+'px)'
   Object.assign(el.style,{left:(box.x-v.x)*k+'px',top:(box.y-v.y)*k+'px',width:box.width*k+'px',height:box.height*k+'px',backdropFilter:blur,webkitBackdropFilter:blur})
  })
 }
}
function mobilePanel(parent){
 const el=document.createElement('div');el.className='small';parent.append(el);return el
}
const ns='http://www.w3.org/2000/svg'
function graphic(parent,nodes,view,width,cls='titleArt'){
 const el=document.createElement('div');el.className=cls;el.style.width=width
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',view);el.append(svg);parent.append(el)
 for(const node of nodes){
  const c=node.cloneNode(true);c.removeAttribute('style');c.removeAttribute('id');svg.append(c)
 }
 return el
}
function title(parent,i,width){
 const [scene,a,b]=zones[i],box=regions[i]
 const nodes=(scene===8?parts:Array.from(art(scene).firstElementChild.children)).slice(a,b)
 const el=graphic(parent,nodes,[box.x-15,box.y-(scene===9?110:48),box.width+30,box.height+(scene===9?120:58)].join(' '),width)
 fog(el,el.firstChild,scene,0,box,true);return el
}
function add(parent,tag,html,cls=''){
 const e=document.createElement(tag);e.className=cls;e.innerHTML=html;parent.append(e);return e
}
function action(p){add(p,'button','[ приобрести ]','action').onclick=book}
const mh=mobilePanel(home),mf=mobilePanel(foot)
for(const p of [mh,mf]){
 graphic(p,[art(9).firstElementChild.children[34]],'1150 74 260 98','', 'logo')
 const nav=add(p,'nav','')
 ;['О печати','Как это работает?','Виды теней','Как устроена печать?','Отзывы'].forEach((label,i)=>add(nav,'button','[ '+label.toLowerCase()+' ]').onclick=()=>navigate(['seals','how','types','stamp','reviews'][i]))
}
add(mh,'div','','heroImage');title(mh,0,'100%')
add(mh,'p','Магические печати, которые отделяют твою тень от тела и превращают её в личного помощника.')
action(mh)
const ms=mobilePanel(how),first=add(ms,'div','','stageText'),second=add(ms,'div','','stageText'),third=add(ms,'div','','stageText')
title(first,1,'100%');add(first,'p','0.0<br>Ты подписываешь договор.')
const word=title(first,3,'55%');add(first,'p','Мы забираем. Такова плата.')
add(second,'p','0.1');title(second,2,'84%')
add(second,'p','На этом этапе определяется предназначение будущей тени. Каждый оттиск содержит уникальную комбинацию магических символов, формирующих её характер, способности и особенности поведения. От выбранной печати зависит, станет ли тень защитником, помощником или источником информации.')
add(third,'p','Всего существует три вида печатей, каждая из которых наделяет тень особым набором способностей.').style.transform='translateY(25svh)'
const names=['Телохранитель','Компаньон','Лазутчик'],medals=add(ms,'div','','medals')
const coinsM=names.map((n,i)=>{
 const b=add(medals,'button','<img alt="" src="'+['acaeb07ad4','d133a975cb','c003aa46dd'][i]+'.png"><span>'+n.toLowerCase()+'</span>')
 b.onclick=()=>choose(i);return b
})
const mt=mobilePanel(types),choices=add(mt,'div','','choices')
const buttons=names.map((n,i)=>{let b=add(choices,'button',n.toLowerCase());b.onclick=()=>choose(i);return b})
const pic=add(mt,'img','','picture'),titles=names.map((_,i)=>title(mt,4+i,['83%','65%','60%'][i]))
const desc=add(mt,'p',''),traits=add(mt,'p','','traits');action(mt)
const data=[
 ['294feccd44','Создан для тех, чья жизнь неразрывно связана с опасностью. Обладает решительным характером, повышенной силой и быстрой реакцией.','выполняет рискованные поручения|защищает имущество от угроз|оберегает от угроз'],
 ['c5b50c2c5d','Спокойная, исполнительная и терпеливая тень, созданная для облегчения повседневной жизни.','выполняет поручения|берёт на себя домашние заботы|составляет компанию'],
 ['93e6eb541b','Скрытная, наблюдательная и бесшумная тень. Способна сливаться с окружающей темнотой, оставаясь незаметной для посторонних.','проникает в закрытые помещения|собирает ценную информацию|подслушивает разговоры']]
const mb=mobilePanel(box);add(mb,'p','0.2');title(mb,7,'82%')
const pack=add(mb,'img','','package');pack.src='8ef9312d57.png';pack.style.width='100%';pack.style.objectFit='contain';pack.alt='Футляр с печатью'
add(mb,'p','После заключения договора и выбора оттиска OBSCURA подготавливает печать. Курьер доставляет её лично владельцу в запечатанном футляре, защищающем магические символы от преждевременной активации.')
const md=mobilePanel(stamp);title(md,8,'100%')
const diagram=document.createElementNS(ns,'svg');diagram.setAttribute('class','diagram');diagram.setAttribute('viewBox','800 8020 1020 1310')
for(const n of Array.from(art(4).firstElementChild.children).slice(43,52)){
 if(n.tagName==='mask')continue
 const c=n.cloneNode(true);c.removeAttribute('id');diagram.append(c)
}
md.append(diagram)
add(md,'p','<strong>Рукоять печати</strong> из обработанного металла позволяет безопасно отделить тень без сложных ритуалов.<br><br><strong>Замкнутый контур</strong> концентрирует силу печати и позволяет отделить тень от тела хозяина.<br><br><strong>Символы оттиска</strong> определяют характер, способности и предназначение тени.','notes');action(md)
const mr=mobilePanel(ritual);add(mr,'p','0.3');title(mr,9,'92%')
add(mr,'p','Ритуал проводится после получения печати при единственном источнике света.')
const slides=add(mr,'div','','stages')
;[['Подготовь пространство','Ритуал проводится в затемнённом помещении с единственным источником света, создающим чёткий силуэт тени.'],['Активируй печать','На тень наносится магический оттиск. Символы пробуждаются, наполняя тень магической силой и наделяя её выбранными способностями.'],['Готово. Тень отделилась','Тень теряет связь с физическим телом, приобретает собственную форму и способность двигаться самостоятельно.']].forEach(([h,p],i)=>add(slides,'p',(i+1)+'<b>'+h+'</b>'+p))
add(mr,'p','Подробная инструкция по выполнению ритуала идёт в комплекте с самой печатью.','traits')
for(const [parent,i,w] of [[reviews,10,'52%'],[faq,11,'72%']]){
 const header=mobilePanel(parent);parent.prepend(header);title(header,i,w)
}
let lastType=-1
function fit(){
 const t=phase(0),a=ease(t-1),j=ease(t-2)
 if(!compact.matches){
  lastType=-1
  for(const {scene,index,panes,mobile} of fogs){
   if(mobile)continue
   if(scene===8)for(const el of panes){
    el.style.transform='translateY('+(-1050*a*sheet.clientWidth/2560)+'px)'
    el.style.opacity=(1-ease((t-2)/.48))*(index===1?ease(a*2):index===2?1-ease((t-.05)/.88):1-ease(a*2))
   }
   if([6,10,11].includes(scene))for(const el of panes)el.style.opacity=Number(scene===[6,10,11][active])
  }
  return
 }
 first.style.opacity=1-a;second.style.opacity=a*(1-j);third.style.opacity=j
 word.style.opacity=1-ease(t)
 coinsM.forEach((b,i)=>{
  const left=[100,0,50][i],top=[79,79,112][i]
  b.style.left=(left+([17,50,83][i]-left)*j)+'%'
  b.style.top=(top-([67,67,19][i]*a))*(1-j)+43*j+'%'
  b.firstChild.style.transform='rotate('+120*t*(i===0?-1:1)+'deg) scale('+(1+(.55-.48*a)*(1-j))+')'
  b.lastChild.style.opacity=j;b.disabled=j<.98;b.style.pointerEvents=b.disabled?'none':'auto'
 })
 if(lastType!==active){
  lastType=active
  titles.forEach((el,i)=>{el.hidden=i!==active;buttons[i].setAttribute('aria-pressed',active===i)})
  const [src,info,list]=data[active]
  pic.src=src+'.png';pic.alt=names[active];desc.textContent=info;traits.innerHTML=list.split('|').map(v=>'[ '+v+' ]').join('<br>')
  if(!reduce)pic.animate([{opacity:.1},{opacity:1}],{duration:500})
  resizeFog()
 }
 pack.style.transform='translateX('+(1-ease(phase(2)))*47+'%)'
 diagram.querySelector('.face').style.transform=stamp.querySelector('.face').style.transform
 slides.style.transform='translateX('+(-100*(ease(phase(4))+ease(phase(4)-1)))+'%)'
}
const measure=new ResizeObserver(()=>{resizeFog();fit()})
fogs.forEach(({svg})=>measure.observe(svg))
addEventListener('resize',()=>{resizeFog();fit()})
addEventListener('scroll',()=>requestAnimationFrame(fit),{passive:true})
resizeFog();fit()
const narrowRules=document.createElement('style')
narrowRules.textContent=`
@media(max-width:1050px),(max-aspect-ratio:1/1){
#how>.small{width:100%;max-width:none;overflow:visible}#how .stageText{max-width:660px}#how .medals button{max-width:min(32%,31svh)}#how .medals{overflow:hidden}
#stamp .small{gap:clamp(6px,1.5svh,16px)}
.small .diagram{flex:1;min-height:0}
.small .notes{font-size:clamp(13px,2svh,18px)}
#types .small .picture{flex:1;min-height:0}
.small .picture,.small .heroImage{mask-image:linear-gradient(transparent,#000 6%,#000 85%,transparent),linear-gradient(to right,transparent,#000 12%,#000 88%,transparent);mask-composite:intersect}
#home .small .heroImage{mask-image:radial-gradient(ellipse at center,#000 54%,transparent 77%)}
}
@media(max-height:520px) and (orientation:landscape) and (max-width:1050px){
#stamp .small{gap:3px}.small .notes{font-size:12px}.small .titleArt{max-width:55%}
}
`
document.head.append(narrowRules)
