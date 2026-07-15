import * as THREE from "three";
import * as Tone from "tone";

const sampler = new Tone.Sampler({
  urls: {
    C4: "C4.mp3",
    "D#4": "Ds4.mp3",
    "F#4": "Fs4.mp3",
    A4: "A4.mp3",
  },
  release: 1,
  baseUrl: "https://tonejs.github.io/audio/salamander/",
}).toDestination();

const startPitch = (pitch) => {
  Tone.start().then(() => {
    const now = Tone.now();
    sampler.triggerAttackRelease(pitch, "4n", now);
  });
};

export const createCube = (position, key, pitch) => {
  // Geometry
  const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);

  // Material
  const material = new THREE.MeshStandardMaterial({
    color: "#ffffff",
  });
  material.roughness = 0.4;

  // Mesh
  const mesh = new THREE.Mesh(geometry, material);

  // Axes helper
  const cubeAxesHelper = new THREE.AxesHelper();

  // Lights
  const spotLight = new THREE.SpotLight("#ffffff", 1, 4, Math.PI * 0.1, 1, 5);
  spotLight.position.set(0, 2, 1);
  spotLight.intensity = 5;
  spotLight.target.position.set(0, 0, 0);
  const spotLightHelper = new THREE.SpotLightHelper(spotLight);

  //Events;
  window.addEventListener("keydown", (event) => {
    if (event.key === key) {
      spotLight.intensity = 20;

      !event.repeat && startPitch(pitch);
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === key) {
      spotLight.intensity = 5;
    }
  });

  // Cube
  const cube = new THREE.Group();
  cube.add(mesh);
  // cube.add(cubeAxesHelper);

  // Group
  const cubeGroup = new THREE.Group();
  cubeGroup.position.x = position;
  cubeGroup.add(cube);
  cubeGroup.add(spotLight);
  cubeGroup.add(spotLight.target);
  // cubeGroup.add(spotLightHelper);

  return { cubeGroup, cube, spotLight, pitch };
};
