import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { scene } from "./scene";
import { matcapTexture } from "./textures";
import { particules } from "./particules";
import GUI from "lil-gui";

// CONSTANTS
const options = {
  size: 0.5,
  depth: 0.2,
  curveSegments: 5,
  bevelEnabled: true,
  bevelThickness: 0.03,
  bevelSize: 0.02,
  bevelOffset: 0,
  bevelSegments: 3,
};

// MATERIALS
const basicMaterial = new THREE.MeshBasicMaterial();
const standardMaterial = new THREE.MeshStandardMaterial();
const matcapMaterial = new THREE.MeshMatcapMaterial({ matcap: matcapTexture });

// LIGHTS
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
const directionalLight = new THREE.DirectionalLight(0x00fffc, 0.9);

// PLANE
const planeGeometry = new THREE.PlaneGeometry(1, 1);
const planeMesh = new THREE.Mesh(planeGeometry, standardMaterial);
planeMesh.rotation.x = Math.PI * -0.5;

// FONTS
const fontLoader = new FontLoader();

const onLoadFont = (text) => (font) => {
  const group = new THREE.Group();

  const axesHelper = new THREE.AxesHelper();

  const textGeometry = new TextGeometry(text, { ...options, font });
  textGeometry.center();
  const textMesh = new THREE.Mesh(textGeometry, standardMaterial);

  // NOTE: Ambient light should be added once per scene
  group.add(
    textMesh,
    axesHelper,
    particules,
    ambientLight,
    directionalLight,
    planeMesh,
  );
  scene.add(group);
};

const create3DText = (text) => {
  fontLoader.load("/fonts/roboto_regular.json", onLoadFont(text));
};

create3DText("Do");

// DEBUG
const gui = new GUI();
gui.add(ambientLight, "intensity").min(0).max(3).step(0.001);
gui.add(directionalLight, "intensity").min(0).max(3).step(0.001);
