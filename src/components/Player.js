import * as THREE from "three";

export const Player = () => {
  const playerBody = new THREE.Mesh(
    new THREE.BoxGeometry(15, 15, 20),
    new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true }),
  );
  playerBody.position.z = 10;

  playerBody.castShadow = true;
  playerBody.receiveShadow = true;

  return playerBody;
};

export const player = Player();
