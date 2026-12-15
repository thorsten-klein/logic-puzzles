// Hiroimono, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo4LCJzIjoiMDEwMDAxMTEwMDAwMTAwMTAwMDEwMDAxMDAwMTAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDEwMDAxMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[12,1]] },
    // 2
    { hint: "From E2 the only stone in sight is H2. So stone 2 is H2.",
      set: [[15,2]] },
    // 3
    { hint: "Suppose stone 3 is H1. From there the only stone in sight is G1 (left). From there the only stone in sight is F1 (left). From there the only stone in sight is B1 (left). From there the only stone in sight is B6 (down). Then no stone is in sight from B6, but 6 stones are left.\nSo stone 3 is H3.",
      set: [[23,3]] },
    // 4
    { hint: "Suppose stone 4 is H7. From there the only stone in sight is H8 (down). From there the only stone in sight is D8 (left). From there the only stone in sight is D4 (up). From there the only stone in sight is D3 (up). Then no stone is in sight from D3, but 5 stones are left.\nSo stone 4 is D3.",
      set: [[19,4]] },
    // 5
    { hint: "From D3 the only stone in sight is D4. So stone 5 is D4.",
      set: [[27,5]] },
    // 6
    { hint: "From D4 the only stone in sight is D8. So stone 6 is D8.",
      set: [[59,6]] },
    // 7
    { hint: "From D8 the only stone in sight is H8. So stone 7 is H8.",
      set: [[63,7]] },
    // 8
    { hint: "From H8 the only stone in sight is H7. So stone 8 is H7.",
      set: [[55,8]] },
    // 9
    { hint: "From H7 the only stone in sight is H1. So stone 9 is H1.",
      set: [[7,9]] },
    // 10
    { hint: "From H1 the only stone in sight is G1. So stone 10 is G1.",
      set: [[6,10]] },
    // 11
    { hint: "From G1 the only stone in sight is F1. So stone 11 is F1.",
      set: [[5,11]] },
    // 12
    { hint: "From F1 the only stone in sight is B1. So stone 12 is B1.",
      set: [[1,12]] },
    // 13
    { hint: "From B1 the only stone in sight is B6. So stone 13 is B6.",
      set: [[41,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
