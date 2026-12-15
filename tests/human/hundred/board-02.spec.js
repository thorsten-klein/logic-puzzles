// Hundred, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NCwiYiI6IjM4MDk1OTU0MTMyOTE5MjIiLCJmIjoiMCwwLDAsMCwwLDQ5LDAsMCwzMSwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 23.",
      set: [[0,23]] },
    // 2
    { hint: "No simple step is left. This cell is 40.",
      set: [[2,40]] },
    // 3
    { hint: "No simple step is left. This cell is 29.",
      set: [[3,29]] },
    // 4
    { hint: "No simple step is left. This cell is 41.",
      set: [[7,41]] },
    // 5
    { hint: "No simple step is left. This cell is 34.",
      set: [[9,34]] },
    // 6
    { hint: "No simple step is left. This cell is 26.",
      set: [[10,26]] },
    // 7
    { hint: "No simple step is left. This cell is 41.",
      set: [[12,41]] },
    // 8
    { hint: "No simple step is left. This cell is 29.",
      set: [[14,29]] },
    // 9
    { hint: "No simple step is left. This cell is 21.",
      set: [[15,21]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
