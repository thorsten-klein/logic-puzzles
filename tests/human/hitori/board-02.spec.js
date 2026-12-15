// Hitori, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hitori', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGl0b3JpIiwiZCI6eyJuIjo2LCJnIjoiMjE1MjM0MjEzNTMxMTI2NjU2MTQxMzI2NDMyMTU1NTUxNjE1IiwiYiI6IjEwMDAwMDAxMDAxMDAwMDEwMTEwMDAwMDAwMDAxMDEwMTAwMSJ9fQ',
  steps: [
    // 1
    { hint: "This cell sits between two 3s. One of them is shaded, so this cell can not be shaded too.",
      set: [[9,2]] },
    // 2
    { hint: "Two 6s sit side by side here. One of them stays white, so this other 6 must be shaded.",
      set: [[17,1]] },
    // 3
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[11,2]] },
    // 4
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[23,2]] },
    // 5
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[16,2]] },
    // 6
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[7,1]] },
    // 7
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[1,2]] },
    // 8
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[13,2]] },
    // 9
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[6,2]] },
    // 10
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[8,2]] },
    // 11
    { hint: "A white 2 is already in this line. This 2 must be shaded.",
      set: [[0,1]] },
    // 12
    { hint: "A white 3 is already in this line. This 3 must be shaded.",
      set: [[10,1]] },
    // 13
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[4,2]] },
    // 14
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[28,1]] },
    // 15
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[22,2]] },
    // 16
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[34,2]] },
    // 17
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[27,2]] },
    // 18
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[29,2]] },
    // 19
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[35,1]] },
    // 20
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[32,1]] },
    // 21
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[26,2]] },
    // 22
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[31,2]] },
    // 23
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[33,2]] },
    // 24
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[30,1]] },
    // 25
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[24,2]] },
    // 26
    { hint: "A white 6 is already in this line. This 6 must be shaded.",
      set: [[15,1]] },
    // 27
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[21,2]] },
    // 28
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[14,2]] },
    // 29
    { hint: "This cell sits between two 1s. One of them is shaded, so this cell can not be shaded too.",
      set: [[19,2]] },
    // 30
    { hint: "This 5 has no twin left in its row or column, so it stays white.",
      set: [[2,2]] },
    // 31
    { hint: "This 2 has no twin left in its row or column, so it stays white.",
      set: [[3,2]] },
    // 32
    { hint: "This 4 has no twin left in its row or column, so it stays white.",
      set: [[5,2]] },
    // 33
    { hint: "This 3 has no twin left in its row or column, so it stays white.",
      set: [[25,2]] },
    // 34
    { hint: "Shading this cell would cut the white cells in two. So it stays white.",
      set: [[12,2]] },
    // 35
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
