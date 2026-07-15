import * as THREE from "three";
import { createCube } from "./geometries/cube";
import { createPlane } from "./geometries/plane";

const createGroup = (keys, pitches, position) => {
  // Group
  const group = new THREE.Group();
  group.position.x = position;

  // Light
  const pointLight = new THREE.PointLight("#ffffff", 0.25, 4, 1);
  const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.1);
  // group.add(pointLight);
  // group.add(pointLightHelper);

  // Objects
  const objects = [
    createCube(-1, keys[0], pitches[0]),
    createCube(1, keys[1], pitches[1]),
  ];
  objects.forEach(({ cubeGroup }) => {
    group.add(cubeGroup);
  });

  // Methods
  group.animate = (ellapsedTime, averageFrequency, groupNumber) =>
    // group.animate = (ellapsedTime, groupNumber) =>
    objects.forEach(({ cube }, index) => {
      cube.rotation.x = Math.sin(ellapsedTime * 0.25 + index + groupNumber);
      cube.rotation.y = Math.cos(ellapsedTime * 0.25 + index - groupNumber);
      cube.scale.x = 1 + averageFrequency * 0.01;
      cube.scale.y = 1 + averageFrequency * 0.01;
      cube.scale.z = 1 + averageFrequency * 0.01;
    });

  group.illuminate = (note) => {
    objects.forEach(({ spotLight, pitch }) => {
      if (note === pitch) {
        spotLight.intensity = 20;
      } else {
        spotLight.intensity = 5;
      }
    });
  };

  group.unIlluminate = () => {
    objects.forEach(({ spotLight, pitch }) => {
      spotLight.intensity = 5;
    });
  };

  // Return
  return group;
};

export const group1 = createGroup(["s", "d"], ["C5", "D5"], -6);
export const group2 = createGroup(["f", "g"], ["E5", "F5"], -2);
export const group3 = createGroup(["h", "j"], ["G5", "A5"], 2);
export const group4 = createGroup(["k", "l"], ["B5", "C6"], 6);
export const plane = createPlane();
