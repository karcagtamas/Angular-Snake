import Snake from './snake';
import Table from './table';

export default class Game {
  point: number = 0;
  snake: Snake;
  table: Table;
  seconds: number = 0;
  difficulty: number = 0;
  isOn: boolean = false;
  reseted: boolean = true;

  constructor() {
    this.snake = null;
    this.table = new Table();
  }
}
