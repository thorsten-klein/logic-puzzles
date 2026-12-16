// Hiroimono, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo3LCJzIjoiMTAwMTAwMTEwMDAwMDAxMDAwMDAwMTAwMDAwMDAwMDAxMDAxMDAwMDEwMDAwMDEwMSIsImYiOjMyfX0',
  steps: [
    // 1
    { hint: "From E5 the only stone in sight is E7. So stone 2 is E7.",
      set: [[46,2]] },
    // 2
    { hint: "From E7 the only stone in sight is G7. So stone 3 is G7.",
      set: [[48,3]] },
    // 3
    { hint: "From G7 the only stone in sight is G1. So stone 4 is G1.",
      set: [[6,4]] },
    // 4
    { hint: "From G1 the only stone in sight is D1. So stone 5 is D1.",
      set: [[3,5]] },
    // 5
    { hint: "From D1 the only stone in sight is A1. So stone 6 is A1.",
      set: [[0,6]] },
    // 6
    { hint: "From A1 the only stone in sight is A2. So stone 7 is A2.",
      set: [[7,7]] },
    // 7
    { hint: "From A2 the only stone in sight is A3. So stone 8 is A3.",
      set: [[14,8]] },
    // 8
    { hint: "From A3 the only stone in sight is A4. So stone 9 is A4.",
      set: [[21,9]] },
    // 9
    { hint: "From A4 the only stone in sight is A6. So stone 10 is A6.",
      set: [[35,10]] },
    // 10
    { hint: "From A6 the only stone in sight is F6. So stone 11 is F6.",
      set: [[40,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
