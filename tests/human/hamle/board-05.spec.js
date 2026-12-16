// Hamle, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamle', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGFtbGUiLCJkIjp7Im4iOjcsImIiOiIzNy40LDEwLjQsMS42LDQ3LjUsNDYuMyw0LjMsNDUuNSwxMi4zIn19',
  steps: [
    // 1
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[1,2]] },
    // 2
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[2,2]] },
    // 3
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[3,0]] },
    // 4
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[4,0]] },
    // 5
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[5,3]] },
    // 6
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[6,0]] },
    // 7
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[0,1]] },
    // 8
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[7,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
