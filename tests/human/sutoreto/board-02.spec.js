// Sutoreto, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sutoreto', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3V0b3JldG8iLCJkIjp7Im4iOjUsImIiOiIwMDAwMDExMDAwMTAwMDAwMDAwMTAxMDAwIiwidiI6IjAyMDAwMDAwMTAwMDUwMjAwMDAwNTAwNTAifX0',
  steps: [
    // 1
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[0,5]] },
    // 2
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[2,3]] },
    // 3
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[3,4]] },
    // 4
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[4,1]] },
    // 5
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[7,2]] },
    // 6
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[9,3]] },
    // 7
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[11,4]] },
    // 8
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[13,3]] },
    // 9
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[15,4]] },
    // 10
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[16,3]] },
    // 11
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[17,1]] },
    // 12
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[18,2]] },
    // 13
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[22,4]] },
    // 14
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
