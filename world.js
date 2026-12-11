import * as THREE from "three";
import {world} from "./three-core.js";
import {THEMES} from "./config.js";
const mat=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:.75});
export const roadMat=mat(0x121a2b);
export function buildWorld(){world.clear();const road=new THREE.Mesh(new THREE.BoxGeometry(9,.4,180),roadMat);road.position.set(0,-.25,-65);road.receiveShadow=true;world.add(road);
 for(let x of [-1.5,1.5]){const line=new THREE.Mesh(new THREE.BoxGeometry(.055,.02,180),new THREE.MeshBasicMaterial({color:0x36dff5}));line.position.set(x,-.035,-65);world.add(line)}
 for(let side of [-1,1])for(let i=0;i<22;i++){const h=5+Math.random()*17,w=2+Math.random()*3;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,4),new THREE.MeshStandardMaterial({color:0x14223b,emissive:0x06142c}));b.position.set(side*(7+Math.random()*5),h/2-0.1,-i*9-12);world.add(b);for(let y=1;y<h-1;y+=2){const win=new THREE.Mesh(new THREE.BoxGeometry(.12,.45,.08),new THREE.MeshBasicMaterial({color:i%3?0x00cfff:0xff4cbd}));win.position.set(b.position.x-side*(w/2+.05),y,-i*9-9.9);world.add(win)}}}
export function updateWorld(dt,speed){world.position.z+=speed*dt;if(world.position.z>9)world.position.z=0}
