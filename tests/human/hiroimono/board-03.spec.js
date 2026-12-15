// Hiroimono, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo3LCJzIjoiMTAwMTAwMTAwMDAwMTEwMDAwMDAwMTAxMDAwMDExMDAwMDAwMDAwMDAwMTEwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[23,1]] },
    // 2
    { hint: "From C4 the only stone in sight is A4. So stone 2 is A4.",
      set: [[21,2]] },
    // 3
    { hint: "Suppose stone 3 is A1. From there the only stone in sight is D1 (right). From there the only stone in sight is G1 (right). From there the only stone in sight is G2 (down). From there the only stone in sight is F2 (left). Then no stone is in sight from F2, but 4 stones are left.\nSo stone 3 is A5.",
      set: [[28,3]] },
    // 4
    { hint: "Suppose stone 4 is A7. From there the only stone in sight is B7 (right). From there the only stone in sight is B5 (up). Then no stone is in sight from B5, but 5 stones are left.\nSo stone 4 is B5.",
      set: [[29,4]] },
    // 5
    { hint: "From B5 the only stone in sight is B7. So stone 5 is B7.",
      set: [[43,5]] },
    // 6
    { hint: "From B7 the only stone in sight is A7. So stone 6 is A7.",
      set: [[42,6]] },
    // 7
    { hint: "From A7 the only stone in sight is A1. So stone 7 is A1.",
      set: [[0,7]] },
    // 8
    { hint: "From A1 the only stone in sight is D1. So stone 8 is D1.",
      set: [[3,8]] },
    // 9
    { hint: "From D1 the only stone in sight is G1. So stone 9 is G1.",
      set: [[6,9]] },
    // 10
    { hint: "From G1 the only stone in sight is G2. So stone 10 is G2.",
      set: [[13,10]] },
    // 11
    { hint: "From G2 the only stone in sight is F2. So stone 11 is F2.",
      set: [[12,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
