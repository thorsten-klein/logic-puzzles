// Hundred, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NSwiYiI6IjExOTEyMTUxNDMyMzEzMjY2NTMyMTcwMDIiLCJmIjoiMCwwLDI5LDEyLDIxLDAsMCwwLDAsMzMsMzIsMCwxOSwyMywwLDAsMCwwLDMxLDAsMCw2NywwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 19.",
      set: [[0,19]] },
    // 2
    { hint: "No simple step is left. This cell is 19.",
      set: [[1,19]] },
    // 3
    { hint: "No simple step is left. This cell is 11.",
      set: [[5,11]] },
    // 4
    { hint: "No simple step is left. This cell is 17.",
      set: [[7,17]] },
    // 5
    { hint: "No simple step is left. This cell is 34.",
      set: [[8,34]] },
    // 6
    { hint: "No simple step is left. This cell is 23.",
      set: [[14,23]] },
    // 7
    { hint: "No simple step is left. This cell is 26.",
      set: [[15,26]] },
    // 8
    { hint: "No simple step is left. This cell is 35.",
      set: [[17,35]] },
    // 9
    { hint: "No simple step is left. This cell is 12.",
      set: [[20,12]] },
    // 10
    { hint: "No simple step is left. This cell is 21.",
      set: [[24,21]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
