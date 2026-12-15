// Trinudo, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAxMjAwMDAyMzAwMDAwMDMxMDAwMDIwMDIwMDAwMDAwMDAwMDAwMDEwMzAwMjAwMDAwMDAwMDIwMDAwMjAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[0,3]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[3,2]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[4,3]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[5,3]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[6,2]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[9,3]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[10,1]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[11,3]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[12,1]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[13,3]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[14,1]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[17,2]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[18,2]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[19,3]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[20,2]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[22,3]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[23,3]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[25,3]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[26,1]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[27,3]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[28,1]] },
    // 22
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[29,3]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[30,2]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[31,2]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[32,2]] },
    // 26
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[33,3]] },
    // 27
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[34,2]] },
    // 28
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[35,1]] },
    // 29
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[36,2]] },
    // 30
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[37,3]] },
    // 31
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[38,3]] },
    // 32
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[40,1]] },
    // 33
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[42,2]] },
    // 34
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[43,3]] },
    // 35
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[45,1]] },
    // 36
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[46,2]] },
    // 37
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[47,3]] },
    // 38
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[48,3]] },
    // 39
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[49,1]] },
    // 40
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[50,3]] },
    // 41
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[51,3]] },
    // 42
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[52,1]] },
    // 43
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[53,3]] },
    // 44
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[55,3]] },
    // 45
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[56,3]] },
    // 46
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[57,3]] },
    // 47
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[58,2]] },
    // 48
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[60,3]] },
    // 49
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[61,3]] },
    // 50
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[62,1]] },
    // 51
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[63,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
