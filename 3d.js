const scene=new THREE.Scene();
scene.background=new THREE.Color(0x0f172a);

const camera=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,0.1,100);
camera.position.set(6,6,6);

const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth*0.6,window.innerHeight*0.7);
document.getElementById("scene").appendChild(renderer.domElement);

new THREE.OrbitControls(camera,renderer.domElement);

const slab=new THREE.Mesh(
  new THREE.BoxGeometry(6,0.2,6),
  new THREE.MeshStandardMaterial({color:0x94a3b8, transparent:true, opacity:0.9})
);
scene.add(slab);

const col=new THREE.Mesh(
  new THREE.BoxGeometry(0.4,3,0.4),
  new THREE.MeshStandardMaterial({color:0x64748b})
);
col.position.y=-1.5;
scene.add(col);

scene.add(new THREE.AmbientLight(0xffffff,0.6));
const light=new THREE.DirectionalLight(0xffffff,0.8);
light.position.set(5,10,5);
scene.add(light);

function animate(){requestAnimationFrame(animate);renderer.render(scene,camera);}
animate();
