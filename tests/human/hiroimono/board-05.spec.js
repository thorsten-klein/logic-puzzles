// Hiroimono, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo4LCJzIjoiMDAxMDAwMDEwMDAwMDAwMTAwMTAwMDAwMTEwMDEwMDAwMDEwMDAwMDAwMTAwMDAwMTAwMDAwMDAxMDAwMDAxMSIsImYiOjI4fX0',
  steps: [
    // 1
    { hint: "From E4 the only stone in sight is B4. So stone 2 is B4.",
      set: [[25,2]] },
    // 2
    { hint: "From B4 the only stone in sight is A4. So stone 3 is A4.",
      set: [[24,3]] },
    // 3
    { hint: "From A4 the only stone in sight is A7. So stone 4 is A7.",
      set: [[48,4]] },
    // 4
    { hint: "From A7 the only stone in sight is A8. So stone 5 is A8.",
      set: [[56,5]] },
    // 5
    { hint: "From A8 the only stone in sight is G8. So stone 6 is G8.",
      set: [[62,6]] },
    // 6
    { hint: "From G8 the only stone in sight is H8. So stone 7 is H8.",
      set: [[63,7]] },
    // 7
    { hint: "From H8 the only stone in sight is H2. So stone 8 is H2.",
      set: [[15,8]] },
    // 8
    { hint: "From H2 the only stone in sight is H1. So stone 9 is H1.",
      set: [[7,9]] },
    // 9
    { hint: "From H1 the only stone in sight is C1. So stone 10 is C1.",
      set: [[2,10]] },
    // 10
    { hint: "From C1 the only stone in sight is C3. So stone 11 is C3.",
      set: [[18,11]] },
    // 11
    { hint: "From C3 the only stone in sight is C5. So stone 12 is C5.",
      set: [[34,12]] },
    // 12
    { hint: "From C5 the only stone in sight is C6. So stone 13 is C6.",
      set: [[42,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
