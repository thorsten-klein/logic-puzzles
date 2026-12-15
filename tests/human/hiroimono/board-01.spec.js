// Hiroimono, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo1LCJzIjoiMDAxMTExMTEwMTAwMDAwMDEwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[16,1]] },
    // 2
    { hint: "No simple step is left. Stone 2 comes next.",
      set: [[6,2]] },
    // 3
    { hint: "No simple step is left. Stone 3 comes next.",
      set: [[7,3]] },
    // 4
    { hint: "No simple step is left. Stone 4 comes next.",
      set: [[2,4]] },
    // 5
    { hint: "No simple step is left. Stone 5 comes next.",
      set: [[3,5]] },
    // 6
    { hint: "No simple step is left. Stone 6 comes next.",
      set: [[4,6]] },
    // 7
    { hint: "No simple step is left. Stone 7 comes next.",
      set: [[9,7]] },
    // 8
    { hint: "No simple step is left. Stone 8 comes next.",
      set: [[5,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
