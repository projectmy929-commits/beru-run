import * as THREE from "three";
import {scene} from "./three-core.js";
export const entities=[];
export function spawn(type="obstacle",lane=0,z=-85){let mesh;if(type==="coin"){mesh=new THREE.Mesh(new THREE.TorusGeometry(.35,.09,8,18),new THREE.MeshStandardMaterial({color:0xffcf4d,emissive:0x664000,metalness:.8}))}else{mesh=new THREE.Mesh(new THREE.BoxGeometry(1.15, type==="low"?1:1.7,.9),new THREE.MeshStandardMaterial({color:type==="low"?0xff8b3d:0xff315e,emissive:0x3a0010}))}mesh.position.set(lane*2.5,type==="coin"?1.2:(type==="low"?.45:.85),z);scene.add(mesh);entities.push({mesh,type,lane,hit:false})}
export function clearEntities(){for(const e of entities)scene.remove(e.mesh);entities.length=0}
