import * as THREE from "three";

// const particulesGeometry = new THREE.SphereGeometry(1, 32, 32);
const particulesGeometry = new THREE.BufferGeometry();
const count = 100;
const positions = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 2;
}

particulesGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3),
);

const material = new THREE.PointsMaterial({
  size: 0.025,
  sizeAttenuation: true,
});

export const particules = new THREE.Points(particulesGeometry, material);
