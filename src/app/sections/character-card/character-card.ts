import { Component } from '@angular/core';
import { Die, DieFace } from '../../shared/die/die';
import { Knight } from '../../shared/knight/knight';

interface Trait {
  name: string;
  description: string;
  score: DieFace;
}

@Component({
  selector: 'app-character-card',
  imports: [Knight, Die],
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
})
export class CharacterCard {
  protected readonly traits: Trait[] = [
    { name: 'Code', description: 'C#, .NET, TypeScript', score: 5 },
    { name: 'Craft', description: 'DDD and Clean Architecture', score: 4 },
    { name: 'Grit', description: 'Career changer, never quits', score: 6 },
  ];
}
