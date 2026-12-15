// No Four in a Row, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjEwMTEwMjExMjEwMDEwMDAyMjAxMDAwMDAxMTAxMDEwMDAwMDAwMTEwMDAwMDAxMDAxMjAwMDAxMDAwMDAyMTIwMDAwMDEyMTIxMDAxMDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[1,2]] },
    // 2
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[21,2]] },
    // 3
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[29,2]] },
    // 4
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[13,1]] },
    // 5
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[37,2]] },
    // 6
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[45,1]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[22,2]] },
    // 8
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[54,2]] },
    // 9
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[59,2]] },
    // 10
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[64,2]] },
    // 11
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[53,2]] },
    // 12
    { hint: "Suppose C7 is an O.\nThen D6 is a X, since four Os may not line up. This cell must be X.\nThen A3, E7, D7 and C6 are Os, since four Xs may not line up. This cell must be O.\nNow a rule is broken at C7, D7, E7 and F7: Four Xs may not line up. This cell must be O.\nThat is not possible, so C7 must be a X.",
      set: [[56,1]] },
    // 13
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[66,2]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[65,1]] },
    // 15
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[47,2]] },
    // 16
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[75,2]] },
    // 17
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[57,2]] },
    // 18
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[27,1]] },
    // 19
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[18,2]] },
    // 20
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[11,2]] },
    // 21
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[31,1]] },
    // 22
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[67,1]] },
    // 23
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[48,1]] },
    // 24
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[58,2]] },
    // 25
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[42,1]] },
    // 26
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[74,1]] },
    // 27
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[60,1]] },
    // 28
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[51,2]] },
    // 29
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[52,1]] },
    // 30
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[32,2]] },
    // 31
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[24,1]] },
    // 32
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[23,2]] },
    // 33
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[14,1]] },
    // 34
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[15,2]] },
    // 35
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[20,1]] },
    // 36
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[10,2]] },
    // 37
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[4,2]] },
    // 38
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[36,2]] },
    // 39
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[41,1]] },
    // 40
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[33,2]] },
    // 41
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[43,1]] },
    // 42
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[34,2]] },
    // 43
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[35,1]] },
    // 44
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[40,2]] },
    // 45
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[44,2]] },
    // 46
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[68,2]] },
    // 47
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[77,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
