// Hanare, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDMwMDAwMDEwNDAzMDAwMTAxMDQwMzAxMDEwMTA0MDYwNjA2MDYwNjA2MDUwMjAyMDIifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[21,1]] },
    // 2
    { hint: "Suppose B4 is a number.\nNow the numbers at B4 and B5 have the wrong distance. So B4 is an empty cell.",
      set: [[16,2]] },
    // 3
    { hint: "Suppose B3 is a number.\nNow the numbers at B3 and B5 have the wrong distance. So B3 is an empty cell.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose B2 is a number.\nNow the numbers at B2 and B5 have the wrong distance. So B2 is an empty cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose B1 is a number.\nNow the numbers at B1 and B5 have the wrong distance. So B1 is an empty cell.",
      set: [[1,2]] },
    // 6
    { hint: "This region needs its number, and only this cell is left.",
      set: [[2,1]] },
    // 7
    { hint: "Suppose A1 is a number.\nNow the numbers at A1 and C1 have the wrong distance. So A1 is an empty cell.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose D1 is a number.\nNow the numbers at C1 and D1 have the wrong distance. So D1 is an empty cell.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose E1 is a number.\nNow the numbers at C1 and E1 have the wrong distance. So E1 is an empty cell.",
      set: [[4,2]] },
    // 10
    { hint: "Suppose C2 is a number.\nNow the numbers at C1 and C2 have the wrong distance. So C2 is an empty cell.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose C3 is a number.\nNow the numbers at C1 and C3 have the wrong distance. So C3 is an empty cell.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose A5 is a number.\nNow the numbers at A5 and B5 have the wrong distance. So A5 is an empty cell.",
      set: [[20,2]] },
    // 13
    { hint: "Suppose C5 is a number.\nNow the numbers at B5 and C5 have the wrong distance. So C5 is an empty cell.",
      set: [[22,2]] },
    // 14
    { hint: "Suppose D5 is an empty cell.\nThen E5 is a number, since this region needs its number, and only this cell is left.\nNow the numbers at B5 and E5 have the wrong distance. So D5 is a number.",
      set: [[23,1]] },
    // 15
    { hint: "This region already has its number.",
      set: [[24,2]] },
    // 16
    { hint: "Suppose D4 is a number.\nNow the numbers at D4 and D5 have the wrong distance. So D4 is an empty cell.",
      set: [[18,2]] },
    // 17
    { hint: "Suppose D3 is a number.\nNow the numbers at D3 and D5 have the wrong distance. So D3 is an empty cell.",
      set: [[13,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 19
    { hint: "Suppose E2 is a number.\nNow the numbers at D2 and E2 have the wrong distance. So E2 is an empty cell.",
      set: [[9,2]] },
    // 20
    { hint: "This region needs its number, and only this cell is left.",
      set: [[14,1]] },
    // 21
    { hint: "Suppose A3 is a number.\nNow the numbers at A3 and E3 have the wrong distance. So A3 is an empty cell.",
      set: [[10,2]] },
    // 22
    { hint: "This region needs its number, and only this cell is left.",
      set: [[5,1]] },
    // 23
    { hint: "Suppose A4 is a number.\nNow the numbers at A2 and A4 have the wrong distance. So A4 is an empty cell.",
      set: [[15,2]] },
    // 24
    { hint: "Suppose E4 is a number.\nNow the numbers at E3 and E4 have the wrong distance. So E4 is an empty cell.",
      set: [[19,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
