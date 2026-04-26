import * as THREE from "three";
import { tileSize } from "../constants";
import { Wheel } from "./Wheel.js";

export const Truck = (tileIndex, color, direction) => {
  const truck = new THREE.Group();
  truck.position.x = tileIndex * tileSize;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(40, 30, 40),
    new THREE.MeshStandardMaterial({ color: color, flatShading: true }),
  );
  body.position.z = 22;
  body.castShadow = true;
  body.receiveShadow = true;
  truck.add(body);

  const trailer = new THREE.Mesh(
    new THREE.BoxGeometry(80, 30, 44),
    new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true }),
  );
  trailer.position.x = -61;
  trailer.position.z = 24;
  trailer.castShadow = true;
  trailer.receiveShadow = true;

  truck.add(trailer);

  const frontWheel = Wheel(5);
  truck.add(frontWheel);

  const middleWheel = Wheel(-35);
  truck.add(middleWheel);

  const backWheel = Wheel(-80);
  truck.add(backWheel);

  return truck;
};
