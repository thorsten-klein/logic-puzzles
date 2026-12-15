// No Four in a Row, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiMTIyMDEwMTIxMjEwMjAwMDAyMTEyMDAwMDAwMDAwMDAyMDAyMDAwMDEwMDEwMDAwMDEwMDIyMDAwMDIwMTAwMDAwMjAyMTAyMjAyMDAwMDExMDIwMDEwMTAwMTAwMTAwMDAwMiJ9fQ',
  steps: [
    // 1
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[22,1]] },
    // 2
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[59,2]] },
    // 3
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[62,1]] },
    // 4
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[70,2]] },
    // 5
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[73,1]] },
    // 6
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[51,2]] },
    // 7
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[50,1]] },
    // 8
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[30,2]] },
    // 9
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[54,1]] },
    // 10
    { hint: "Suppose B5 is an O.\nThen D7 and B7 are Xs, since four Os may not line up. This cell must be X.\nNow a rule is broken at A7, B7, C7 and D7: Four Xs may not line up. This cell must be O.\nThat is not possible, so B5 must be a X.",
      set: [[41,1]] },
    // 11
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[42,2]] },
    // 12
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[31,1]] },
    // 13
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[13,2]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[24,1]] },
    // 15
    { hint: "Suppose H8 is an O.\nThen G9 and I9 are Xs, since four Os may not line up. This cell must be X.\nThen E9 is an O, since four Xs may not line up. This cell must be O.\nNow a rule is broken at F9, G9, H9 and I9: Four Xs may not line up. This cell must be O.\nThat is not possible, so H8 must be a X.",
      set: [[77,1]] },
    // 16
    { hint: "Suppose B3 is a X.\nThen B2 and D3 are Os, since four Xs may not line up. This cell must be O.\nThen E4 is a X, since four Os may not line up. This cell must be X.\nThen E2 is an O, since four Xs may not line up. This cell must be O.\nThen F1 is a X, since four Os may not line up. This cell must be X.\nNow a rule is broken at B2, C2, D2 and E2: Four Xs may not line up. This cell must be O.\nThat is not possible, so B3 must be an O.",
      set: [[21,2]] },
    // 17
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[3,1]] },
    // 18
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[5,2]] },
    // 19
    { hint: "Suppose D3 is an O.\nThen E4 is a X, since four Os may not line up. This cell must be X.\nThen E2 is an O, since four Xs may not line up. This cell must be O.\nNow a rule is broken at F1, E2, D3 and C4: Four Xs may not line up. This cell must be O.\nThat is not possible, so D3 must be a X.",
      set: [[23,1]] },
    // 20
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[25,2]] },
    // 21
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[15,1]] },
    // 22
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[33,2]] },
    // 23
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[34,1]] },
    // 24
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[14,2]] },
    // 25
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[11,1]] },
    // 26
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[44,2]] },
    // 27
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[26,1]] },
    // 28
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[37,2]] },
    // 29
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[27,1]] },
    // 30
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[55,1]] },
    // 31
    { hint: "Suppose G2 is a X.\nThen G4 is an O, since four Xs may not line up. This cell must be O.\nThen H5 is a X, since four Os may not line up. This cell must be X.\nThen I4 is an O, since four Xs may not line up. This cell must be O.\nNow a rule is broken at F4, G4, H4 and I4: Four Xs may not line up. This cell must be O.\nThat is not possible, so G2 must be an O.",
      set: [[16,2]] },
    // 32
    { hint: "Suppose G5 is an O.\nThen H6 is a X, since four Os may not line up. This cell must be X.\nThen G6 and H7 are Os, since four Xs may not line up. This cell must be O.\nThen F7 and G4 are Xs, since four Os may not line up. This cell must be X.\nThen G8 is an O, since four Xs may not line up. This cell must be O.\nNow a rule is broken at G5, G6, G7 and G8: Four Xs may not line up. This cell must be O.\nThat is not possible, so G5 must be a X.",
      set: [[46,1]] },
    // 33
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[64,2]] },
    // 34
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[75,1]] },
    // 35
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[65,2]] },
    // 36
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[63,1]] },
    // 37
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[61,2]] },
    // 38
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[81,1]] },
    // 39
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[83,2]] },
    // 40
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[56,1]] },
    // 41
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[45,2]] },
    // 42
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[36,2]] },
    // 43
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[47,1]] },
    // 44
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[38,1]] },
    // 45
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[28,2]] },
    // 46
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[29,2]] },
    // 47
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[48,2]] },
    // 48
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[78,1]] },
    // 49
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[57,2]] },
    // 50
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[39,1]] },
    // 51
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[94,1]] },
    // 52
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[67,1]] },
    // 53
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[89,2]] },
    // 54
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[92,1]] },
    // 55
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[97,2]] },
    // 56
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[76,2]] },
    // 57
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[96,2]] },
    // 58
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[86,1]] },
    // 59
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[84,2]] },
    // 60
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[88,2]] },
    // 61
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[91,2]] },
    // 62
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[95,2]] },
    // 63
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[98,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
