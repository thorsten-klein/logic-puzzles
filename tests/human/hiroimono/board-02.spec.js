// Hiroimono, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo2LCJzIjoiMDEwMTAwMTEwMTAwMTAwMDAwMTAwMDAwMDAwMDEwMDEwMDEwIiwiZiI6MTh9fQ',
  steps: [
    // 1
    { hint: "From A4 the only stone in sight is A3. So stone 2 is A3.",
      set: [[12,2]] },
    // 2
    { hint: "From A3 the only stone in sight is A2. So stone 3 is A2.",
      set: [[6,3]] },
    // 3
    { hint: "From A2 the only stone in sight is B2. So stone 4 is B2.",
      set: [[7,4]] },
    // 4
    { hint: "Suppose stone 5 is B1. From there the only stone in sight is D1 (right). From there the only stone in sight is D2 (down). Then no stone is in sight from D2, but 3 stones are left.\nSuppose stone 5 is B6. From there the only stone in sight is E6 (right). From there the only stone in sight is E5 (up). Then no stone is in sight from E5, but 3 stones are left.\nSo stone 5 is D2.",
      set: [[9,5]] },
    // 5
    { hint: "From D2 the only stone in sight is D1. So stone 6 is D1.",
      set: [[3,6]] },
    // 6
    { hint: "From D1 the only stone in sight is B1. So stone 7 is B1.",
      set: [[1,7]] },
    // 7
    { hint: "From B1 the only stone in sight is B6. So stone 8 is B6.",
      set: [[31,8]] },
    // 8
    { hint: "From B6 the only stone in sight is E6. So stone 9 is E6.",
      set: [[34,9]] },
    // 9
    { hint: "From E6 the only stone in sight is E5. So stone 10 is E5.",
      set: [[28,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
