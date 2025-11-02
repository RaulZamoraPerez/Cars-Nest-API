import { Car } from "src/cars/interfaces/car.interface";

import { v4 as uuidv4 } from 'uuid';

export const CARS_SEED: Car[] =[
  {
    id: uuidv4(),
    brand: 'Toyota',
    model: 'corolla',
  },
  {
    id: uuidv4(),
    brand: 'Honda',
    model: 'civic',
  },
  {
    id: uuidv4(),
    brand: 'Ford',
    model: 'mustang',
  }
 
]


