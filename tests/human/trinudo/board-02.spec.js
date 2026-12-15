// Trinudo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDAwMDIxMDAwMDAwMDAwMDAwMDMxMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[0,3]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[2,2]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[3,2]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[4,1]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[5,3]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[8,3]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[9,2]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[10,3]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[11,2]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[12,3]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[13,3]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[14,2]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[15,1]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[16,3]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[17,2]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[18,2]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[19,3]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[20,3]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[23,3]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
