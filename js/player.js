import * as THREE from "three";
import {scene} from "./three-core.js";
import {RUNNERS} from "./config.js";
export let player,pet;
export function buildPlayer(id="r0"){if(player)scene.remove(player);const d=RUNNERS.find(x=>x.id===id)||RUNNERS[0];player=new THREE.Group();const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.75,4,8),new THREE.MeshStandardMaterial({color:d.color,metalness:.25,roughness:.35}));body.position.y=1.15;body.castShadow=true;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.3,16,12),new THREE.MeshStandardMaterial({color:0xffd0ad}));head.position.y=1.9;player.add(head);const visor=new THREE.Mesh(new THREE.BoxGeometry(.42,.13,.08),new THREE.MeshBasicMaterial({color:0x06172b}));visor.position.set(0,1.96,-.26);player.add(visor);player.position.set(0,0,2);scene.add(player);return player}
export function buildPet(id="p0"){if(pet)scene.remove(pet);pet=new THREE.Group();const orb=new THREE.Mesh(new THREE.SphereGeometry(.25,12,10),new THREE.MeshStandardMaterial({color:0x00f0a8,emissive:0x004a3b}));pet.add(orb);pet.position.set(-.85,1.4,2.2);scene.add(pet);return pet}
