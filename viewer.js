import * as T from './three.js'
export async function view(root,id,en){
 const response=await fetch('media/'+id+'.bin')
 if(!response.ok)throw Error()
 const data=new DataView(await response.arrayBuffer())
 if(!root.isConnected)return
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0.01,20)
 const mesh=new T.Group()
 let offset=0,n=0
 const read=(kind,bytes)=>{offset+=bytes;return data[kind](offset-bytes,true)}
 while(offset<data.byteLength){
  const count=read('getUint32',4),triangles=read('getUint32',4)
  const v=new Float32Array(count*3),indices=new Uint32Array(triangles*3)
  for(let i=0;i<v.length;i++)v[i]=read('getInt16',2)/15000
  for(let i=0;i<indices.length;i++)indices[i]=count>65535?read('getUint32',4):read('getUint16',2)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(v,3))
  g.setIndex(new T.BufferAttribute(indices,1))
  g.computeVertexNormals()
  const palette=id==='trophy'?[0xc18b50,0x335476,0x135783,0x69b5dd]:[0x3768cb,0x98abc4,0x344665,0x6e92d1,0xb8c7da]
  const glass=id==='trophy'&&n===3
  const color=id==='lift'?([3,4,6,10,14,15].includes(n++)?0xa65b36:0x8592a3):palette[n++%palette.length]
  mesh.add(new T.Mesh(g,new T.MeshStandardMaterial({color,transparent:glass,opacity:glass?.20:1,depthWrite:!glass,roughness:0.57,metalness:0.18,side:T.DoubleSide})))
 }
 const group=new T.Group()
 mesh.rotation.x=-Math.PI/2
 group.add(mesh)
 scene.add(group,new T.HemisphereLight(0xffffff,0xb1c3ee,1.9))
 const sun=new T.DirectionalLight(0xffffff,2.6)
 sun.position.set(4,6,3);scene.add(sun)
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 const canvas=renderer.domElement
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 camera.position.z=5
 root.replaceChildren(canvas)
 canvas.tabIndex=0
 canvas.setAttribute('aria-label',en?'Rotate with arrow keys':'Mit Pfeiltasten drehen')
 let a,b,z
 const draw=()=>{
  group.rotation.set(b,a,0,'XYZ')
  camera.zoom=z;camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 const reset=()=>{a=id==='lift'?-2.12:id==='track'?.12:id==='board'?.28:id==='trophy'?-.58:.55;b=id==='lift'?.33:id==='track'?1.05:id==='board'?.88:id==='trophy'?.32:.58;z=id==='trophy'?.94:1;draw()}
 reset()
 const resize=new ResizeObserver(()=>{
  const w=root.clientWidth,h=root.clientHeight
  if(!w||!h)return
  renderer.setSize(w,h,false)
  camera.right=1.22*Math.max(w/h,1);camera.left=-camera.right
  camera.top=1.22*Math.max(h/w,1);camera.bottom=-camera.top
  reset()
 })
 resize.observe(root)
 let x,y
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);x=e.clientX;y=e.clientY}
 canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return
  a+=(e.clientX-x)*.012;b+=(e.clientY-y)*.012;x=e.clientX;y=e.clientY;draw()
 }
 const zoom=k=>{z=Math.max(.45,Math.min(5,z*k));draw()}
 canvas.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?.9:1.1)}
 canvas.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  a+=({ArrowLeft:-.18,ArrowRight:.18}[e.key]||0)
  b+=({ArrowUp:-.18,ArrowDown:.18}[e.key]||0);draw()
 }
 const bar=document.createElement('div')
 bar.className='tools'
 for(const [label,fn] of [['−',()=>zoom(.8)],['+',()=>zoom(1.25)],[en?'Reset':'Zurücksetzen',reset]]){
  const btn=document.createElement('button');btn.textContent=label;btn.onclick=fn;bar.append(btn)
 }
 root.append(bar)
 return ()=>{resize.disconnect();mesh.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});renderer.dispose();renderer.forceContextLoss()}
}

