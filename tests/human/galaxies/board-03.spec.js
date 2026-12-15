// Galaxies, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjgsImMiOjgsImQiOiI3LjUsMTIuMTAsMS43LDkuOSwxMy4xNSwyLjMsNS44LDIuMTEsNy4yLDcuMTMsMTUuMSw1LjEyLDkuMTQsMy4xNSwxNS42LDE0LjMsMS4xMywxNS4xMywxMi4xLDkuNywxMi41LDE1LjExLDMuMTMifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[4,1]] },
    // 3
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[5,1]] },
    // 4
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[6,1]] },
    // 5
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[7,1]] },
    // 6
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[9,1]] },
    // 7
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[11,1]] },
    // 8
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[12,1]] },
    // 9
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[13,1]] },
    // 10
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[15,1]] },
    // 11
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[16,1]] },
    // 12
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[18,1]] },
    // 13
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[20,1]] },
    // 14
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[22,1]] },
    // 15
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[23,1]] },
    // 16
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[25,1]] },
    // 17
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[29,1]] },
    // 18
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[30,1]] },
    // 19
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[31,1]] },
    // 20
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[32,1]] },
    // 21
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[33,1]] },
    // 22
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[35,1]] },
    // 23
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[36,1]] },
    // 24
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[37,1]] },
    // 25
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[41,1]] },
    // 26
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[42,1]] },
    // 27
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[43,1]] },
    // 28
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[44,1]] },
    // 29
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[48,1]] },
    // 30
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[49,1]] },
    // 31
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[50,1]] },
    // 32
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[52,1]] },
    // 33
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[53,1]] },
    // 34
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[54,1]] },
    // 35
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[55,1]] },
    // 36
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[56,1]] },
    // 37
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[58,1]] },
    // 38
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[59,1]] },
    // 39
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[60,1]] },
    // 40
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[62,1]] },
    // 41
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[65,1]] },
    // 42
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[66,1]] },
    // 43
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[69,1]] },
    // 44
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[70,1]] },
    // 45
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[77,1]] },
    // 46
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[78,1]] },
    // 47
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[79,1]] },
    // 48
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[83,1]] },
    // 49
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[84,1]] },
    // 50
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[85,1]] },
    // 51
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[86,1]] },
    // 52
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[87,1]] },
    // 53
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[88,1]] },
    // 54
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[90,1]] },
    // 55
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[91,1]] },
    // 56
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[92,1]] },
    // 57
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[94,1]] },
    // 58
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[95,1]] },
    // 59
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[97,1]] },
    // 60
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[104,1]] },
    // 61
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[106,1]] },
    // 62
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[107,1]] },
    // 63
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[109,1]] },
    // 64
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[110,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
