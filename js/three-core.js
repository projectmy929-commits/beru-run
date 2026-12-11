import * as THREE from "three";
import {THEMES} from "./config.js";
export const scene=new THREE.Scene();scene.background=new THREE.Color(THEMES[0].sky);scene.fog=new THREE.Fog(THEMES[0].sky,35,145);
export const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,250);camera.position.set(0,6,11);camera.lookAt(0,1,-8);
export const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.getElementById("game").appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x9bdfff,0x101020,2));const light=new THREE.DirectionalLight(0xffffff,2.2);light.position.set(-5,12,7);light.castShadow=true;scene.add(light);
export const world=new THREE.Group();scene.add(world);
export function applyTheme(id){const t=THEMES.find(x=>x.id===id)||THEMES[0];scene.background.setHex(t.sky);scene.fog.color.setHex(t.sky);return t}
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
