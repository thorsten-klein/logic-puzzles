// Shakashaka, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NCwiYiI6IjAsMCwwLDEsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[2,2]] },
    // 3
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[5,4]] },
    // 4
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[6,3]] },
    // 5
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[9,1]] },
    // 6
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[10,2]] },
    // 7
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[13,4]] },
    // 8
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[14,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
