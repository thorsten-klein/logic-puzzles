// Hiroimono, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo1LCJzIjoiMTAwMDExMTAwMTEwMTAwMDAwMDAxMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[12,1]] },
    // 2
    { hint: "From C3 the only stone in sight is A3. So stone 2 is A3.",
      set: [[10,2]] },
    // 3
    { hint: "Suppose stone 3 is A5. Then no stone is in sight from A5, but 5 stones are left.\nSo stone 3 is A2.",
      set: [[5,3]] },
    // 4
    { hint: "Suppose stone 4 is A1. From there the only stone in sight is E1 (right). Then the stone at A5 can never be reached.\nSo stone 4 is B2.",
      set: [[6,4]] },
    // 5
    { hint: "From B2 the only stone in sight is E2. So stone 5 is E2.",
      set: [[9,5]] },
    // 6
    { hint: "From E2 the only stone in sight is E1. So stone 6 is E1.",
      set: [[4,6]] },
    // 7
    { hint: "From E1 the only stone in sight is A1. So stone 7 is A1.",
      set: [[0,7]] },
    // 8
    { hint: "From A1 the only stone in sight is A5. So stone 8 is A5.",
      set: [[20,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
