import { Service } from '@angular/core';
import { DieFace } from '../data/models/die-face';

// The only place that uses Math.random, so tests can swap in a fake with fixed rolls.
@Service()
export class DiceService {
  roll(): DieFace {
    return (Math.floor(Math.random() * 6) + 1) as DieFace;
  }
}
