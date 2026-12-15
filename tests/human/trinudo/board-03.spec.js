// Trinudo, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NywiYyI6NywiZyI6IjMwMDEwMDEwMDAwMDAwMDAwMjAwMzAxMDAyMDAwMDIwMzAwMDAwMDAwMDMwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[1,3]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[2,3]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[4,3]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[5,3]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[7,1]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[8,2]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[9,1]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[10,2]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[11,3]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[12,1]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[13,3]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[14,3]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[15,2]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[16,3]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[18,1]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[19,3]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[21,3]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[23,3]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[24,3]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[26,2]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[27,1]] },
    // 22
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[28,3]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[29,2]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[31,1]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[33,1]] },
    // 26
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[34,3]] },
    // 27
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[35,1]] },
    // 28
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[36,3]] },
    // 29
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[37,1]] },
    // 30
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[38,3]] },
    // 31
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[39,3]] },
    // 32
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[40,2]] },
    // 33
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[41,3]] },
    // 34
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[43,3]] },
    // 35
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[44,2]] },
    // 36
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[45,2]] },
    // 37
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[46,1]] },
    // 38
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[47,2]] },
    // 39
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[48,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
