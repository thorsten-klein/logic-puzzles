// No Four in a Row, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiMDIwMTEwMDAwMjIyMDAwMDAyMjIyMDAwMjAwMDIyMDAyMDEwMDEwMDAwMDAxMDAwMDIyMDAwMDEyMDAwMDAxMDEwMjAwMDIwMDAxMDAyMDEyMjEwMTEyMDEwMjIwMDAxMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[39,1]] },
    // 2
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[16,1]] },
    // 3
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[54,2]] },
    // 4
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[46,2]] },
    // 5
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[36,1]] },
    // 6
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[35,2]] },
    // 7
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[13,1]] },
    // 8
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[57,1]] },
    // 9
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[38,2]] },
    // 10
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[8,1]] },
    // 11
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[48,1]] },
    // 12
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[47,1]] },
    // 13
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[27,2]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[26,1]] },
    // 15
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[15,2]] },
    // 16
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[6,2]] },
    // 17
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[33,1]] },
    // 18
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[23,2]] },
    // 19
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[22,2]] },
    // 20
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[21,1]] },
    // 21
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[25,1]] },
    // 22
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[14,2]] },
    // 23
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[5,1]] },
    // 24
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[2,2]] },
    // 25
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[12,1]] },
    // 26
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[30,2]] },
    // 27
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[0,1]] },
    // 28
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[7,2]] },
    // 29
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[40,1]] },
    // 30
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[41,1]] },
    // 31
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[43,2]] },
    // 32
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[58,2]] },
    // 33
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[59,2]] },
    // 34
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[65,1]] },
    // 35
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[67,2]] },
    // 36
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[76,1]] },
    // 37
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[60,1]] },
    // 38
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[75,2]] },
    // 39
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[73,2]] },
    // 40
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[68,1]] },
    // 41
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[63,2]] },
    // 42
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[53,1]] },
    // 43
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[71,2]] },
    // 44
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[72,1]] },
    // 45
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[52,2]] },
    // 46
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[42,1]] },
    // 47
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[31,2]] },
    // 48
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[51,2]] },
    // 49
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[61,1]] },
    // 50
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[92,2]] },
    // 51
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[94,2]] },
    // 52
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[87,2]] },
    // 53
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[97,1]] },
    // 54
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[78,2]] },
    // 55
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[45,1]] },
    // 56
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[89,1]] },
    // 57
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[83,2]] },
    // 58
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[93,1]] },
    // 59
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[96,2]] },
    // 60
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[69,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
