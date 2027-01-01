import { Service } from '@angular/core';
import { DieFace } from '../data/models/die-face';

// Rolls dice. The only place in the app that uses Math.random, so anything that
// rolls can be given a fake DiceService in tests with predictable results.
@Service()
export class DiceService {
  roll(): DieFace {
    return (Math.floor(Math.random() * 6) + 1) as DieFace;
  }
}
