// Hanare, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDMwMzA0MDQwNjA2MDMwMzA0MDQwODA4MDMwMzAxMDEwODAyMDMwMDAxMDEwODAyMDkwOTA3MDIwMjAyMDkwNTA1MDUwMjAyIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[19,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[26,1]] },
    // 3
    { hint: "Suppose B3 is a number.\nNow the numbers at B3 and B4 have the wrong distance. So B3 is an empty cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose B2 is a number.\nNow the numbers at B2 and B4 have the wrong distance. So B2 is an empty cell.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose B1 is a number.\nNow the numbers at B1 and B4 have the wrong distance. So B1 is an empty cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose A4 is a number.\nNow the numbers at A4 and B4 have the wrong distance. So A4 is an empty cell.",
      set: [[18,2]] },
    // 7
    { hint: "Suppose C4 is a number.\nNow the numbers at B4 and C4 have the wrong distance. So C4 is an empty cell.",
      set: [[20,2]] },
    // 8
    { hint: "Suppose C3 is a number.\nNow the numbers at C3 and C5 have the wrong distance. So C3 is an empty cell.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose D4 is a number.\nNow the numbers at B4 and D4 have the wrong distance. So D4 is an empty cell.",
      set: [[21,2]] },
    // 10
    { hint: "This region needs its number, and only this cell is left.",
      set: [[15,1]] },
    // 11
    { hint: "Suppose D2 is a number.\nNow the numbers at D2 and D3 have the wrong distance. So D2 is an empty cell.",
      set: [[9,2]] },
    // 12
    { hint: "Suppose D1 is a number.\nNow the numbers at D1 and D3 have the wrong distance. So D1 is an empty cell.",
      set: [[3,2]] },
    // 13
    { hint: "Suppose E3 is a number.\nNow the numbers at D3 and E3 have the wrong distance. So E3 is an empty cell.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose F3 is a number.\nNow the numbers at D3 and F3 have the wrong distance. So F3 is an empty cell.",
      set: [[17,2]] },
    // 15
    { hint: "Suppose B5 is a number.\nNow the numbers at B5 and C5 have the wrong distance. So B5 is an empty cell.",
      set: [[25,2]] },
    // 16
    { hint: "Suppose D5 is a number.\nNow the numbers at C5 and D5 have the wrong distance. So D5 is an empty cell.",
      set: [[27,2]] },
    // 17
    { hint: "Suppose E5 is a number.\nNow the numbers at C5 and E5 have the wrong distance. So E5 is an empty cell.",
      set: [[28,2]] },
    // 18
    { hint: "Suppose F5 is a number.\nNow the numbers at C5 and F5 have the wrong distance. So F5 is an empty cell.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose C6 is a number.\nNow the numbers at C5 and C6 have the wrong distance. So C6 is an empty cell.",
      set: [[32,2]] },
    // 20
    { hint: "Suppose D6 is a number.\nNow the numbers at D3 and D6 have the wrong distance. So D6 is an empty cell.",
      set: [[33,2]] },
    // 21
    { hint: "This region needs its number, and only this cell is left.",
      set: [[31,1]] },
    // 22
    { hint: "Suppose A6 is a number.\nNow the numbers at A6 and B6 have the wrong distance. So A6 is an empty cell.",
      set: [[30,2]] },
    // 23
    { hint: "This region needs its number, and only this cell is left.",
      set: [[24,1]] },
    // 24
    { hint: "Suppose A3 is a number.\nNow the numbers at A3 and A5 have the wrong distance. So A3 is an empty cell.",
      set: [[12,2]] },
    // 25
    { hint: "Suppose A2 is a number.\nNow the numbers at A2 and A5 have the wrong distance. So A2 is an empty cell.",
      set: [[6,2]] },
    // 26
    { hint: "This region needs its number, and only this cell is left.",
      set: [[0,1]] },
    // 27
    { hint: "Suppose C1 is a number.\nNow the numbers at A1 and C1 have the wrong distance. So C1 is an empty cell.",
      set: [[2,2]] },
    // 28
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 29
    { hint: "Suppose E1 is a number.\nNow the numbers at A1 and E1 have the wrong distance. So E1 is an empty cell.",
      set: [[4,2]] },
    // 30
    { hint: "This region needs its number, and only this cell is left.",
      set: [[5,1]] },
    // 31
    { hint: "Suppose E2 is a number.\nNow the numbers at C2 and E2 have the wrong distance. So E2 is an empty cell.",
      set: [[10,2]] },
    // 32
    { hint: "Suppose F2 is a number.\nNow the numbers at C2 and F2 have the wrong distance. So F2 is an empty cell.",
      set: [[11,2]] },
    // 33
    { hint: "This region needs its number, and only this cell is left.",
      set: [[22,1]] },
    // 34
    { hint: "Suppose F4 is a number.\nNow the numbers at E4 and F4 have the wrong distance. So F4 is an empty cell.",
      set: [[23,2]] },
    // 35
    { hint: "Suppose E6 is a number.\nNow the numbers at B6 and E6 have the wrong distance. So E6 is an empty cell.",
      set: [[34,2]] },
    // 36
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
