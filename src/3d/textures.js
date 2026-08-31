import * as THREE from "three";

const textureLoader = new THREE.TextureLoader();
const matcapTexture = textureLoader.load("/matcaps/carpaint-2.png");
matcapTexture.colorSpace = THREE.SRGBColorSpace;

export { matcapTexture };
