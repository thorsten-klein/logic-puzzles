// Shakashaka, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NSwiYiI6IjEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwzLDEsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[2,1]] },
    // 2
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[3,2]] },
    // 3
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[5,1]] },
    // 4
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[6,2]] },
    // 5
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[7,4]] },
    // 6
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[8,3]] },
    // 7
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[10,4]] },
    // 8
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[11,3]] },
    // 9
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[16,1]] },
    // 10
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[17,2]] },
    // 11
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[18,1]] },
    // 12
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[19,2]] },
    // 13
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[21,4]] },
    // 14
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[22,3]] },
    // 15
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[23,4]] },
    // 16
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
