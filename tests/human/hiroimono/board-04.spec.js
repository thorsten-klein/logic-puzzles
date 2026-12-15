// Hiroimono, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo3LCJzIjoiMDAwMTAxMDAwMDEwMDEwMDAwMDAwMDAwMTAwMDEwMDEwMDAwMTAxMDAwMTEwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[13,1]] },
    // 2
    { hint: "From G2 the only stone in sight is D2. So stone 2 is D2.",
      set: [[10,2]] },
    // 3
    { hint: "Suppose stone 3 is D1. From there the only stone in sight is F1 (right). Then no stone is in sight from F1, but 7 stones are left.\nSo stone 3 is D4.",
      set: [[24,3]] },
    // 4
    { hint: "From D4 the only stone in sight is D5. So stone 4 is D5.",
      set: [[31,4]] },
    // 5
    { hint: "Suppose stone 5 is D6. From there the only stone in sight is B6 (left). From there the only stone in sight is B7 (down). From there the only stone in sight is A7 (left). From there the only stone in sight is A5 (up). Then no stone is in sight from A5, but 2 stones are left.\nSo stone 5 is A5.",
      set: [[28,5]] },
    // 6
    { hint: "From A5 the only stone in sight is A7. So stone 6 is A7.",
      set: [[42,6]] },
    // 7
    { hint: "From A7 the only stone in sight is B7. So stone 7 is B7.",
      set: [[43,7]] },
    // 8
    { hint: "From B7 the only stone in sight is B6. So stone 8 is B6.",
      set: [[36,8]] },
    // 9
    { hint: "From B6 the only stone in sight is D6. So stone 9 is D6.",
      set: [[38,9]] },
    // 10
    { hint: "From D6 the only stone in sight is D1. So stone 10 is D1.",
      set: [[3,10]] },
    // 11
    { hint: "From D1 the only stone in sight is F1. So stone 11 is F1.",
      set: [[5,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
