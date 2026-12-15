// Trinudo, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAwMzEwMDAzMDMwMDAxMDIwMDAwMDAwMDAzMjMwMDAwMjAzMDEwMjMwMDAwMDAwMDAxMDAwMDAzMDAwMDAwMDAwMDAyMDMxMDAwMDMwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[1,3]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[4,2]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[5,2]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[6,3]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[8,3]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[10,2]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[11,3]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[12,2]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[14,3]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[16,1]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[17,2]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[18,3]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[19,2]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[20,1]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[21,2]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[22,3]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[23,3]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[24,2]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[28,1]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[29,2]] },
    // 22
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[30,1]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[31,2]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[33,1]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[35,1]] },
    // 26
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[37,3]] },
    // 27
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[40,3]] },
    // 28
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[41,1]] },
    // 29
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[42,2]] },
    // 30
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[43,3]] },
    // 31
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[44,2]] },
    // 32
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[45,2]] },
    // 33
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[46,3]] },
    // 34
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[47,1]] },
    // 35
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[48,3]] },
    // 36
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[50,3]] },
    // 37
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[51,2]] },
    // 38
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[52,1]] },
    // 39
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[53,2]] },
    // 40
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[54,2]] },
    // 41
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[56,2]] },
    // 42
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[57,1]] },
    // 43
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[58,3]] },
    // 44
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[59,3]] },
    // 45
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[60,1]] },
    // 46
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[61,3]] },
    // 47
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[62,3]] },
    // 48
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[63,3]] },
    // 49
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[64,1]] },
    // 50
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[65,2]] },
    // 51
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[66,3]] },
    // 52
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[68,2]] },
    // 53
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[71,3]] },
    // 54
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[72,3]] },
    // 55
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[73,3]] },
    // 56
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[74,1]] },
    // 57
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[76,3]] },
    // 58
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[77,1]] },
    // 59
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[78,3]] },
    // 60
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[79,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
