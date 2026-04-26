import * as THREE from "three";
import { Grass } from "./Grass.js";
import { Tree } from "./Tree.js";
import { Road } from "./Road.js";
import { Car } from "./Car.js";
import { Truck } from "./Truck.js";

const metaData = [
  {
    type: "forest",
    trees: [
      { tileIndex: -3, height: 50 },
      { tileIndex: 2, height: 30 },
      { tileIndex: 5, height: 50 },
    ],
  },
  {
    type: "car",
    direction: false,
    speed: 1,
    cars: [{ tileIndex: 2, color: 0xff0000 }],
  },
  {
    type: "forest",
    trees: [
      { tileIndex: -5, height: 40 },
      { tileIndex: -2, height: 70 },
      { tileIndex: 7, height: 50 },
    ],
  },
  {
    type: "truck",
    direction: false,
    speed: 1,
    cars: [{ tileIndex: 2, color: 0xff0000 }],
  },
];

export const map = new THREE.Group();

export function initializeMap() {
  const grass = Grass(0);
  map.add(grass);

  addRows();
}

export const addRows = () => {
  metaData.forEach((data, index) => {
    const rowIndex = index + 1;

    if (data.type === "forest") {
      const row = Grass(rowIndex);

      data.trees.forEach(({ tileIndex, height }) => {
        const tree = Tree(tileIndex, height);
        row.add(tree);
      });
      map.add(row);
    }
    if (data.type === "car") {
      const row = Road(rowIndex);

      data.cars.forEach((vehicle) => {
        const car = Car(vehicle.tileIndex, vehicle.color);
        row.add(car);
      });
      map.add(row);
    }
    if (data.type === "truck") {
      const row = Road(rowIndex);

      data.cars.forEach((vehicle) => {
        const truck = Truck(vehicle.tileIndex, vehicle.color);
        row.add(truck);
      });
      map.add(row);
    }
  });
};
