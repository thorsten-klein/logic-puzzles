// No Four in a Row, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjExMDAxMDAyMjAxMTEwMDAwMTAwMDAwMDAxMTAxMDAyMDAwMDEwMDExMDAwMDIxMDEwMDIwMDAwMDAwMDAyMDAxMDAwMDIwMTEwMTAwMDExMCJ9fQ',
  steps: [
    // 1
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[19,2]] },
    // 2
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[20,2]] },
    // 3
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[9,2]] },
    // 4
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[13,2]] },
    // 5
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[41,1]] },
    // 6
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[33,2]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[38,2]] },
    // 8
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[42,2]] },
    // 9
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[24,1]] },
    // 10
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[23,2]] },
    // 11
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[3,1]] },
    // 12
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[2,2]] },
    // 13
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[15,1]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[43,1]] },
    // 15
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[32,2]] },
    // 16
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[30,1]] },
    // 17
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[21,2]] },
    // 18
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[18,1]] },
    // 19
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[22,1]] },
    // 20
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[57,2]] },
    // 21
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[34,1]] },
    // 22
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[14,2]] },
    // 23
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[5,1]] },
    // 24
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[6,2]] },
    // 25
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[35,2]] },
    // 26
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[16,2]] },
    // 27
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[52,2]] },
    // 28
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[62,1]] },
    // 29
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[60,1]] },
    // 30
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[50,2]] },
    // 31
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[56,2]] },
    // 32
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[49,1]] },
    // 33
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[47,2]] },
    // 34
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[29,1]] },
    // 35
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[27,2]] },
    // 36
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[37,1]] },
    // 37
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[55,2]] },
    // 38
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[59,2]] },
    // 39
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[65,1]] },
    // 40
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[53,1]] },
    // 41
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[44,2]] },
    // 42
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[80,2]] },
    // 43
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[54,1]] },
    // 44
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[58,1]] },
    // 45
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[67,2]] },
    // 46
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[77,1]] },
    // 47
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[68,2]] },
    // 48
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[75,1]] },
    // 49
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[66,1]] },
    // 50
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[63,2]] },
    // 51
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
