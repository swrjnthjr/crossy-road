import * as THREE from "three";

export const Wheel = (xPosition) => {
  const wheel = new THREE.Mesh(
    new THREE.BoxGeometry(12, 33, 12),
    new THREE.MeshStandardMaterial({ color: 0x333333, flatShading: true }),
  );
  wheel.position.x = xPosition;
  wheel.position.z = 6;
  return wheel;
};
