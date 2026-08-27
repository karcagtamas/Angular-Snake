import Game from './game';
import Point from './point';

export default class Food {
  color: string;
  position: Point;

  setting: (game: Game) => void;

  constructor(color: string, setting: (game: Game) => void, position: Point) {
    this.color = color;
    this.setting = setting;
    this.position = position;
  }
}
