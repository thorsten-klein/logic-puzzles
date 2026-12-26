// Hanare, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwNjA2MDYwNjAxMDYwNjA2MDYwNTA1MDYwMzAzMDUwNDA2MDMwMzAwMDAwMjAzMDMifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[22,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[16,1]] },
    // 3
    { hint: "Suppose B3 is a number.\nNow the numbers at B3 and B4 have the wrong distance. So B3 is an empty cell.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose B2 is a number.\nNow the numbers at B2 and B4 have the wrong distance. So B2 is an empty cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose B1 is a number.\nNow the numbers at B1 and B4 have the wrong distance. So B1 is an empty cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose A4 is a number.\nNow the numbers at A4 and B4 have the wrong distance. So A4 is an empty cell.",
      set: [[15,2]] },
    // 7
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 8
    { hint: "Suppose C3 is a number.\nNow the numbers at A3 and C3 have the wrong distance. So C3 is an empty cell.",
      set: [[12,2]] },
    // 9
    { hint: "Suppose C4 is a number.\nNow the numbers at B4 and C4 have the wrong distance. So C4 is an empty cell.",
      set: [[17,2]] },
    // 10
    { hint: "Suppose C2 is a number.\nNow the numbers at C2 and C5 have the wrong distance. So C2 is an empty cell.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose C1 is a number.\nNow the numbers at C1 and C5 have the wrong distance. So C1 is an empty cell.",
      set: [[2,2]] },
    // 12
    { hint: "Suppose D4 is a number.\nNow the numbers at B4 and D4 have the wrong distance. So D4 is an empty cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose E4 is a number.\nNow the numbers at B4 and E4 have the wrong distance. So E4 is an empty cell.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose A5 is a number.\nNow the numbers at A3 and A5 have the wrong distance. So A5 is an empty cell.",
      set: [[20,2]] },
    // 15
    { hint: "This region needs its number, and only this cell is left.",
      set: [[21,1]] },
    // 16
    { hint: "Suppose D5 is a number.\nNow the numbers at C5 and D5 have the wrong distance. So D5 is an empty cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose E5 is a number.\nNow the numbers at C5 and E5 have the wrong distance. So E5 is an empty cell.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose A1 is a number.\nThen A2 is an empty cell, since this region already has its number.\nNow the numbers at A1 and A3 have the wrong distance. So A1 is an empty cell.",
      set: [[0,2]] },
    // 19
    { hint: "This region needs its number, and only this cell is left.",
      set: [[5,1]] },
    // 20
    { hint: "Suppose D2 is a number.\nNow the numbers at A2 and D2 have the wrong distance. So D2 is an empty cell.",
      set: [[8,2]] },
    // 21
    { hint: "Suppose E2 is a number.\nNow the numbers at A2 and E2 have the wrong distance. So E2 is an empty cell.",
      set: [[9,2]] },
    // 22
    { hint: "Suppose D3 is an empty cell.\nThen E3 is a number, since this region needs its number, and only this cell is left.\nNow the numbers at A3 and E3 have the wrong distance. So D3 is a number.",
      set: [[13,1]] },
    // 23
    { hint: "This region already has its number.",
      set: [[14,2]] },
    // 24
    { hint: "Suppose D1 is a number.\nNow the numbers at D1 and D3 have the wrong distance. So D1 is an empty cell.",
      set: [[3,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
