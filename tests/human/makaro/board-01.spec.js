// Makaro, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('makaro', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWFrYXJvIiwiZCI6eyJuIjo0LCJnIjoiMDMuLjA0MDQwMzAxMDEwMjAwLi4wMTAyMDAwMjAyMDIiLCJhIjoiLjQuLi4uLi4uNC4uLi4uLiIsInYiOiIwMDAwMDAwNDEwMDEwMDA1In19',
  steps: [
    // 1
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[0,1]] },
    // 2
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[2,1]] },
    // 3
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[3,2]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[5,1]] },
    // 6
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[6,2]] },
    // 7
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[10,3]] },
    // 8
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[12,2]] },
    // 9
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[13,3]] },
    // 10
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[14,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
