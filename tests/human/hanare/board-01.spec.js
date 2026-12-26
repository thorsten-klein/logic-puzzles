// Hanare, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDA0MDQwMTAxMDQwMjAxMDEwMTAyMDMwMjAyMDIifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[12,1]] },
    // 2
    { hint: "Suppose A3 is a number.\nNow the numbers at A3 and A4 have the wrong distance. So A3 is an empty cell.",
      set: [[8,2]] },
    // 3
    { hint: "Suppose A2 is a number.\nNow the numbers at A2 and A4 have the wrong distance. So A2 is an empty cell.",
      set: [[4,2]] },
    // 4
    { hint: "Suppose A1 is a number.\nNow the numbers at A1 and A4 have the wrong distance. So A1 is an empty cell.",
      set: [[0,2]] },
    // 5
    { hint: "This region needs its number, and only this cell is left.",
      set: [[1,1]] },
    // 6
    { hint: "Suppose B2 is a number.\nNow the numbers at B1 and B2 have the wrong distance. So B2 is an empty cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose B3 is a number.\nNow the numbers at B1 and B3 have the wrong distance. So B3 is an empty cell.",
      set: [[9,2]] },
    // 8
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 9
    { hint: "Suppose C2 is a number.\nNow the numbers at C2 and C3 have the wrong distance. So C2 is an empty cell.",
      set: [[6,2]] },
    // 10
    { hint: "Suppose D3 is a number.\nNow the numbers at C3 and D3 have the wrong distance. So D3 is an empty cell.",
      set: [[11,2]] },
    // 11
    { hint: "Suppose B4 is a number.\nNow the numbers at A4 and B4 have the wrong distance. So B4 is an empty cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose C4 is a number.\nNow the numbers at A4 and C4 have the wrong distance. So C4 is an empty cell.",
      set: [[14,2]] },
    // 13
    { hint: "Suppose D4 is a number.\nNow the numbers at A4 and D4 have the wrong distance. So D4 is an empty cell.",
      set: [[15,2]] },
    // 14
    { hint: "This region needs its number, and only this cell is left.",
      set: [[7,1]] },
    // 15
    { hint: "Suppose D1 is a number.\nNow the numbers at D1 and D2 have the wrong distance. So D1 is an empty cell.",
      set: [[3,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
