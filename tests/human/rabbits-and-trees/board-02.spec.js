// Rabbits and Trees, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rabbits-and-trees', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmFiYml0cy1hbmQtdHJlZXMiLCJkIjp7Im4iOjUsImciOiIuLi4uLi4uMTIuLi4uMi4uLi4yMjEyLi4uIn19',
  steps: [
    // 1
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[0,1]] },
    // 2
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[3,2]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[5,2]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[9,3]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[10,1]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[11,1]] },
    // 11
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[12,3]] },
    // 12
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[14,2]] },
    // 13
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[15,3]] },
    // 14
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[16,2]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row, a column or a number.",
      set: [[17,1]] },
    // 16
    { hint: "This cell must be a rabbit: anything else breaks a row, a column or a number.",
      set: [[22,2]] },
    // 17
    { hint: "This cell must be a tree: anything else breaks a row, a column or a number.",
      set: [[23,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
