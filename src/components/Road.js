import * as THREE from "three";
import { tilePerRow, tileSize } from "../constants.js";

export const Road = (rowIndex) => {
  const road = new THREE.Group();
  road.position.y = rowIndex * tileSize;

  const foundation = new THREE.Mesh(
    new THREE.PlaneGeometry(tilePerRow * tileSize, tileSize),
    new THREE.MeshStandardMaterial({ color: 0x454a54 }),
  );

  foundation.receiveShadow = true;
  road.add(foundation);

  return road;
};
