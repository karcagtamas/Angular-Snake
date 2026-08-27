import Food from './food';

export const FOODS = {
  normal: new Food(
    '#00ff00',
    (game) => {
      game.point += 1;
    },
    null,
  ),
  higher: new Food(
    '#FFFF00',
    (game) => {
      game.point += 1;
    },
    null,
  ),
  killer: new Food(
    '#00FFFF',
    (game) => {
      // TODO: Finish game
    },
    null,
  ),
};
