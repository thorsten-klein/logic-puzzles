// Hamle, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamle', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFtbGUiLCJkIjp7Im4iOjUsImIiOiIwLjIsOS40LDE2LjMsMjQuMiJ9fQ',
  steps: [
    // 1
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[1,3]] },
    // 2
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[0,1]] },
    // 3
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[2,1]] },
    // 4
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[3,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
