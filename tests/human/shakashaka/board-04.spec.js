// Shakashaka, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NywiYiI6IjAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwzLDAsMSwwLDAsMCwwLDAsMCwwLDAsNCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwxLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[4,1]] },
    // 2
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[5,2]] },
    // 3
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[7,1]] },
    // 4
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[8,2]] },
    // 5
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[11,4]] },
    // 6
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[12,3]] },
    // 7
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[14,4]] },
    // 8
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[16,2]] },
    // 9
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[22,4]] },
    // 10
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[23,3]] },
    // 11
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[25,1]] },
    // 12
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[26,2]] },
    // 13
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[29,1]] },
    // 14
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[30,2]] },
    // 15
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[32,4]] },
    // 16
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[33,3]] },
    // 17
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[35,1]] },
    // 18
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[37,3]] },
    // 19
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[39,1]] },
    // 20
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[40,2]] },
    // 21
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[42,4]] },
    // 22
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[43,3]] },
    // 23
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[46,4]] },
    // 24
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[47,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
