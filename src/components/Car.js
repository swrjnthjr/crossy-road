import * as THREE from "three";
import { tileSize } from "../constants";
import { Wheel } from "./Wheel.js";

export const Car = (tileIndex, color, direction) => {
  const car = new THREE.Group();
  car.position.x = tileIndex * tileSize;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(60, 30, 15),
    new THREE.MeshStandardMaterial({ color: color, flatShading: true }),
  );
  body.position.z = 12;
  body.castShadow = true;
  body.receiveShadow = true;
  car.add(body);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(33, 24, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true }),
  );
  cabin.position.x = -6;
  cabin.position.z = 22;
  car.add(cabin);

  const frontWheel = Wheel(18);
  car.add(frontWheel);

  const backWheel = Wheel(-18);
  car.add(backWheel);

  return car;
};
