// Hiroimono, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo1LCJzIjoiMDAwMDAxMDAwMDAwMDExMDAwMDExMTEwMSIsImYiOjEzfX0',
  steps: [
    // 1
    { hint: "From D3 the only stone in sight is E3. So stone 2 is E3.",
      set: [[14,2]] },
    // 2
    { hint: "From E3 the only stone in sight is E4. So stone 3 is E4.",
      set: [[19,3]] },
    // 3
    { hint: "From E4 the only stone in sight is E5. So stone 4 is E5.",
      set: [[24,4]] },
    // 4
    { hint: "From E5 the only stone in sight is C5. So stone 5 is C5.",
      set: [[22,5]] },
    // 5
    { hint: "From C5 the only stone in sight is B5. So stone 6 is B5.",
      set: [[21,6]] },
    // 6
    { hint: "From B5 the only stone in sight is A5. So stone 7 is A5.",
      set: [[20,7]] },
    // 7
    { hint: "From A5 the only stone in sight is A2. So stone 8 is A2.",
      set: [[5,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
