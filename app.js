const $=s=>document.querySelector(s)
const modal=$('dialog')
let en=false,filter='',dispose
const tr=(de,eng)=>en?eng:de
const name=p=>p[en?5:3]
const org=s=>s==='DIY'?tr('Eigenprojekt','Personal'):s
const image=(p,c)=>p[0]==='cap'&&c==='d'?'media/capfem.webp':p[0]==='wind'&&c!=='1'?'media/tunnel'+(c==='0'?0:Number(c)-1)+'.webp':'media/'+(p[0]==='picker'?'eth':p[0]==='trophy'?'pokal':p[0])+c+'.webp'
const aquariumLabels={
 tank:[
 ['Gesamtansicht','Full setup'],['Holzrahmen','Wooden frame'],['Passprobe','Test fit'],['Zwischenboden','Notched shelf'],['Blaues Licht','Blue lighting'],
 ['Scheiben ausrichten','Aligning the glass'],['Glaszuschnitt','Glass panels'],['Silikonfugen','Silicone seams'],['Kantenprofile','Edge profiles'],['Dichtheitsprüfung','Leak test'],
 ['Steinaufbau','Rock layout'],['Mattierte Rückwand','Frosted background'],['Bepflanzung','Planting'],['Hintergrundlicht','Backlighting']
 ],
 drawer:[
 ['Becken mit Rahmen','Framed tank'],['Glasbecken','Glass tank'],['Werkzeuge','Aquarium tools'],['Schubladenführung','Drawer runners'],
 ['Dunkle Oberfläche','Dark finish'],['Offene Schublade','Open drawer'],['Becken auf dem Gestell','Tank on the stand'],['Bepflanztes Becken','Planted tank']
 ]
}
const capLabels={
 a:['Deckel in der Form','Lid in mould'],b:['Varianten V1–V8','Versions V1–V8'],
 T:['Video · Dosentest','Video · Can test'],d:['FEM · Innendruck','FEA · Internal pressure'],
 e:['Angusspunkte','Gate locations'],f:['Fliessfronttemperatur','Flow front temperature'],
 g:['Handspritzguss','Manual injection moulding'],h:['Entformungsschräge','Draft angle'],
 i:['Ideenskizze','Concept sketch'],j:['Formeinsätze','Mould inserts'],k:['Glättung','Smoothing'],
 V:['Video · Füllzeit','Video · Fill time'],W:['Video · Verzug','Video · Warpage'],M:['3D','3D']
}
const windLabels={
 1:['Skizze','Sketch'],0:['Gesamtansicht','Overview'],2:['CAD und 3D-Druck','CAD and 3D printing'],
 3:['Impeller','Impeller'],4:['Düse','Nozzle'],5:['Gleichrichter','Flow straightener'],
 6:['Versuchsaufbau','Test setup'],7:['Anstellwinkel','Angle of attack'],8:['Testkörper','Test objects'],
 9:['Nebelzufuhr','Fog supply'],V:['Video · Windkanal','Video · Wind tunnel'],S:['Video · Strömungsabriss','Video · Stall']
}
const robotLabels={
 V:['Finale','Finals'],T:['Armtest','Arm test'],
 M:['3D · Pflücker','3D · Picker'],
 F:['3D · Setzarm','3D · Planting arm'],R:['3D · Ableger','3D · Unloader'],
 0:['Frontansicht','Front view'],1:['Sammelbehälter','Collection bin'],2:['Seitenansicht','Side view'],
 3:['Sechs Zwiebelhalter','Six onion holders'],4:['Setzmechanismus','Planting mechanism'],
 5:['Elektronik','Electronics'],6:['Prototyp des Pflückers','Picker prototype'],7:['Getriebemotor','Gear motor'],8:['Fertiger Roboter','Completed robot']
}
const trophyLabels=[
 ['Beleuchtet','Lit trophy'],['CAD','CAD'],['CNC 3018 Pro','CNC 3018 Pro'],
 ['Holzsockel','Wooden base'],['Schaltplan','Circuit sketch'],['Elektronik','Electronics'],['Montage','Assembly']
]
const labels={M:'3D',V:'Video'}
function openHexStory(p){
 const shot=(id,number,title,caption)=>{
  const [width,height]=[null,[1341,1200],[1109,1200],[1421,681],[1277,791],[1397,640],[2000,1500],[2000,1500],[2000,1500]][id]
  return `
  <figure>
   <a href="media/hex${id}.webp" target="_blank" rel="noopener" aria-label="${title} · ${tr('In voller Grösse öffnen','Open full size')}">
    <img src="media/hex${id}.webp" alt="${title}" width="${width}" height="${height}" ${id===7?'':'loading="lazy"'}></a>
   ${note(number,title,caption)}
  </figure>`
 }
 const note=(number,title,caption)=>`<figcaption><h3><span>${number}</span>${title}</h3><p>${caption}</p></figcaption>`
 show(`<small>FHNW</small><h2 id="title">${name(p)}</h2>
 <div class="hexStory">
 ${shot(7,'01',tr('Sechs Beine, 18 Servos','Six Legs, 18 Servos'),
 tr('Ich habe die Mechanik in Fusion 360 konstruiert, die Teile gedruckt und den Hexapod montiert. Mein Projektpartner übernahm die Elektronik und die Software.','I designed the mechanism in Fusion 360, printed the parts and assembled the hexapod. My teammate handled the electronics and software.'))}
 ${shot(6,'02',tr('Ein Bein am Tischrand','A Single Leg on the Workbench'),
 tr('Am weissen Prototyp sind die drei Gelenke gut zu erkennen. Ein Servo schwenkt das Bein, die beiden anderen heben den Fuss und verändern seine Reichweite.','The white prototype shows the three joints. One servo swings the leg, while the other two lift the foot and adjust how far it reaches.'))}
 <figure><div class="model">${tr('3D-Modell wird geladen …','Loading 3D model…')}</div>
 ${note('03',tr('Vom Bein zum ganzen Roboter','From One Leg to the Full Robot'),tr('Dreh das Modell, um zu sehen, wie die sechs Beine am Mittelteil sitzen. Mit + und − kannst du die Gelenke genauer ansehen.','Rotate the model to see how the six legs attach to the central frame. Use + and − to inspect the joints.'))}</figure>
 ${shot(3,'04',tr('Platz für die Elektronik','Making Room for Electronics'),
 tr('Im CAD habe ich die Platinen auf dem Träger angeordnet. Unter ihnen bleibt Platz für die Kabel, die zu den Servos führen.','I laid out the boards on their mount in CAD, leaving space underneath for the servo cables.'))}
 ${shot(4,'05',tr('35 Stunden und 30 Minuten Druckzeit','35 Hours and 30 Minutes of Printing'),
 tr('Für die Bauteile habe ich PETG und flexibles TPU verwendet. Auf dem Tisch liegen die Teile für die sechs Beine neben den beiden Rahmenplatten.','I printed the parts in PETG and flexible TPU. The parts for the six legs are laid out beside the two frame plates.'))}
 <div class="hexPair">
 ${shot(1,'06',tr('Unter der Abdeckung','Under the Cover'),
 tr('Die Kabel aller sechs Beine laufen in der Mitte zusammen. Zwei Servomodule steuern die 18 Antriebe an.','The cables from all six legs meet in the centre. Two servo controllers drive the 18 motors.'))}
 ${shot(2,'07',tr('Blick von unten','Underneath the Robot'),
 tr('Durch die Aussparung im unteren Rahmen ist der orangefarbene Akku zu sehen. Er sitzt zwischen den sechs Beinen.','The opening in the lower frame reveals the orange battery mounted between the six legs.'))}
 </div>
 ${shot(8,'08',tr('Die Füsse im Detail','A Closer Look at the Feet'),
 tr('An den hellen Fussspitzen sieht man, wo der Roboter den Boden berührt. Direkt dahinter sitzen die Gelenke mit ihren runden Abdeckungen.','The light-coloured tips show where the robot touches the floor. Just behind them are the round covers over the joints.'))}
 ${shot(5,'09',tr('Steuerung in Hexapod Studio','Control in Hexapod Studio'),
 tr('Mit R auf der Tastatur oder Y am Gamepad richtet sich der Roboter auf. In Hexapod Studio stellen wir Schrittlänge, Schrittfrequenz und Fusshöhe ein.','Pressing R on the keyboard or Y on the gamepad makes the robot stand up. In Hexapod Studio we set the stride length, step frequency and foot clearance.'))}
 <details><summary>${tr('Wie bleibt der Fuss beim Neigen am Boden?','How Does Each Foot Stay in Place as the Body Tilts?')}</summary>
 <p>${tr('Wir geben vor, wo jeder Fuss stehen soll. Wenn wir den Körper neigen, berechnet Hexapod Studio mit inverser Kinematik die drei nötigen Gelenkwinkel pro Bein. Das Bildschirmmodell zeigt alle 18 Sollwinkel. Die Software berücksichtigt die Nullstellung und Drehrichtung jedes Servos, bevor der ESP32 die Befehle an die beiden Servomodule sendet.','We specify where each foot should stay. As we tilt the body, Hexapod Studio uses inverse kinematics to calculate the three joint angles for each leg. The on-screen model shows all 18 target angles. The software accounts for the zero position and direction of each servo before the ESP32 sends commands to the two servo controllers.')}</p></details>
 <figure><video controls playsinline muted preload="metadata" aria-label="${tr('Hexapod in Bewegung','Hexapod in motion')}"><source src="media/hex.mp4#t=0.1" type="video/mp4"><source src="media/hex.webm#t=0.1" type="video/webm"></video>
 ${note('10',tr('Der Dreibeingang in Bewegung','The Tripod Gait in Motion'),tr('Drei Füsse tragen den Körper, während die anderen drei zum nächsten Aufsetzpunkt schwingen. Dann wechseln die Gruppen. So läuft der Hexapod vorwärts, rückwärts und seitwärts und kann sich auf der Stelle drehen.','Three feet support the body while the other three swing forward to their next footholds. Then the groups switch roles. This lets the hexapod walk forwards, backwards and sideways and turn in place.'))}</figure>
 </div>`)
 const root=$('.hexStory .model')
 const english=en
 const observer=new IntersectionObserver(async entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  observer.disconnect()
  try{
   const {view}=await import('./viewer.js?v=14')
   if(!root.isConnected)return
   const release=await view(root,'hex',english)
   if(!root.isConnected){release?.();return}
   root.querySelector('canvas').onwheel=null
   dispose=release
  }catch{
   root.innerHTML='<img src="hexapod-cad.png" alt="Hexapod">'
   root.nextElementSibling.querySelector('p').textContent=english?'The CAD drawing shows the six leg assemblies around the central frame.':'Die CAD-Zeichnung zeigt die sechs Beine rund um den Mittelteil.'
  }
 },{root:modal,rootMargin:'350px'})
 observer.observe(root)
 dispose=()=>observer.disconnect()
}
function render(){
 document.documentElement.lang=tr('de','en')
 document.title='Cosey Cuan | '+tr('Maschinenbau','Mechanical Engineering')
 $('#intro').textContent=tr('Ich studiere Maschinenbau an der FHNW. Hier zeige ich, was ich konstruiere, baue und teste.','I study mechanical engineering at FHNW. These are the mechanisms and prototypes I design, build and test.')
 $('#portfolioLabel').textContent=tr('Projektportfolio','Project Portfolio')
 $('#language span').textContent=tr('EN','DE')
 $('#language').ariaLabel=tr('Switch to English','Auf Deutsch wechseln')
 $('#close').ariaLabel=tr('Schliessen','Close')
 $('#heading').textContent=$('#navProjects').textContent=tr('Projekte','Projects')
 $('#areas').textContent=tr('Über mich','About me')
 const options=['','FHNW','ETH Zürich','SJF','DIY','M','V']
 $('#filters').innerHTML=options.map(o=>`<button aria-pressed="${o===filter}">${labels[o]||org(o)||tr('Alle','All')}</button>`).join('')
 Array.from($('#filters').children).forEach((button,i)=>button.onclick=()=>{
  filter=options[i];render();$('#filters').children[i].focus({preventScroll:true})
 })
 $('#cards').innerHTML=projects.map((p,i)=>{
  const [key,school,media]=p
  if(filter&&filter!==school&&!media.includes(filter))return ''
  const tags=[org(school),key==='aero'?'Work in Progress':'',media.includes('M')?'3D':'',media.includes('V')?'Video':''].filter(Boolean)
  return `<button class="card" data-index="${i}"><span class="picture ${key}"><img loading="lazy" src="${key==='wind'?'media/wind-cover.webp':image(p,media[key==='table'?2:0])}" alt=""><span><span class="projectLabel">${tags.join(' · ')}</span></span></span><b>${name(p)}</b></button>`
 }).join('')
}
function show(html){
 $('article').innerHTML=html
 modal.showModal()
 modal.scrollTop=0
}
function clearMedia(){
 dispose?.();dispose=null
 $('video')?.pause()
}
function openProject(p){
 const [key,school,media]=p
 if(key==='hex')return openHexStory(p)
 const src=key==='wind'?'<a href="https://inspiration.sjf.ch/dynamischer-auftrieb-und-stroemungswiderstand-eines-fluegelprofils/" target="_blank" rel="noopener">'+tr('Projekt bei Schweizer Jugend forscht','Swiss Youth in Science project')+'</a>':''
 show(`<small>${org(school)}${key==='aero'?' · Work in Progress':''}</small><h2 id="title">${name(p)}</h2><div id="stage"></div><div id="tabs"></div><p>${p[en?6:4]}</p>${src}`)
 const tabs=$('#tabs')
 const aquarium=aquariumLabels[key]
 if(aquarium){
  tabs.className='aquariumPhotos '+key
  tabs.insertAdjacentHTML('beforebegin','<div id="caption" aria-live="polite"></div>')
  const other=projects.find(item=>item[0]===(key==='tank'?'drawer':'tank'))
  const link=document.createElement('button')
  link.className='related'
  link.textContent=name(other)+' →'
  link.onclick=()=>{
   history.replaceState(null,'',other[0]==='tank'?'#aquarium':'#schublade')
   openProject(other)
   $('#close').focus({preventScroll:true})
  }
  $('article').append(link)
 }
 if(key==='lift'){
  const detail=document.createElement('p')
  detail.textContent=tr('Beim Drehen der Handkurbel verschiebt die Gewindespindel die oberen Scherengelenke entlang der Führungsschienen. Je kleiner der horizontale Abstand zwischen den Gelenken wird, desto steiler stehen die Scherenarme und desto höher steigt die Tischplatte. Aus der Armlänge und diesem Abstand berechnete ich die Hubhöhe.','Turning the hand crank drives a threaded spindle that moves the upper sliding joints along their guides. As the horizontal distance between the joints decreases, the arms stand more upright and the tabletop rises. I used the arm length and this distance to calculate the lift height.')
  $('article').append(detail)
 }
 if(key==='wind'){
  tabs.className='windTabs'
  tabs.insertAdjacentHTML('afterend',`<a href="media/sjf-2022.pdf" target="_blank" rel="noopener">${tr('SJF-Poster 2022 öffnen','Open 2022 SJF poster')} (PDF) ↗</a>`)
 }
 const aero=key==='aero'
 if(aero){
  tabs.className='aeroTabs'
  tabs.insertAdjacentHTML('beforebegin','<div id="caption" aria-live="polite"></div>')
  $('article').insertAdjacentHTML('beforeend',aeroDetails())
 }
 const robot=key==='picker'
 const photos=document.createElement('div')
 if(robot||aero){
  if(robot)tabs.className='robotTabs'
  photos.className='robotPhotos'
  tabs.append(photos)
 }
 let num=0
 for(const c of media){
  const btn=document.createElement('button')
  btn.textContent=labels[c]||tr('Bild ','Image ')+(++num)
  if(key==='trophy'&&c==='V')btn.textContent=tr('Frässimulation','Milling simulation')
  if(key==='trophy'&&trophyLabels[c])btn.textContent=tr(...trophyLabels[c])
  if(key==='lift'&&c!=='M')btn.textContent=tr(...[['Gesamtansicht','Overview'],['Top-down-Methode','Top-down design'],['Einzelteile','Components'],['Hubhöhe','Lift height']][c])
  if(key==='wind')btn.textContent=tr(...windLabels[c])
  if(key==='bunny')btn.textContent=tr(...({
   0:['Gesamtansicht','Overview'],1:['Innenraum','Interior'],2:['Tür und Riegel','Door and latch'],
   V:['Video · Dacharbeiten','Video · Roofing'],T:['Video · Gehege in Nutzung','Video · Enclosure in use']
  })[c])
  if(key==='cap')btn.textContent=tr(...capLabels[c])
  const photo=robot&&/\d/.test(c)
  if(robot)btn.textContent=tr(...robotLabels[c])
  if(aquarium)btn.textContent=tr(...aquarium[c.charCodeAt(0)-97])
  if(aero)btn.textContent=(c==='V'?'▶ ':/[A-Z]/.test(c)?'3D · ':'')+tr(...aeroLabels[c])
  if(photo||aquarium||(aero&&/[a-s]/.test(c))){
   btn.title=btn.textContent
   btn.innerHTML=`<img src="${image(p,c)}" alt="${btn.title}">`
   if(aquarium)tabs.append(btn)
   else photos.append(btn)
  }else tabs.append(btn)
  btn.onclick=async()=>{
   clearMedia()
   for(const item of tabs.querySelectorAll('button'))item.setAttribute('aria-pressed',item===btn)
   if(aquarium||aero)$('#caption').textContent=(media.indexOf(c)+1)+' / '+media.length+' · '+(btn.title||btn.textContent)
   const stage=$('#stage')
   const slide=(key==='cap'&&/[a-k]/.test(c))||(key==='lift'&&'123'.includes(c))||(key==='wind'&&/\d/.test(c))
   stage.classList.toggle('hexSlide',slide)
   stage.classList.toggle('hexVideo',(key==='cap'&&c==='T'))
   stage.classList.toggle('studio',photo&&Number(c)<6)
   const clip=key==='bunny'?({V:'bunny0',T:'bunny1'})[c]:key==='cap'?({V:'fill',W:'warp',T:'dosentest'})[c]:key==='wind'&&c==='S'?'stall':robot?({V:'finals',T:'testarm'})[c]:c==='V'?(key==='trophy'?'milling':key):null
   if(clip)stage.innerHTML=`<video controls playsinline muted preload="metadata"><source src="media/${clip}.mp4#t=0.1" type="video/mp4"><source src="media/${clip}.webm#t=0.1" type="video/webm"></video>`
   else if(aero?/[A-Z]/.test(c):'MFR'.includes(c)){
    stage.innerHTML='<div class="model">3D …</div>'
    const root=$('.model')
    try{
     const {view}=await import('./viewer.js?v=14')
     const release=await view(root,aero?'aero'+c:({F:'platform',R:'track'})[c]||key,en)
     if(root.isConnected)dispose=release
     else release?.()
    }catch{
     root.textContent=tr('3D konnte nicht geladen werden. Bitte WebGL prüfen oder ein Bild wählen.','Unable to load 3D. Check WebGL or choose an image.')
    }
   }else if(slide){
    stage.innerHTML=`<a href="${image(p,c)}" target="_blank" rel="noopener"><img src="${image(p,c)}" alt="${btn.textContent}"><span>${tr('In voller Grösse öffnen','Open full size')} ↗</span></a>`
   }else stage.innerHTML=`<img src="${image(p,c)}" alt="${name(p)} · ${btn.title||btn.textContent}">`
  }
 }
 tabs.querySelectorAll('button')[key==='trophy'?media.indexOf('M'):key==='table'?2:0].click()
 if(media.length===1)tabs.hidden=true
}
$('#cards').onclick=e=>{
 const card=e.target.closest('.card')
 if(card)openProject(projects[card.dataset.index])
}
$('#areas').onclick=()=>show(`<small>${tr('Maschinenbau','Mechanical Engineering')}</small><h2 id="title">Cosey Dominic Cuan</h2><p>${tr('Nach meinem Studienbeginn an der ETH Zürich setze ich mein Maschinenbaustudium an der FHNW fort. Meine Schwerpunkte sind Produktentwicklung, Mechatronik, Faserverbundwerkstoffe und digitale Fertigung.','I started studying mechanical engineering at ETH Zurich and now continue my degree at FHNW. My interests include product design, mechatronics, composites and digital manufacturing.')}</p><a target="_blank" rel="noopener" href="https://www.linkedin.com/in/cosey-dominic-cuan-150720331/">LinkedIn</a> <a class="contactEmail" href="mailto:coseycuan@gmail.com">coseycuan@gmail.com</a>`)
modal.setAttribute('aria-labelledby','title')
modal.onclose=()=>{clearMedia();$('article').replaceChildren()}
$('#close').onclick=()=>modal.close()
$('#language').onclick=()=>{en=!en;render()}
render()
if(location.hash==='#erinnerungspokal')openProject(projects.find(p=>p[0]==='trophy'))
if(location.hash==='#pfluecker')openProject(projects.find(p=>p[0]==='picker'))
if(location.hash==='#scherenhubtisch')openProject(projects.find(p=>p[0]==='lift'))
if(location.hash==='#charmera')openProject(projects.find(p=>p[0]==='camera'))
if(location.hash==='#dosendeckel')openProject(projects.find(p=>p[0]==='cap'))
if(location.hash==='#windkanal')openProject(projects.find(p=>p[0]==='wind'))
if(location.hash==='#aerocockpit')openProject(projects.find(p=>p[0]==='aero'))
if(location.hash==='#hasengehege')openProject(projects.find(p=>p[0]==='bunny'))
if(location.hash==='#hexapod')openProject(projects.find(p=>p[0]==='hex'))
if(location.hash==='#aquarium')openProject(projects.find(p=>p[0]==='tank'))
if(location.hash==='#schublade')openProject(projects.find(p=>p[0]==='drawer'))
modal.addEventListener('close',()=>{
 if(['#aerocockpit','#hasengehege','#aquarium','#schublade','#erinnerungspokal','#pfluecker','#hexapod','#windkanal','#scherenhubtisch','#dosendeckel','#charmera'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)
})

