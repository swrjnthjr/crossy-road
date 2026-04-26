import * as THREE from "three";
import { Camera } from "./components/Camera.js";
import { Renderer } from "./components/Renderer.js";
import "./style.css";
import { player } from "./components/player.js";
import { initializeMap, map } from "./components/Map";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { DirectionalLight } from "./components/DirectionalLight.js";

const scene = new THREE.Scene();

scene.add(player);
scene.add(map);

const ambientLight = new THREE.AmbientLight();
scene.add(ambientLight);

const directionalLight = DirectionalLight();
scene.add(directionalLight);

const camera = Camera();

const initializeGame = () => {
  initializeMap();
};

initializeGame();
const renderer = Renderer();
renderer.render(scene, camera);

new OrbitControls(camera, renderer.domElement);

const animate = () => {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
};

animate();
