import * as THREE from "three";

export const createPlane = () => {
  // Geometry
  const planeGeometry = new THREE.PlaneGeometry(25, 20);

  // Material
  const planeMaterial = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    side: THREE.DoubleSide,
  });

  // Mesh
  const plane = new THREE.Mesh(planeGeometry, planeMaterial);
  plane.rotation.x = Math.PI * 0.5;

  // Axes helper
  const planeAxeshelper = new THREE.AxesHelper();

  // Group
  const planeGroup = new THREE.Group();
  planeGroup.add(plane);
  planeGroup.add(planeAxeshelper);
  planeGroup.position.y = -1.5;

  return planeGroup;
};
