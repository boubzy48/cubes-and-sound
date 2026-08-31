import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { sizes } from "./constants";
import { resizeListener } from "./utils";

// New
import { scene } from "./scene";
import "./fonts";

// Canvas
const canvas = document.querySelector(".webgl");

// scene.add(group1);
// scene.add(group2);
// scene.add(group3);
// scene.add(group4);
// scene.add(plane);

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.z = 5;
scene.add(camera);

// Audio
const listener = new THREE.AudioListener();
// camera.add(listener);

// const audio = new THREE.Audio(listener);

// const audioLoader = new THREE.AudioLoader();
// audioLoader.load("/sounds/chords.wav", (buffer) => {
//   audio.setBuffer(buffer);
//   audio.setLoop(false);
//   audio.setVolume(0.5);
// });

// window.addEventListener("click", () => {
//   audio.play();

//   startSound(audio);
// });

// const analyser = new THREE.AudioAnalyser(audio, 32);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Timer
// const timer = new THREE.Timer();
// timer.connect(document);

// Animations
const animate = () => {
  // Time
  // timer.update();
  // const ellapsedTime = timer.getElapsed();

  // Sound
  // const averageFrequency = analyser.getAverageFrequency();

  // Update objects
  // group1.animate(ellapsedTime, averageFrequency, 1);
  // group2.animate(ellapsedTime, averageFrequency, 2);
  // group3.animate(ellapsedTime, averageFrequency, 3);
  // group4.animate(ellapsedTime, averageFrequency, 4);

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

export const renderScene = () => {
  renderer.render(scene, camera);
};

resizeListener(camera, renderer);
animate();
