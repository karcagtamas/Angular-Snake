import Point from './point';
import { Direction } from './directions';

export default class Snake {
  length: number = 5;
  bodyColor: string = '#ffffff';
  headColor: string = '#ff0000';
  speed: number = 100;
  direction: Direction = Direction.UP;
  head: Point;
  body: Point[];

  constructor(headPosition: Point, length: number) {
    this.head = headPosition;
    for (let i = 0; i < length; i++) {
      this.body = [...this.body, new Point(this.head.x + 1, this.head.y)];
    }
  }
}
