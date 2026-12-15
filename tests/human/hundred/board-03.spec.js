// Hundred, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NCwiYiI6IjM4NDEzMTU3OTIzMTE4MjUiLCJmIjoiMCwwLDAsMTQsMCwwLDAsMzcsMCwwLDM4LDAsMCw0OCwwLDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 33.",
      set: [[0,33]] },
    // 2
    { hint: "No simple step is left. This cell is 45.",
      set: [[2,45]] },
    // 3
    { hint: "No simple step is left. This cell is 33.",
      set: [[4,33]] },
    // 4
    { hint: "No simple step is left. This cell is 15.",
      set: [[5,15]] },
    // 5
    { hint: "No simple step is left. This cell is 15.",
      set: [[6,15]] },
    // 6
    { hint: "No simple step is left. This cell is 19.",
      set: [[8,19]] },
    // 7
    { hint: "No simple step is left. This cell is 29.",
      set: [[9,29]] },
    // 8
    { hint: "No simple step is left. This cell is 14.",
      set: [[11,14]] },
    // 9
    { hint: "No simple step is left. This cell is 15.",
      set: [[12,15]] },
    // 10
    { hint: "No simple step is left. This cell is 35.",
      set: [[15,35]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
