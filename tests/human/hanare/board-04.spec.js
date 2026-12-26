// Hanare, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDYwNjA2MDMwMDA3MDYwNjA2MDMwNzA3MDkwNDA4MDgwODAyMDkwNDA0MDEwMTAyMDUwNTA1MDEwMjAyMDUwNTAxMDEwMTAyIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose F1 is a number.\nNow the numbers at E1 and F1 have the wrong distance. So F1 is an empty cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose E2 is a number.\nNow the numbers at E1 and E2 have the wrong distance. So E2 is an empty cell.",
      set: [[10,2]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 5
    { hint: "Suppose D2 is a number.\nNow the numbers at D2 and F2 have the wrong distance. So D2 is an empty cell.",
      set: [[9,2]] },
    // 6
    { hint: "This region needs its number, and only this cell is left.",
      set: [[3,1]] },
    // 7
    { hint: "Suppose C1 is a number.\nNow the numbers at C1 and D1 have the wrong distance. So C1 is an empty cell.",
      set: [[2,2]] },
    // 8
    { hint: "Suppose B1 is a number.\nNow the numbers at B1 and D1 have the wrong distance. So B1 is an empty cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose A1 is a number.\nNow the numbers at A1 and D1 have the wrong distance. So A1 is an empty cell.",
      set: [[0,2]] },
    // 10
    { hint: "Suppose D3 is a number.\nNow the numbers at D1 and D3 have the wrong distance. So D3 is an empty cell.",
      set: [[15,2]] },
    // 11
    { hint: "Suppose F3 is a number.\nNow the numbers at F2 and F3 have the wrong distance. So F3 is an empty cell.",
      set: [[17,2]] },
    // 12
    { hint: "Suppose D4 is a number.\nNow the numbers at D1 and D4 have the wrong distance. So D4 is an empty cell.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose A2 is a number.\nThen B2 and C2 are empty cells, since this region already has its number.\nNow the numbers at A2 and F2 have the wrong distance. So A2 is an empty cell.",
      set: [[6,2]] },
    // 14
    { hint: "Suppose B2 is a number.\nThen C2 is an empty cell, since this region already has its number.\nNow the numbers at B2 and F2 have the wrong distance. So B2 is an empty cell.",
      set: [[7,2]] },
    // 15
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 16
    { hint: "Suppose C3 is a number.\nNow the numbers at C2 and C3 have the wrong distance. So C3 is an empty cell.",
      set: [[14,2]] },
    // 17
    { hint: "This region needs its number, and only this cell is left.",
      set: [[16,1]] },
    // 18
    { hint: "Suppose B3 is a number.\nNow the numbers at B3 and E3 have the wrong distance. So B3 is an empty cell.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose A3 is a number.\nNow the numbers at A3 and E3 have the wrong distance. So A3 is an empty cell.",
      set: [[12,2]] },
    // 20
    { hint: "This region needs its number, and only this cell is left.",
      set: [[18,1]] },
    // 21
    { hint: "Suppose C4 is a number.\nNow the numbers at C2 and C4 have the wrong distance. So C4 is an empty cell.",
      set: [[20,2]] },
    // 22
    { hint: "This region needs its number, and only this cell is left.",
      set: [[19,1]] },
    // 23
    { hint: "Suppose E4 is a number.\nNow the numbers at E3 and E4 have the wrong distance. So E4 is an empty cell.",
      set: [[22,2]] },
    // 24
    { hint: "Suppose F4 is a number.\nNow the numbers at B4 and F4 have the wrong distance. So F4 is an empty cell.",
      set: [[23,2]] },
    // 25
    { hint: "Suppose A5 is a number.\nNow the numbers at A4 and A5 have the wrong distance. So A5 is an empty cell.",
      set: [[24,2]] },
    // 26
    { hint: "Suppose B5 is a number.\nNow the numbers at B4 and B5 have the wrong distance. So B5 is an empty cell.",
      set: [[25,2]] },
    // 27
    { hint: "Suppose C5 is a number.\nNow the numbers at C2 and C5 have the wrong distance. So C5 is an empty cell.",
      set: [[26,2]] },
    // 28
    { hint: "Suppose F5 is a number.\nNow the numbers at F2 and F5 have the wrong distance. So F5 is an empty cell.",
      set: [[29,2]] },
    // 29
    { hint: "Suppose A6 is a number.\nNow the numbers at A4 and A6 have the wrong distance. So A6 is an empty cell.",
      set: [[30,2]] },
    // 30
    { hint: "This region needs its number, and only this cell is left.",
      set: [[31,1]] },
    // 31
    { hint: "Suppose C6 is a number.\nNow the numbers at C2 and C6 have the wrong distance. So C6 is an empty cell.",
      set: [[32,2]] },
    // 32
    { hint: "Suppose D6 is a number.\nNow the numbers at B6 and D6 have the wrong distance. So D6 is an empty cell.",
      set: [[33,2]] },
    // 33
    { hint: "Suppose E6 is a number.\nNow the numbers at B6 and E6 have the wrong distance. So E6 is an empty cell.",
      set: [[34,2]] },
    // 34
    { hint: "This region needs its number, and only this cell is left.",
      set: [[27,1]] },
    // 35
    { hint: "Suppose F6 is a number.\nNow the numbers at B6 and F6 have the wrong distance. So F6 is an empty cell.",
      set: [[35,2]] },
    // 36
    { hint: "This region needs its number, and only this cell is left.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
