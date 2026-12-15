// Hamle, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamle', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGFtbGUiLCJkIjp7Im4iOjcsImIiOiIxOS41LDE0LjIsNDMuMiw3LjYsMy40LDUuNiwyMC4zLDI2LjQifX0',
  steps: [
    // 1
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[0,3]] },
    // 2
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[3,1]] },
    // 3
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[4,2]] },
    // 4
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[5,2]] },
    // 5
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[7,3]] },
    // 6
    { hint: "This block has only one way to go: the others leave the grid or touch another block.",
      set: [[2,1]] },
    // 7
    { hint: "No simple step is left. This block moves this way.",
      set: [[1,0]] },
    // 8
    { hint: "No simple step is left. This block moves this way.",
      set: [[6,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
