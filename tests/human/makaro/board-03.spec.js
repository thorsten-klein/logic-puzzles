// Makaro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('makaro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFrYXJvIiwiZCI6eyJuIjo3LCJnIjoiMDQwNDBiMDMwODBjMGMwNDBiMGIwMzA4MDEwMTA1MDUwMC4uMDgwMTBkMGEwYTAwMDAwMjAyMDIwYTBhMDAwZzAyLi4wNy4uMGEwMDA5MGUwZS4uMDYwNi4uMDkwOS4uMGYiLCJhIjoiLi4uLi4uLi4uLi4uLi4uLi4xLi4uLi4uLi4uLi4uLi4uMC4zLi4uLi4yLi4wLi4yLiIsInYiOiIwMDAwMDAwMDAwMDMwMDAxMDAwMDAzMDAwMDAzMjAzMDAwMDA1MDAwMDAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[0,2]] },
    // 2
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[1,3]] },
    // 3
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[2,1]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[3,2]] },
    // 5
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[4,1]] },
    // 6
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[5,2]] },
    // 7
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[6,1]] },
    // 8
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[7,1]] },
    // 9
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[8,2]] },
    // 10
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[9,3]] },
    // 11
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[10,1]] },
    // 12
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[12,1]] },
    // 13
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[13,2]] },
    // 14
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[14,2]] },
    // 15
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[16,2]] },
    // 16
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[18,2]] },
    // 17
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[19,3]] },
    // 18
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[20,1]] },
    // 19
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[22,4]] },
    // 20
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[23,1]] },
    // 21
    { hint: "Only 5 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[24,5]] },
    // 22
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[25,1]] },
    // 23
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[26,4]] },
    // 24
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[29,1]] },
    // 25
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[31,1]] },
    // 26
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[32,2]] },
    // 27
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[34,1]] },
    // 28
    { hint: "Only 4 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[37,4]] },
    // 29
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[38,2]] },
    // 30
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[39,1]] },
    // 31
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[40,2]] },
    // 32
    { hint: "Only 2 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[42,2]] },
    // 33
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[45,1]] },
    // 34
    { hint: "Only 3 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[46,3]] },
    // 35
    { hint: "Only 1 fits here: its room, its neighbours and the arrows leave no other choice.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
