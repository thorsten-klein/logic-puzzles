// Trinudo, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMzAwMzAwMDAwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[1,2]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[0,2]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[3,3]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[4,1]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[6,1]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[7,3]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[8,2]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[9,3]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[10,3]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[11,1]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[12,2]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[14,2]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
