// Shakashaka, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NiwiYiI6IjEsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwwLDEsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[2,1]] },
    // 2
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[3,2]] },
    // 3
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[8,4]] },
    // 4
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[9,3]] },
    // 5
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[10,1]] },
    // 6
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[11,2]] },
    // 7
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[16,4]] },
    // 8
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[17,3]] },
    // 9
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[19,1]] },
    // 10
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[20,2]] },
    // 11
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[24,1]] },
    // 12
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[26,3]] },
    // 13
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[27,1]] },
    // 14
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[28,2]] },
    // 15
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[30,4]] },
    // 16
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[31,3]] },
    // 17
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[33,4]] },
    // 18
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[34,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
