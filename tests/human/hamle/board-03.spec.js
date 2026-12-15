// Hamle, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamle', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFtbGUiLCJkIjp7Im4iOjYsImIiOiIyMS4zLDI1LjIsMTQuMiwwLjEsMS4xLDMzLjMifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This block moves this way.",
      set: [[0,3]] },
    // 2
    { hint: "No simple step is left. This block moves this way.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. This block moves this way.",
      set: [[2,1]] },
    // 4
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[5,3]] },
    // 5
    { hint: "No simple step is left. This block moves this way.",
      set: [[3,2]] },
    // 6
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
