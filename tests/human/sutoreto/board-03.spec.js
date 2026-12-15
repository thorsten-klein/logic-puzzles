// Sutoreto, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sutoreto', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3V0b3JldG8iLCJkIjp7Im4iOjYsImIiOiIwMDAwMTAwMDAwMDAwMDAxMDAxMTAxMDAxMDAwMTAxMDAwMDAiLCJ2IjoiMDAwMjAwMDAwMDAwMzA0MDAxMDAwMDEwMDQyMDA2MDAxNDA1In19',
  steps: [
    // 1
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[0,1]] },
    // 2
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[1,4]] },
    // 3
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[2,3]] },
    // 4
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[5,3]] },
    // 5
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[6,2]] },
    // 6
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[7,6]] },
    // 7
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[8,5]] },
    // 8
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[9,1]] },
    // 9
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[10,3]] },
    // 10
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[11,4]] },
    // 11
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[13,5]] },
    // 12
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[16,2]] },
    // 13
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[20,6]] },
    // 14
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[23,2]] },
    // 15
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[27,3]] },
    // 16
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[31,3]] },
    // 17
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
