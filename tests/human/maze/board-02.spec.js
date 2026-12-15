// Maze, board 02 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 2, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6MTAsInciOiIxMDEyMDIyMDAzMjMyMTEwMTEyMTAyMjMzMTEwMzExMDIyMTExMzAzMjMyMTIzMjEyMTAyMjIxMDIzMDMxMTAyMzIyMTIxMTIzMDIyMTIyMTEwMTEwMTIwMzEyMzIyMzIzMjIzIn19',
  steps: [
    // 1
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[10,1]] },
    // 2
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[11,1]] },
    // 3
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[1,1]] },
    // 4
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[2,1]] },
    // 5
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[12,1]] },
    // 6
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[13,1]] },
    // 7
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[23,1]] },
    // 8
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[22,1]] },
    // 9
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[21,1]] },
    // 10
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[20,1]] },
    // 11
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[30,1]] },
    // 12
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[40,1]] },
    // 13
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[41,1]] },
    // 14
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[31,1]] },
    // 15
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[32,1]] },
    // 16
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[33,1]] },
    // 17
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[34,1]] },
    // 18
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[44,1]] },
    // 19
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[45,1]] },
    // 20
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[35,1]] },
    // 21
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[25,1]] },
    // 22
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[15,1]] },
    // 23
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[16,1]] },
    // 24
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[26,1]] },
    // 25
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[36,1]] },
    // 26
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[46,1]] },
    // 27
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[47,1]] },
    // 28
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[57,1]] },
    // 29
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[56,1]] },
    // 30
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[55,1]] },
    // 31
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[65,1]] },
    // 32
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[66,1]] },
    // 33
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[67,1]] },
    // 34
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[77,1]] },
    // 35
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[78,1]] },
    // 36
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[79,1]] },
    // 37
    { hint: "No simple step is left. The path goes through this cell.",
      set: [[89,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
