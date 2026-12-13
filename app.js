const $=q=>document.querySelector(q)
const items=[
['Электроснабжение','Поиск неисправностей и ремонт проводки','При перебоях в нескольких помещениях проверим, какие точки относятся к общей линии. Определим повреждённый участок, согласуем отключение и объём ремонта. Заменим неисправные розетки и выключатели.','Какие помещения остались без питания? Повторяется ли проблема при работе оборудования?'],
['Освещение','Обслуживание линий и замена светильников','Осмотрим светильники и выключатели по зонам. Если погас целый ряд, проверим питание линии. Для замены групп светильников составим список по типам и количеству.','Сколько зон затронуто? Укажите высоту потолков и время доступа.'],
['Водоснабжение','Трубопроводы, соединения и запорная арматура','Осмотрим доступные участки труб, подводки и краны. Найдём место утечки, согласуем отключение воды для локального ремонта и проверим герметичность после него.','Где появились следы воды? Кто отвечает за доступ к узлу отключения?'],
['Канализация','Проверка сливных линий и устранение засоров','Проверим, где нарушен отвод воды. Устраним местный засор или заменим негерметичное соединение. Если проблема в общем стояке, укажем, какой участок передать управляющей компании.','Проблема на одном этаже или в нескольких санитарных узлах?'],
['Отопление','Осмотр контуров и локальный ремонт системы','Сопоставим жалобы по помещениям, осмотрим доступные трубы, арматуру и отопительные приборы. Определим, где нужен ремонт и какие отключения согласовать до начала работ.','Какие зоны прогреваются хуже? Есть ли следы протечки?'],
['Плановые осмотры','Обход помещений и перечень работ по приоритету','Составим маршрут обхода технических и рабочих зон. Отметим неисправности по помещениям, выделим срочные задачи и предложим график остальных работ.','Укажите количество корпусов, этажей и зоны с ограниченным доступом.']]
const modal=$('dialog'),body=$('#body'),photos=$('.photos'),pause=$('#pause')
let current=0,timer,x,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
function show(i){
 current=(i+7)%7
 photos.querySelectorAll('img').forEach((img,j)=>{img.classList.toggle('on',j===current);img.setAttribute('aria-hidden',j!==current)})
 $('#counter').textContent='0'+(current+1)+' / 07'
 clearTimeout(timer)
 if(playing&&!document.hidden&&!modal.open)timer=setTimeout(()=>show(current+1),current?5800:9000)
 pause.textContent=playing?'Ⅱ':'▶'
 pause.setAttribute('aria-label',playing?'Пауза':'Продолжить')
}
function openPanel(content){
 clearTimeout(timer)
 body.innerHTML=content
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$("#heading").tabIndex=-1;$("#heading").focus()
}
items.forEach(([name,desc,text,hint],i)=>{
 let img=new Image()
 img.src=(i+1)+'.webp';img.alt=name;photos.insertBefore(img,photos.querySelector('.controls'))
 const tile=document.querySelectorAll('#grid .tile')[i]
 tile.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 openPanel('<img alt="" src="'+(i+1)+'.webp"><div class="inner"><h2 id="heading">'+name+'</h2><p>'+text+'</p><strong>Что уточнить в заявке</strong><p>'+hint+'</p><a class="cta" href="service-'+(i+1)+'.html">Страница услуги ↗</a></div>')

 }

})
photos.prepend(photos.querySelector('.on'))
show(0)
const [prev,next]=photos.querySelectorAll('button')
prev.onclick=()=>show(current-1)
next.onclick=()=>show(current+1)
pause.onclick=()=>{playing=!playing;show(current)}
photos.ontouchstart=e=>x=e.touches[0].clientX
photos.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)show(current-Math.sign(dx))}
document.addEventListener('visibilitychange',()=>show(current))
$('#close').onclick=()=>modal.close()
modal.onclose=()=>show(current)
modal.onclick=e=>{if(e.target===modal)modal.close()}
const menu=$('#menu')
function toggle(){let on=$('nav').classList.toggle('open');menu.textContent=on?'×':'☰';menu.setAttribute('aria-expanded',on)}
menu.onclick=toggle
$('nav').onclick=()=>{if($('nav').classList.contains('open'))toggle()}
$('#print').onclick=()=>window.print()
const filters=document.querySelectorAll('.filters button')
filters.forEach((b,i)=>b.onclick=()=>{
 filters.forEach(el=>el.setAttribute('aria-pressed',el===b))
 document.querySelectorAll('.record').forEach(row=>row.hidden=!!i&&Number(row.dataset.level)!==i)
})
