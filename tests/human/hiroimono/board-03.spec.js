// Hiroimono, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo3LCJzIjoiMTAwMDAxMDAwMDAwMTAwMDAwMDEwMTAwMDAwMDAwMDAwMDAwMDEwMDAxMDAxMTExMCIsImYiOjQxfX0',
  steps: [
    // 1
    { hint: "From G6 the only stone in sight is C6. So stone 2 is C6.",
      set: [[37,2]] },
    // 2
    { hint: "From C6 the only stone in sight is C7. So stone 3 is C7.",
      set: [[44,3]] },
    // 3
    { hint: "From C7 the only stone in sight is D7. So stone 4 is D7.",
      set: [[45,4]] },
    // 4
    { hint: "From D7 the only stone in sight is E7. So stone 5 is E7.",
      set: [[46,5]] },
    // 5
    { hint: "From E7 the only stone in sight is F7. So stone 6 is F7.",
      set: [[47,6]] },
    // 6
    { hint: "From F7 the only stone in sight is F3. So stone 7 is F3.",
      set: [[19,7]] },
    // 7
    { hint: "From F3 the only stone in sight is F2. So stone 8 is F2.",
      set: [[12,8]] },
    // 8
    { hint: "From F2 the only stone in sight is F1. So stone 9 is F1.",
      set: [[5,9]] },
    // 9
    { hint: "From F1 the only stone in sight is A1. So stone 10 is A1.",
      set: [[0,10]] },
    // 10
    { hint: "From A1 the only stone in sight is A4. So stone 11 is A4.",
      set: [[21,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
