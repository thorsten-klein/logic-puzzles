// Rabbits and Trees, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rabbits-and-trees', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmFiYml0cy1hbmQtdHJlZXMiLCJkIjp7Im4iOjQsImciOiIuMS4uLi4uLi4xLi4yLi4uIn19',
  steps: [
    // 1
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[0,3]] },
    // 2
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[2,2]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[3,1]] },
    // 4
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[4,2]] },
    // 5
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[5,3]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[6,1]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[7,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[8,1]] },
    // 9
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[10,3]] },
    // 10
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[11,2]] },
    // 11
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[13,2]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[14,1]] },
    // 13
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
