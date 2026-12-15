// Hiroimono, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo4LCJzIjoiMDAwMDAwMDAwMDAwMDAwMDAxMTAwMDAwMTAxMDAwMDAwMTEwMDAwMDExMTAwMDAwMTAwMDAwMDAwMDExMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[48,1]] },
    // 2
    { hint: "No simple step is left. Stone 2 comes next.",
      set: [[40,2]] },
    // 3
    { hint: "No simple step is left. Stone 3 comes next.",
      set: [[24,3]] },
    // 4
    { hint: "No simple step is left. Stone 4 comes next.",
      set: [[26,4]] },
    // 5
    { hint: "No simple step is left. Stone 5 comes next.",
      set: [[34,5]] },
    // 6
    { hint: "No simple step is left. Stone 6 comes next.",
      set: [[42,6]] },
    // 7
    { hint: "No simple step is left. Stone 7 comes next.",
      set: [[41,7]] },
    // 8
    { hint: "No simple step is left. Stone 8 comes next.",
      set: [[33,8]] },
    // 9
    { hint: "No simple step is left. Stone 9 comes next.",
      set: [[17,9]] },
    // 10
    { hint: "No simple step is left. Stone 10 comes next.",
      set: [[18,10]] },
    // 11
    { hint: "No simple step is left. Stone 11 comes next.",
      set: [[58,11]] },
    // 12
    { hint: "No simple step is left. Stone 12 comes next.",
      set: [[59,12]] },
    // 13
    { hint: "No simple step is left. Stone 13 comes next.",
      set: [[62,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
