const T=THREE,$=id=>document.getElementById(id),V=(...a)=>new T.Vector3(...a),scene=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.025,65),renderer=new T.WebGLRenderer({antialias:true}),canvas=renderer.domElement
document.body.appendChild(canvas)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
scene.background=new T.Color(0xe0e5e3)
scene.add(new T.HemisphereLight(0xfff9ee,0xded9dd,2.05))
const sun=new T.DirectionalLight(0xfff3db,1.75);sun.position.set(-4,8,3);scene.add(sun)
const rooms=[['Kitchen',6.5,2.67,1.35,6.54,.55,1.08],['Living room',5.85,10.5,1.48,6.3,13,.9],['Dining',6.15,5,1.5,5.3,7,.8],['Bedroom A',9.2,11.8,1.48,11.7,12.5,.9],['Bedroom B',2.95,11.33,1.5,1,13.5,.7],['Bedroom C',3.95,2.95,1.5,2,1.6,.9],['Bedroom D',9.18,3.2,1.5,11.6,4.6,.8],['Bath A',11.3,6.81,1.52,11.9,8,.8],['Bath B',1.58,10.3,1.52,1.9,11.3,.95],['Storage',2.94,9.74,1.46,2.45,9.3,1],['Wardrobe',10.3,9.3,1.48,12.1,9.5,1],['Hallway',4.7,4.6,1.5,6,7,1.25],['Balcony',4.7,16.2,1.5,7,16.2,1],['Overview',6.2,8.5,16,6.2,8.51,0]]
const nodes={},items={},meshes=[],ceilings=[],keys={},ray=new T.Raycaster(),pointer=new T.Vector2(),textures={},loader=new T.TextureLoader()
let held=null,hover=null,drag=null,overview=false,labels=true,dirty=true,active=0,walkY=1.48
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);dirty=true}
onresize=resize;resize()
function go(i){
 document.body.classList.toggle('plan',+i===13)
 if(held&&+i===13)release(true)
 tint(hover,0);hover=null
 active=+i;overview=active===rooms.length-1
 const [n,x,y,z,a,b,c]=rooms[i];camera.position.set(x,overview?Math.max(19,12/camera.aspect):z,-y);camera.lookAt(a,c,-b);camera.rotation.reorder('YXZ');walkY=z
 ceilings.forEach(m=>m.visible=!overview);$('room').value=i
 for(let b of $('nav').children)b.classList.toggle('on',+b.value===active)
 dirty=true
}
rooms.forEach(([name],i)=>{
 $('room').add(new Option(name,i))
 if([0,1,2,3,13].includes(i)){let b=document.createElement('button');b.textContent=i===3?'Bedroom':name;b.value=i;b.onclick=()=>go(i);$('nav').append(b)}
})
$('room').onchange=e=>go(e.target.value)
$('hints').onclick=()=>{$('hints').classList.toggle('on',labels=!labels);dirty=true}
function node(id,label,kind,x,y,z,amount){
 if(nodes[id])return nodes[id]
 let g=new T.Group();g.position.set(x,z,-y);scene.add(g)
 let pin=document.createElement('button');pin.textContent=label;pin.dataset.id=id;pin.onclick=()=>act(g);$('pins').append(pin)
 g.userData={id,label,kind,amount,pin,initial:g.position.clone(),open:false,t:0};return nodes[id]=g
}
const drawers={15:[0,.36],17:[0,.36],18:[0,.36],1:[-.36,0],4:[-.36,0],6:[-.36,0],24:[-.34,0]}
// unused={19:[5.67,.47,-1.5],22:[6.73,.46,1.5],14:[6.24,.65,1.5],13:[5.65,.65,-1.5],23:[4.91,.62,-1.4]}
const small={4:'Cup',7:'Apple',33:'Cup',48:'Bowl',56:'Bowl',58:'Bottle',62:'Bottle',63:'Jar',87:'Fruit',139:'Mug',145:'Bottle',150:'Bowl',151:'Plate',181:'Cup',286:'Utensil',287:'Utensil',288:'Utensil',365:'Mug',367:'Cup',375:'Mug',382:'Bowls',388:'Cup',393:'Bottle',402:'Garlic',408:'Fruit'}
const doors={19:[5.666,.467,90],20:[6.733,.458,-75],22:[6.737,.458,90],13:[5.656,.643,90],14:[6.24,.643,90],23:[5.433,.623,-90]}
function parent(i,n,id){
 let joint=/^CabinetJoint_(\d+)$/.exec(n),j=joint?+joint[1]:-1,g=scene
 if(drawers[j])g=node('d'+j,'Drawer','slide',0,0,0,drawers[j])
 if(doors[j]){let [x,y,angle]=doors[j];g=node('c'+j,'Cabinet','turn',x,y,0,angle*Math.PI/180)}
 if([173,174].includes(i))g=node('s'+i,'Cabinet','turn',8.91,i===173?11.51:10.75,0,i===173?1.45:-1.45)
 if(small[id]){
  let o=node('o'+id,small[id],'pick',0,0,0);items[id]=o
  if(o.parent!==g)g.attach(o)
  g=o
 }
 return g
}
async function load(){
 let done=0
 const total=20
 async function part(i){
  for(let attempt=0;attempt<3;attempt++){
   try{
    const r=await fetch('part'+i+'.bin',{signal:AbortSignal.timeout(45000)})
    if(!r.ok)throw Error(r.status)
    const bytes=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    $('loading').textContent='Home150  /  Loading '+Math.round(++done*100/total)+'%'
    return bytes
   }catch(e){if(attempt===2)throw e}
  }
 }
 const [list,parts]=await Promise.all([fetch('house.json').then(r=>r.json()),Promise.all(Array.from({length:total},(_,i)=>part(i)))])
 const binary=await new Blob(parts).arrayBuffer()
 if(binary.byteLength!==58542750)throw Error('Incomplete apartment')
 let a=new Uint16Array(binary),k=0
 for(let [i,n,id,count,color,img] of list){
  let pos=new Float32Array(count*3),uv=new Float32Array(count*2)
  for(let j=0;j<count;j++,k+=5){
   pos[3*j]=a[k]/3000-2;pos[3*j+1]=a[k+2]/3000-2;pos[3*j+2]=2-a[k+1]/3000
   uv[2*j]=(a[k+3]-32768)/1024;uv[2*j+1]=(a[k+4]-32768)/1024
  }
  let g=parent(i,n,id),geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  let off=g.getWorldPosition(V());geo.translate(-off.x,-off.y,-off.z);geo.computeVertexNormals();geo.computeBoundingBox()
  let map=null
  if(img!=null){
   if(!textures[img]){
    let t=loader.load(img+'.webp',()=>dirty=true);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;textures[img]=t
   }
   map=textures[img]
  }
  let mat=new T.MeshLambertMaterial({side:T.DoubleSide,color:map?0xffffff:new T.Color(...color),map})
  let mesh=new T.Mesh(geo,mat);mesh.name=n;mesh.userData={i,id,owner:g===scene?null:g};g.add(mesh);meshes.push(mesh)
  if(geo.boundingBox.min.y>2.28||/Ceiling/.test(n))ceilings.push(mesh)
 }
 scene.updateMatrixWorld(true)
 for(let g of Object.values(nodes)){
  let d=g.userData;d.home=g.parent
  let box=new T.Box3().setFromObject(g);d.center=g.worldToLocal(box.getCenter(V()));d.size=box.getSize(V())
  if(d.id.startsWith('c')){d.rest=-d.amount;g.rotation.y=d.rest}
  if(['d1','d4','d6','d24'].includes(d.id)){d.initial.x=.28;g.position.x=.28}
  if(['d15','d17','d18'].includes(d.id)){d.initial.z=.28;g.position.z=.28;d.amount=[0,.37]}
 }
 go(0);$('loading').remove();requestAnimationFrame(loop)
}
function hit(p=pointer){
 ray.setFromCamera(p,camera)
 return ray.intersectObjects(meshes,false).find(h=>h.object.visible&&(!held||h.object.userData.owner!==held))
}
function tint(g,c){if(g)g.traverse(o=>{if(o.material)o.material.emissive.setHex(c)})}
function act(g){
 if(overview||held||!g)return
 tint(hover,0);hover=null;let d=g.userData
 if(d.kind==='pick'){
  held=g;d.last=g.parent;d.saved=g.position.clone();scene.attach(g);tint(g,0x222909)
 }else d.open=!d.open
 dirty=true
}
function release(cancel=false){
 if(!held)return
 let g=held,d=g.userData
 if(cancel){d.last.add(g);g.position.copy(d.saved)}
 else{
  let h=hit()
  if(!h||h.point.y>camera.position.y+.6||h.distance>4||Math.abs(h.face.normal.clone().transformDirection(h.object.matrixWorld).y)<.84){
   $('tip').textContent='Choose a flat surface nearby';return
  }
  g.position.copy(h.point).sub(d.center);g.position.y+=d.size.y/2+.002
  let support=h.object.userData.owner
  if(support?.userData.kind==='slide')support.attach(g)
 }
 tint(g,0);held=null;dirty=true
}
$('reset').onclick=()=>{
 release(true)
 for(let g of Object.values(nodes)){let d=g.userData;d.home.add(g);g.position.copy(d.initial);g.rotation.set(0,d.rest||0,0);d.open=false;d.t=0}
 go(active)
}
function aim(e){pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,0];aim(e)}
canvas.onpointermove=e=>{
 aim(e)
 if(drag&&!overview){
  let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  drag=[e.clientX,e.clientY,drag[2]+Math.abs(dx)+Math.abs(dy)]
  camera.rotation.y-=dx*.004;camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-dy*.004,-1.49,1.49);dirty=true
 }else if(!held&&!overview){
  if(performance.now()-(aim.time||0)<45)return;aim.time=performance.now()
  let h=hit(),g=h&&h.distance<4?h.object.userData.owner:null
  if(g!==hover){tint(hover,0);hover=g;tint(g,0x343c14);canvas.style.cursor=g?'pointer':'grab';dirty=true}
 }
}
canvas.onpointerup=e=>{
 aim(e);if(drag&&drag[2]<6){
  if(held)release()
  else{let h=hit();if(overview&&h){
   const x=h.point.x,y=-h.point.z
   go(y>15.4?12:x<3.64?(y>11.57?4:y>9.14?(x>2.307&&y<10.411?9:8):5):x>8.43?(y<6.155?6:y<8.435?(x<9.79?11:7):y<10.292&&x>9.79?10:3):y<3.755?(x<4.611?5:0):y>9?1:y>5.5?2:11)
  }
   else if(h&&h.distance<4)act(h.object.userData.owner)}
 }
 drag=null
}
canvas.onpointercancel=()=>drag=null
onkeydown=e=>{keys[e.key.toLowerCase()]=true;if(e.key==='Escape')release(true)}
onkeyup=e=>keys[e.key.toLowerCase()]=false
onblur=()=>{for(let k in keys)keys[k]=false;drag=null}
for(let b of $('stick').querySelectorAll('button')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true}
 b.onlostpointercapture=()=>keys[b.dataset.key]=false
}
function move(delta){
 let p=camera.position,t=p.clone().add(delta)
 if(t.x<.1||t.x>12.45||t.z>-.1||t.z< -17.1)return
 ray.set(p,delta.clone().normalize());ray.far=.14+delta.length()
 let blocked=ray.intersectObjects(meshes,false).some(h=>h.object.visible&&(!held||h.object.userData.owner!==held))
 ray.set(t.clone().setY(.25),V(0,-1,0));ray.far=.4
 let floor=ray.intersectObjects(meshes,false).some(h=>h.point.y<.07)
 ray.far=Infinity
 if(floor&&!blocked)p.copy(t)
 dirty=true
}
function updatePins(){
 let taken=[]
 for(let g of Object.values(nodes)){
  let d=g.userData,p=g.localToWorld(d.center.clone()),q=p.clone().project(camera),x=(1+q.x)*innerWidth/2,y=(1-q.y)*innerHeight/2
  d.pin.hidden=true
  if(!labels||overview||held||q.z>1||q.z<0||p.distanceTo(camera.position)>3.3||x<50||x>innerWidth-50||y<85||y>innerHeight-125||taken.some(([a,b])=>Math.abs(a-x)<105&&Math.abs(b-y)<37))continue
  let contact=hit(q)
  if(contact?.object.userData.owner!==g)continue
  taken.push([x,y]);d.pin.hidden=false;d.pin.style.left=x+'px';d.pin.style.top=y+'px'
  d.pin.textContent=d.kind==='pick'?d.label:(d.open?'Close ':'Open ')+d.label.toLowerCase()
 }
}
let then=0
function loop(now){
 requestAnimationFrame(loop)
 let dt=Math.min(.075,(now-then)/1000);then=now
 if(!overview){
  let m=V((keys.d?1:0)-(keys.a?1:0),0,(keys.s?1:0)-(keys.w?1:0))
  if(m.length()){m.normalize().applyAxisAngle(V(0,1,0),camera.rotation.y);move(m.multiplyScalar(dt*1.9))}
 }
 for(let g of Object.values(nodes)){
  let d=g.userData
  if(d.kind==='pick'||d.t===+d.open)continue
  d.t=T.MathUtils.clamp(d.t+(d.open?1:-1)*dt*1.95,0,1);let t=d.t*d.t*(3-2*d.t)
  if(d.kind==='slide')g.position.set(d.initial.x+d.amount[0]*t,0,d.initial.z-d.amount[1]*t)
  else g.rotation.y=(d.rest||0)+d.amount*t
  dirty=true
 }
 if(!dirty)return
 dirty=false
 if(held)held.position.copy(camera.localToWorld(V(Math.min(.21,camera.aspect*.24),-.14,-.68))).sub(held.userData.center)
 camera.updateMatrixWorld();scene.updateMatrixWorld(true)
 updatePins()
 $('tip').textContent=held?'Holding '+held.userData.label+' · Tap a surface to place':overview?'Select a room to enter':hover?hover.userData.label+' · Click to interact':'Drag to look around · Click to interact'
 renderer.render(scene,camera)
}
load().catch(e=>{$('loading').textContent='Could not load Home150. Reload to retry.';console.error(e)})
