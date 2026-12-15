// Hitori, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hitori', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGl0b3JpIiwiZCI6eyJuIjo4LCJnIjoiNTg4MTgzMjY3MzI0NjQ2NTY3NjYyNTM4MzE2Nzg3NTc2MjM1MTI2MTI2NTM1MTg0ODUxMjY2NTc3Mjg3MTg2MyIsImIiOiIwMTAwMTAwMDAwMDEwMDEwMTAxMDAwMDAwMDAxMDAwMTAxMDAxMDEwMDAxMDAwMDAwMDAwMTAxMDEwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "Two 8s sit side by side here. One of them stays white, so this other 8 must be shaded.",
      set: [[4,1]] },
    // 2
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[12,2]] },
    // 3
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[3,2]] },
    // 4
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[5,2]] },
    // 5
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[14,1]] },
    // 6
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[6,2]] },
    // 7
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[22,2]] },
    // 8
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[13,2]] },
    // 9
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[15,2]] },
    // 10
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[52,1]] },
    // 11
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[44,2]] },
    // 12
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[60,2]] },
    // 13
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[51,2]] },
    // 14
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[53,2]] },
    // 15
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[11,1]] },
    // 16
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[19,2]] },
    // 17
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[10,2]] },
    // 18
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[16,1]] },
    // 19
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[8,2]] },
    // 20
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[24,2]] },
    // 21
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[17,2]] },
    // 22
    { hint: "A white 7 is already in this line. This 7 must be shaded.",
      set: [[56,1]] },
    // 23
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[48,2]] },
    // 24
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[57,2]] },
    // 25
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[18,1]] },
    // 26
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[26,2]] },
    // 27
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[42,1]] },
    // 28
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[34,2]] },
    // 29
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[50,2]] },
    // 30
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[41,2]] },
    // 31
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[43,2]] },
    // 32
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[33,1]] },
    // 33
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[25,2]] },
    // 34
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[32,2]] },
    // 35
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[38,1]] },
    // 36
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[30,2]] },
    // 37
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[46,2]] },
    // 38
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[37,2]] },
    // 39
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[39,2]] },
    // 40
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[54,1]] },
    // 41
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[62,2]] },
    // 42
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[55,2]] },
    // 43
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[36,1]] },
    // 44
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[28,2]] },
    // 45
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[35,2]] },
    // 46
    { hint: "A white 7 is already in this line. This 7 must be shaded.",
      set: [[31,1]] },
    // 47
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[23,2]] },
    // 48
    { hint: "This 5 has no twin left in its row or column, so it stays white.",
      set: [[0,2]] },
    // 49
    { hint: "This 6 has no twin left in its row or column, so it stays white.",
      set: [[7,2]] },
    // 50
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[9,2]] },
    // 51
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[20,2]] },
    // 52
    { hint: "This 5 has no twin left in its row or column, so it stays white.",
      set: [[21,2]] },
    // 53
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[40,2]] },
    // 54
    { hint: "This 1 has no twin left in its row or column, so it stays white.",
      set: [[45,2]] },
    // 55
    { hint: "This 4 has no twin left in its row or column, so it stays white.",
      set: [[47,2]] },
    // 56
    { hint: "This 5 has no twin left in its row or column, so it stays white.",
      set: [[49,2]] },
    // 57
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[63,2]] },
    // 58
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[2,2]] },
    // 59
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[1,1]] },
    // 60
    { hint: "A white 8 is already in this line. This 8 must be shaded.",
      set: [[58,1]] },
    // 61
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[59,2]] },
    // 62
    { hint: "A white 7 is already in this line. This 7 must be shaded.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
