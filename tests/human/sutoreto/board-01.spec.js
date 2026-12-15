// Sutoreto, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sutoreto', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3V0b3JldG8iLCJkIjp7Im4iOjQsImIiOiIwMDAxMDAwMDExMTAxMDAwIiwidiI6IjAwMDAwMTIwMDAwMDAwMjQifX0',
  steps: [
    // 1
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[0,3]] },
    // 2
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[1,2]] },
    // 3
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[2,1]] },
    // 4
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[4,4]] },
    // 5
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[7,3]] },
    // 6
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[11,2]] },
    // 7
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[13,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
