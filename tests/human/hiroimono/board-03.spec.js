// Hiroimono, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo3LCJzIjoiMTEwMDAwMDEwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDAwMTEwMTExMDAxMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[44,1]] },
    // 2
    { hint: "No simple step is left. Stone 2 comes next.",
      set: [[37,2]] },
    // 3
    { hint: "No simple step is left. Stone 3 comes next.",
      set: [[39,3]] },
    // 4
    { hint: "No simple step is left. Stone 4 comes next.",
      set: [[18,4]] },
    // 5
    { hint: "No simple step is left. Stone 5 comes next.",
      set: [[20,5]] },
    // 6
    { hint: "No simple step is left. Stone 6 comes next.",
      set: [[41,6]] },
    // 7
    { hint: "No simple step is left. Stone 7 comes next.",
      set: [[40,7]] },
    // 8
    { hint: "No simple step is left. Stone 8 comes next.",
      set: [[36,8]] },
    // 9
    { hint: "No simple step is left. Stone 9 comes next.",
      set: [[1,9]] },
    // 10
    { hint: "No simple step is left. Stone 10 comes next.",
      set: [[0,10]] },
    // 11
    { hint: "No simple step is left. Stone 11 comes next.",
      set: [[7,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
