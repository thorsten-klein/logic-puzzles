// Shakashaka, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6OCwiYiI6IjAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDAsMiwwLDAsMSwwLDAsMSwwLDEsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDEifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[2,2]] },
    // 3
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[6,1]] },
    // 4
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[7,2]] },
    // 5
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[9,4]] },
    // 6
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[11,2]] },
    // 7
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[12,1]] },
    // 8
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[13,2]] },
    // 9
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[14,4]] },
    // 10
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[15,3]] },
    // 11
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[18,4]] },
    // 12
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[19,3]] },
    // 13
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[20,4]] },
    // 14
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[22,2]] },
    // 15
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[29,4]] },
    // 16
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[30,3]] },
    // 17
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[36,1]] },
    // 18
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[37,2]] },
    // 19
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[44,4]] },
    // 20
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[46,2]] },
    // 21
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[49,1]] },
    // 22
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[50,2]] },
    // 23
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[51,1]] },
    // 24
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[52,2]] },
    // 25
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[53,4]] },
    // 26
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[54,3]] },
    // 27
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[57,4]] },
    // 28
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[58,3]] },
    // 29
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[59,4]] },
    // 30
    { hint: "No simple step is shown here. A triangle goes in this cell.",
      set: [[60,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
