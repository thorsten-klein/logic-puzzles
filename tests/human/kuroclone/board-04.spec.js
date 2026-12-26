// Kuroclone, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDUwNTA1MDUwNTA0MDQwMzAzMDMwMzAzMDQwNDAzMDMwMzAzMDMwNDA0MDMwMzAyMDIwMTAxMDQwMjAyMDIwMjAxMDEwMTAyMDIwMjAyMDEwMTAxMDAwMDAwMDEwMTAxMDEiLCJuIjoiMCwyMiwwLDAsMTMsMTIsMCwyMiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDExLDE0LDAsMCw0NCwwLDQ0LDAsMCwwLDAsNDQsMCwwLDAsMCwxNCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Shaded cells in different rooms never touch.",
      set: [[10,2]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[12,1]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[14,1]] },
    // 6
    { hint: "Shaded cells in different rooms never touch.",
      set: [[11,2]] },
    // 7
    { hint: "The arrow points to a shaded cell.",
      set: [[20,1]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[29,1]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[22,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[32,1]] },
    // 11
    { hint: "The arrow points to a shaded cell.",
      set: [[34,1]] },
    // 12
    { hint: "The arrow points to a shaded cell.",
      set: [[39,1]] },
    // 13
    { hint: "The arrow points to a shaded cell.",
      set: [[44,1]] },
    // 14
    { hint: "Shaded cells in different rooms never touch.",
      set: [[37,2]] },
    // 15
    { hint: "Shaded cells in different rooms never touch.",
      set: [[45,2]] },
    // 16
    { hint: "Suppose C1 is a shaded cell.\nNow the 1 at E1 points to an area that is too big. So C1 is a white cell.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose A1 is a white cell.\nNow the room at A1 is full, but it does not have two shaded areas. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 18
    { hint: "Suppose G2 is a shaded cell.\nNow the 1 at F1 points to an area that is too big. So G2 is a white cell.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose B3 is a shaded cell.\nNow the 2 at B1 points to an area that is too big. So B3 is a white cell.",
      set: [[15,2]] },
    // 20
    { hint: "Suppose C2 is a white cell.\nNow the 2 at B1 points to an area that is too small. So C2 is a shaded cell.",
      set: [[9,1]] },
    // 21
    { hint: "Suppose C3 is a shaded cell.\nNow the 2 at B1 points to an area that is too big. So C3 is a white cell.",
      set: [[16,2]] },
    // 22
    { hint: "Suppose F3 is a shaded cell.\nNow the 1 at F1 points to an area that is too big. So F3 is a white cell.",
      set: [[19,2]] },
    // 23
    { hint: "Suppose G1 is a shaded cell.\nNow the room at F1 has more than two shaded areas. So G1 is a white cell.",
      set: [[6,2]] },
    // 24
    { hint: "Suppose A4 is a white cell.\nNow the 2 at A2 points to an area that is too small. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 25
    { hint: "Suppose C5 is a shaded cell.\nNow the 1 at A5 points to an area that is too big. So C5 is a white cell.",
      set: [[30,2]] },
    // 26
    { hint: "Suppose B6 is a shaded cell.\nNow the 1 at A5 points to an area that is too big. So B6 is a white cell.",
      set: [[36,2]] },
    // 27
    { hint: "Suppose G6 is a white cell.\nNow the 4 at F5 points to an area that is too small. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 28
    { hint: "Suppose F6 is a shaded cell.\nNow the 4 at D5 points to an area that is too big. So F6 is a white cell.",
      set: [[40,2]] },
    // 29
    { hint: "Suppose A7 is a shaded cell.\nNow the room at A7 is full, but it does not have two shaded areas. So A7 is a white cell.",
      set: [[42,2]] },
    // 30
    { hint: "This white cell is wrong.",
      set: [[42,1]] },
    // 31
    { hint: "Shaded cells in different rooms never touch.",
      set: [[35,2]] },
    // 32
    { hint: "Suppose G7 is a white cell.\nNow the 4 at F5 points to an area that is too small. So G7 is a shaded cell.",
      set: [[48,1]] },
    // 33
    { hint: "Suppose F7 is a white cell.\nNow the 4 at F5 points to an area that is too small. So F7 is a shaded cell.",
      set: [[47,1]] },
    // 34
    { hint: "Suppose E7 is a shaded cell.\nNow the 4 at D5 points to an area that is too big. So E7 is a white cell.",
      set: [[46,2]] },
    // 35
    { hint: "Suppose E4 is a white cell.\nNow the 4 at D5 points to an area that is too small. So E4 is a shaded cell.",
      set: [[25,1]] },
    // 36
    { hint: "Shaded cells in different rooms never touch.",
      set: [[18,2]] },
    // 37
    { hint: "Shaded cells in different rooms never touch.",
      set: [[24,2]] },
    // 38
    { hint: "Suppose D3 is a shaded cell.\nNow the room at A2 has more than two shaded areas. So D3 is a white cell.",
      set: [[17,2]] },
    // 39
    { hint: "Suppose C4 is a white cell.\nNow the room at C4 is full, but it does not have two shaded areas. So C4 is a shaded cell.",
      set: [[23,1]] },
    // 40
    { hint: "Suppose F4 is a white cell.\nNow the 4 at D5 points to an area that is too small. So F4 is a shaded cell.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
