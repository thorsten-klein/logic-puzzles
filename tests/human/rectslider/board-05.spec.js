// Rectslider, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NywiYyI6NywicCI6W1szOSwtMSwwXSxbMzEsMywwXSxbMzMsMiwwXSxbNywwLDBdLFs4LDAsMF0sWzI1LC0xLDBdLFs0MywtMSwwXSxbMzUsMywwXSxbMTYsLTEsMF0sWzI2LC0xLDBdXX19',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[0,46]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[1,10]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,47]] },
    // 4
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[5,11]] },
    // 5
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[6,45]] },
    // 6
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[7,14]] },
    // 7
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[8,15]] },
    // 8
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[9,12]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
