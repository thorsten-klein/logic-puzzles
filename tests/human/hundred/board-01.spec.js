// Hundred, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6MywiYiI6IjM1MTUxMDE5NSIsImYiOiIzMiw1NSwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 13.",
      set: [[2,13]] },
    // 2
    { hint: "No simple step is left. This cell is 54.",
      set: [[3,54]] },
    // 3
    { hint: "No simple step is left. This cell is 16.",
      set: [[4,16]] },
    // 4
    { hint: "No simple step is left. This cell is 30.",
      set: [[5,30]] },
    // 5
    { hint: "No simple step is left. This cell is 14.",
      set: [[6,14]] },
    // 6
    { hint: "No simple step is left. This cell is 29.",
      set: [[7,29]] },
    // 7
    { hint: "No simple step is left. This cell is 57.",
      set: [[8,57]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
