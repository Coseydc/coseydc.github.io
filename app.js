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
  const [width,height]=[null,[1341,1200],[1109,1200],[1421,681],[1277,791],[1397,640],[2000,1500],[2000,1500],[2000,1500],[1800,1350],[889,266],[703,1300],[508,1227],[693,488],null,[1800,1350]][id]
  const src=`media/hex${id}.webp${id>=10&&id<=13?'?v=45':''}`
  return `
  <figure>
   <a href="${src}" target="_blank" rel="noopener" aria-label="${title} · ${tr('In voller Grösse öffnen','Open full size')}">
    <img src="${src}" alt="${title}" width="${width}" height="${height}" ${id===7?'':'loading="lazy"'}></a>
   ${note(number,title,caption)}
  </figure>`
 }
 const note=(number,title,caption)=>`<figcaption><h3><span>${number}</span>${title}</h3><p>${caption}</p></figcaption>`
 show(`<small>FHNW</small><h2 id="title">${name(p)}</h2>
 <div class="projectStory">
 ${shot(7,'01',tr('Sechs Beine, 18 Servos','Six Legs, 18 Servos'),
 tr('Drei Servos pro Bein bewegen den Hexapod. Cosey konstruierte die Mechanik in Fusion 360, druckte die Bauteile und montierte den Roboter. Der Projektpartner übernahm Elektronik und Software.','Three servos drive each leg of the hexapod. Cosey designed the mechanism in Fusion 360, printed the parts and assembled the robot. The other team member handled the electronics and software.'))}
 ${shot(6,'02',tr('Ein Bein am Tischrand','A Single Leg on the Workbench'),
 tr('Am weissen Prototyp sind die drei Gelenke gut zu erkennen. Ein Servo schwenkt das Bein, die beiden anderen heben den Fuss und verändern seine Reichweite.','The white prototype shows the three joints. One servo swings the leg, while the other two lift the foot and adjust how far it reaches.'))}
 <figure><div class="model">${tr('3D-Modell wird geladen …','Loading 3D model…')}</div>
 ${note('03',tr('Vom Bein zum ganzen Roboter','From One Leg to the Full Robot'),tr('Dreh das Modell, um zu sehen, wie die sechs Beine am Mittelteil sitzen. Mit + und − kannst du die Gelenke genauer ansehen.','Rotate the model to see how the six legs attach to the central frame. Use + and − to inspect the joints.'))}</figure>
 ${shot(3,'04',tr('Platz für die Elektronik','Making Room for Electronics'),
 tr('Die Platinen sitzen so auf dem Träger, dass darunter Platz für die Servokabel bleibt.','The circuit boards sit on a mount with space underneath for the servo cables.'))}
 ${shot(4,'05',tr('35 Stunden und 30 Minuten Druckzeit','35 Hours and 30 Minutes of Printing'),
 tr('Die Bauteile bestehen aus PETG und flexiblem TPU. Auf dem Tisch liegen die Teile für alle sechs Beine neben den beiden Rahmenplatten.','The parts are printed in PETG and flexible TPU. The components for all six legs are laid out beside the two frame plates.'))}
 ${shot(9,'06',tr('Ein Bein in Einzelteilen','Parts for One Leg'),
 tr('Zu jedem Bein gehören drei Servos. Daneben liegen die weissen Servokreuze, Kugellager und gedruckten Halter.','Each leg uses three servos. Beside them are the white servo horns, ball bearings and printed brackets.'))}
 ${shot(10,'07',tr('Der Servo am Fuss','The Foot Servo'),
 tr('In der Seitenansicht sieht man, wie der schwarze Servo zwischen den grauen Haltern sitzt. Am anderen Ende des schmalen Stegs ist das Kugellager zu sehen.','This side view shows the black servo between the grey brackets and the ball bearing at the other end of the narrow link.'))}
 <div class="storyPair">
 ${shot(11,'08',tr('Angewinkeltes Bein','Bent Leg'),
 tr('Das mittlere Segment schwenkt nach rechts. Unter der runden Gelenkabdeckung ist der Servo durch die Öffnung im Halter sichtbar.','The middle segment swings to the right. The servo is visible through the opening just below the round joint cover.'))}
 ${shot(12,'09',tr('Gestrecktes Bein','Extended Leg'),
 tr('Die Fussspitze und die beiden Gelenke liegen auf einer Linie. Die zwei Laschen unten verbinden das Bein mit dem Rahmen.','The foot tip and both joints line up. The two tabs at the bottom connect the leg to the frame.'))}
 </div>
 ${shot(13,'10',tr('Optimale Anordnung der Beine','Optimising the Leg Layout'),
 tr('Wie viel Platz brauchen zwei benachbarte Beine beim Schwenken? Im CAD-Vergleich markieren die blauen Kreise die Drehpunkte am Rahmen. Die roten Linien zeigen die Ausrichtung der Halter.','How much room do two neighbouring legs need to swing? In the CAD comparison, blue circles mark the pivots on the frame. Red lines show the orientation of the mounts.'))}
 ${shot(15,'11',tr('Montage am Rahmen','Mounting the Leg'),
 tr('Hier ist ein Bein am offenen Rahmen montiert. Die Servokabel führen nach innen zur Elektronik.','One leg is now attached to the open frame. The servo cables run inwards towards the electronics.'))}
 <div class="storyPair">
 ${shot(1,'12',tr('Unter der Abdeckung','Under the Cover'),
 tr('Die Kabel aller sechs Beine laufen in der Mitte zusammen. Zwei Servomodule steuern die 18 Antriebe an.','The cables from all six legs meet in the centre. Two servo controllers drive the 18 motors.'))}
 ${shot(2,'13',tr('Blick von unten','Underneath the Robot'),
 tr('Durch die Aussparung im unteren Rahmen ist der orangefarbene Akku zu sehen. Er sitzt zwischen den sechs Beinen.','The opening in the lower frame reveals the orange battery mounted between the six legs.'))}
 </div>
 ${shot(8,'14',tr('Die Füsse im Detail','A Closer Look at the Feet'),
 tr('An den hellen Fussspitzen sieht man, wo der Roboter den Boden berührt. Direkt dahinter sitzen die Gelenke mit ihren runden Abdeckungen.','The light-coloured tips show where the robot touches the floor. Just behind them are the round covers over the joints.'))}
 ${shot(5,'15',tr('Steuerung in Hexapod Studio','Control in Hexapod Studio'),
 tr('Mit R auf der Tastatur oder Y am Gamepad richtet sich der Roboter auf. In Hexapod Studio lassen sich Schrittlänge, Schrittfrequenz und Fusshöhe einstellen.','Press R on the keyboard or Y on the gamepad to make the robot stand up. Hexapod Studio lets you adjust stride length, step frequency and foot clearance.'))}
 <details><summary>${tr('Wie bleibt der Fuss beim Neigen am Boden?','How Does Each Foot Stay in Place as the Body Tilts?')}</summary>
 <p>${tr('Die Position jedes Fusses am Boden ist vorgegeben. Neigt sich der Körper, berechnet Hexapod Studio mit inverser Kinematik die drei nötigen Gelenkwinkel pro Bein. Das Modell zeigt alle 18 Sollwinkel. Die Software berücksichtigt die Nullstellung und Drehrichtung jedes Servos, bevor der ESP32 die Befehle an die beiden Servomodule sendet.','Each foot has a fixed target position on the ground. As the body tilts, Hexapod Studio uses inverse kinematics to calculate the three joint angles for each leg. The model shows all 18 target angles. The software accounts for each servo’s zero position and direction of rotation before the ESP32 sends commands to the two servo controllers.')}</p></details>
 <figure><video controls playsinline muted preload="metadata" aria-label="${tr('Hexapod in Bewegung','Hexapod in motion')}"><source src="media/hex.mp4#t=0.1" type="video/mp4"><source src="media/hex.webm#t=0.1" type="video/webm"></video>
 ${note('16',tr('Der Dreibeingang in Bewegung','The Tripod Gait in Motion'),tr('Drei Füsse tragen den Körper, während die anderen drei zum nächsten Aufsetzpunkt schwingen. Dann wechseln die Gruppen. So läuft der Hexapod vorwärts, rückwärts und seitwärts und kann sich auf der Stelle drehen.','Three feet support the body while the other three swing forward to their next footholds. Then the groups switch roles. This lets the hexapod walk forwards, backwards and sideways and turn in place.'))}</figure>
 </div>`)
 const root=$('.projectStory .model')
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
const covers = {
 wind:['wind-impeller',0,0,400,''],
 hex:['hex-cover',0,-1.5,400,''],
 // Source, left, top and width of the detail, outline on a 400 × 300 reference grid.
 picker:['eth1',141,52,149,''],
 board:['board2',89,102,273,'M121 253Q115 182 265 36Q275 28 327 36Q343 136 256 224Q201 276 158 283Q121 289 121 253Z'],
 cap:['capa',68,0,334,'M42.08 92.88 Q39.66 83.42 52.24 78.9 L112.21 60 Q148 16.03 223.46 28.36 Q235.55 19.73 246.19 21.37 L256.35 22.19 Q264.09 23.01 258.77 30 L295.04 70.27 Q291.66 51.37 302.78 57.12 Q311.49 62.47 312.94 69.04 L311.97 88.36 L366.63 151.23 Q374.85 158.63 368.56 170.14 L355.02 209.18 Q352.6 216.99 334.22 220.27 Q296.01 217.81 272.31 240.82 L209.92 262.19 Q195.41 265.48 182.35 264.66 Q169.77 264.25 120.44 276.16 L107.38 276.16 L90.93 254.79 Q84.16 252.33 82.71 244.93 Z'],
 lift:['lift0',-33,-29,275,'M0 48L135 2L336 30L335 45L400 45V300H0Z'],
 camera:['camera3',53,10,218,'M111 154Q85 142 87 119Q88 88 116 70Q132 60 148 69L191 99L242 66Q245 41 270 43L310 59L321 77L327 89L311 100L303 150L178 268Q161 282 148 268L125 244L109 180Q106 163 111 154Z'],
 trophy:['pokal1',154,-34,247,'M131 95L216 16L308 34L350 143L301 192L367 204L389 239L199 293L13 261L75 219L75 168L166 182Z'],
 aero:['aero-cover',-48,-52,458,''],
 bunny:['bunny-cover',0,0,395,''],
 tank:['tank-cover',-12,-6,400,''],
 drawer:['drawerc',0,8,665,'M76.68 12L111.86 17.67L111.07 19L116.21 19.83L120.16 12.17L250.59 34.67L345.45 0H400V14.5L286.96 46.67L252.96 199.5L234.39 199.5L400 220.5V247.33L203.95 208.5L203.56 207.5L24.51 207.83Z'],
 table:['table0',20,13,200,'M0 61L82 34L315 67L314 72L308 72L276 190L259 189L276 85L191 85L183 163L166 162L170 84L113 81L116 229L87 228L76 80L28 76L44 178L26 181L6 64L0 64Z'],
}
function cover(p){
 const [key,,media]=p
 if(!covers[key]){
  const src=image(p,media[0])
  return `<img loading="lazy" src="${src}" alt="">`
 }
 const [file,x,y,w,path]=covers[key]
 const mask=path?`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><clipPath id="crop-${key}" clipPathUnits="objectBoundingBox"><path transform="scale(.0025 .003333333333)" d="${path}"/></clipPath></defs></svg>`:''
 return `${mask}<img loading="lazy" src="media/${file}.webp" alt="" style="width:${40000/w}%;left:${-100*x/w}%;top:0;translate:0 ${-y/3}%;transform-origin:${(x+w/2)/4}% ${y/3}%;${path?'clip-path:url(#crop-'+key+')':''}">`
}
function render(){
 document.documentElement.lang=tr('de','en')
 document.title='Cosey Cuan | '+tr('Maschinenbau','Mechanical Engineering')
 $('#intro').textContent=tr('Maschinenbaustudent an der FHNW. Projekte aus Studium und Freizeit vom Entwurf bis zum Test.','Mechanical engineering student at FHNW. Explore university and personal projects from the first sketch to prototype testing.')
 $('#portfolioLabel').textContent=tr('Projektportfolio','Project Portfolio')
 $('#language span').textContent=tr('EN','DE')
 $('#language').ariaLabel=tr('Switch to English','Auf Deutsch wechseln')
 $('#close').ariaLabel=tr('Schliessen','Close')
 $('#heading').textContent=$('#navProjects').textContent=tr('Projekte','Projects')
 $('#areas').textContent=tr('Profil','Profile')
 const options=['','FHNW','ETH Zürich','SJF','DIY','M','V']
 $('#filters').innerHTML=options.map(o=>`<button aria-pressed="${o===filter}">${labels[o]||org(o)||tr('Alle','All')}</button>`).join('')
 Array.from($('#filters').children).forEach((button,i)=>button.onclick=()=>{
  filter=options[i];render();$('#filters').children[i].focus({preventScroll:true})
 })
 $('#cards').innerHTML=projects.map((p,i)=>{
  const [key,school,media]=p
  if(filter&&filter!==school&&!media.includes(filter))return ''
  const tags=[org(school),key==='aero'?'Work in Progress':'',media.includes('M')?'3D':'',media.includes('V')?'Video':''].filter(Boolean)
  return `<button class="card" data-index="${i}"><span class="picture ${key}${covers[key]?" detail":""}">${cover(p)}<span><span class="projectLabel">${tags.join(' · ')}</span></span></span><b>${name(p)}</b></button>`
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
const sequences={
 wind:'0 1 2 3 4 5 9 6 V 7 8 S',
 picker:'8 01 25 6 7 M R 34 F T V',
 board:'2 01 M V',
 cap:'a i b M h d e f V W j k g T',
 lift:'0 1 2 3 M',
 camera:'3 1 45 67 M V',
 trophy:'0 1 M 23 V 45 6',
 table:'2 01',
 tank:'a bc de fg hi j k lm n',
 drawer:'h ab de fc g',
 bunny:'0 12 V T',
 aero:'a bc M de C f F gh ij P kl mn o K pq r s V'
}
const videoFiles={
 wind:{V:'wind',S:'stall'},picker:{T:'testarm',V:'finals'},cap:{V:'fill',W:'warp',T:'dosentest'},
 board:{V:'board'},camera:{V:'camera'},trophy:{V:'milling'},bunny:{V:'bunny0',T:'bunny1'},aero:{V:'aero'}
}
const projectTitles={
 wind:windLabels,picker:robotLabels,cap:capLabels,aero:aeroLabels,trophy:trophyLabels,
 board:[['Carbonlagen','Carbon Layers'],['Zuschnitt','Trimming the Fabric'],['Das Deck','The Deck']],
 lift:[['Gesamtansicht','Overview'],['Top-down-Methode','Top-Down Design'],['Einzelteile','Components'],['Hubhöhe','Lift Height']],
 camera:{1:['Gehäuseteile','Case Components'],3:['Kamera im Gehäuse','Camera in Its Case'],4:['Rückseite','Rear View'],5:['Daumenauflage','Thumb Rest'],6:['Bedientasten','Controls'],7:['Objektiveinfassung','Lens Surround']},
 bunny:{0:['Auf dem Balkon','On the Balcony'],1:['Zwei Ebenen','Two Levels'],2:['Tür und Riegel','Door and Latch'],V:['Neues Dach','New Roof'],T:['Das Gehege in Nutzung','Inside the Enclosure']},
 table:[['Untergestell','Frame'],['Tischplatte','Worktop'],['Der Druckplatz','The Workstation']]
}
const specialTitles={
 board:{M:['Deck in 3D','Deck in 3D'],V:['Belastungstest','Load Test']},
 camera:{M:['Gehäuse in 3D','Case in 3D'],V:['Griff und Bedienung','Grip and Controls']},
 trophy:{M:['Pokal in 3D','Trophy in 3D'],V:['Frässimulation','Milling Simulation']},
 lift:{M:['Antrieb und Führung','Drive and Guides']},
 cap:{M:['Zwei Seiten für zwei Dosen','Two Sides for Two Cans']}
}
function storyModels(){
 const english=en, releases=[], viewers=modal.querySelectorAll('[data-model]')
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const root=entry.target
   observer.unobserve(root)
   load(root)
  }
 },{root:modal,rootMargin:'300px'})
 async function load(root){
  try{
   const {view}=await import('./viewer.js?v=14')
   if(!root.isConnected)return
   const release=await view(root,root.dataset.model,english)
   if(!root.isConnected){release?.();return}
   releases.push(release)
   root.querySelector('canvas').onwheel=null
  }catch{
   root.textContent=english?'3D view unavailable. Please check WebGL.':'3D-Ansicht nicht verfügbar. Bitte WebGL prüfen.'
  }
 }
 for(const root of viewers)observer.observe(root)
 const videos=modal.querySelectorAll('video')
 const playback=new IntersectionObserver(entries=>{
  for(const entry of entries)if(!entry.isIntersecting)entry.target.pause()
 },{root:modal})
 for(const video of videos){
  playback.observe(video)
  video.onplay=()=>{for(const other of videos)if(other!==video)other.pause()}
 }
 dispose=()=>{
  observer.disconnect()
  playback.disconnect()
  for(const video of videos)video.pause()
  for(const release of releases)release?.()
 }
}
function openProject(p){
 clearMedia()
 const [key,school]=p
 if(key==='hex')return openHexStory(p)
 let count=0
 function figure(c){
  const number=String(++count).padStart(2,'0')
  const title=tr(...(specialTitles[key]?.[c]||projectTitles[key]?.[c]||aquariumLabels[key]?.[c.charCodeAt(0)-97]))
  const caption=tr(...storyCopy[key][c])
  const video=videoFiles[key]?.[c]
  let content
  if(video){
   content=`<video controls playsinline muted preload="metadata" aria-label="${title}"><source src="media/${video}.mp4#t=0.1" type="video/mp4"><source src="media/${video}.webm#t=0.1" type="video/webm"></video>`
  }else if(/[A-Z]/.test(c)){
   const model=key==='aero'?'aero'+c:({F:'platform',R:'track'})[c]||key
   content=`<div class="model" data-model="${model}">${tr('3D-Modell wird geladen …','Loading 3D model…')}</div>`
  }else{
   const url=image(p,c)
   const [w,h]=photoSizes[url]
   const studio=key==='picker'&&Number(c)<6
   const full=tr('In voller Grösse öffnen','Open full size')
   const slide=key==='wind'||key==='cap'||(key==='lift'&&c!=='0')
   content=`<a href="${url}" aria-label="${title} · ${full}" target="_blank" rel="noopener"><span class="storyImage${studio?' studio':''}"><img width="${w}" height="${h}" src="${url}" alt="${title}" ${count>1?'loading="lazy"':''}></span>${slide?'<span class="enlarge">'+full+' ↗</span>':''}</a>`
  }
  return `<figure>${content}<figcaption><h3><span>${number}</span>${title}</h3><p>${caption}</p></figcaption></figure>`
 }
 const items=sequences[key].split(' ').map(group=>{
  const figures=[...group].map(figure).join('')
  return group.length===1?figures:'<div class="storyPair">'+figures+'</div>'
 })
 const links=key==='wind'?`<div class="storyLinks"><a href="media/sjf-2022.pdf" target="_blank" rel="noopener">${tr('SJF-Poster 2022 öffnen','Open 2022 SJF poster')} (PDF) ↗</a><a href="https://inspiration.sjf.ch/dynamischer-auftrieb-und-stroemungswiderstand-eines-fluegelprofils/" target="_blank" rel="noopener">${tr('Projekt bei Schweizer Jugend forscht','Swiss Youth in Science project')} ↗</a></div>`:''
 show(`<small>${org(school)}${key==='aero'?' · Work in Progress':''}</small><h2 id="title">${name(p)}</h2>
 <div class="projectStory"><div class="storyIntro"><p>${p[en?6:4]}</p></div>${items.join('')}${links}${key==='aero'?aeroDetails():''}</div>`)
 storyModels()
 if(aquariumLabels[key]){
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
}
$('#cards').onclick=e=>{
 const card=e.target.closest('.card')
 if(card)openProject(projects[card.dataset.index])
}
$('#areas').onclick=()=>show(`<small>${tr('Maschinenbau','Mechanical Engineering')}</small><h2 id="title">Cosey Dominic Cuan</h2><p>${tr('Nach dem Start an der ETH Zürich setzt Cosey das Maschinenbaustudium an der FHNW fort. Im Mittelpunkt stehen Produktentwicklung, Mechatronik, Faserverbundwerkstoffe und digitale Fertigung.','Cosey started studying mechanical engineering at ETH Zurich and now studies at FHNW. Key interests include product development, mechatronics, composites and digital manufacturing.')}</p><a target="_blank" rel="noopener" href="https://www.linkedin.com/in/cosey-dominic-cuan-150720331/">LinkedIn</a> <a class="contactEmail" href="mailto:coseycuan@gmail.com">coseycuan@gmail.com</a>`)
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

